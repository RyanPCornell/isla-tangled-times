// ============================================================================
//  ISLA AND THE TANGLED TIMES — THE GAME
//  Title screen, saving, exploring each world with the team (which grows as
//  the story goes), the loose letters, Kuromi's hidden souvenirs, the spelling
//  challenges (with stars, story choices, knots and catches), and the story
//  flow between worlds.
// ============================================================================
window.GAME = (function () {
  var C = CORE, T = THREE, cam = C.camera, V = function (x, y, z) { return new T.Vector3(x, y, z); };
  function $(id) { return document.getElementById(id); }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var NW = STORY.WORLDS.length;

  // ---------------------------------------------------------------- settings + progress
  var DEF = { one: 0, two: 50, three: 50, flash: 3, showCount: false, voice: false, music: true, sfx: true, quality: "high", clues: true };
  var S = Object.assign({}, DEF, load("isla6-settings", {}));
  function fresh() { return { world: 0, unlocked: 0, letters: [], stage: 0, introSeen: false, done: false, seen: [], stars: {}, hats: [], hat: null }; }
  var P = Object.assign(fresh(), load("isla6-progress", {}));
  function saveS() { save("isla6-settings", S); }
  function saveP() { save("isla6-progress", P); }
  AUDIO.on.music = S.music; AUDIO.on.sfx = S.sfx;
  function SD() { return WD.stages[P.stage || 0]; }
  function SW() { return W.stages[P.stage || 0]; }
  function totalStars() { return Object.keys(P.stars).reduce(function (s, k) { return s + P.stars[k]; }, 0); }

  // ---------------------------------------------------------------- Isla and the team
  var isla = CHARS.buildIsla();
  var M = CAST.build();
  var ALL = Object.keys(M);
  var FLYY = { zero: 1.25 };
  var members = [];   // who's with Isla right now
  var wideSlots = false;   // in a challenge the team spreads out to the sides, out of the camera's way
  function slotOf(n) {
    if (wideSlots) { var k = Math.floor(n / 2); return [(n % 2 ? 1 : -1) * (1.5 + k * 1.15), 0.4 - k * 0.45]; }
    var row = Math.floor(n / 4), col = n % 4;
    var side = [-1.5, 1.6, -2.9, 3.0][col] + (row % 2 ? 0.5 : 0), back = -0.6 - row * 1.5;
    return [side, back];
  }
  function slotPos(id, at, face) {
    var n = members.indexOf(id), s = slotOf(n < 0 ? 0 : n), c = Math.cos(face), sn = Math.sin(face);
    return V(at.x + s[0] * c + s[1] * sn, at.y, at.z - s[0] * sn + s[1] * c);
  }
  function placeTeam(scene, at, face, ground, list) {
    members = (list || members).slice();
    ALL.forEach(function (id) {
      var f = M[id];
      if (members.indexOf(id) < 0) { if (f.parent) f.parent.remove(f); f.visible = false; return; }
      scene.add(f); f.visible = true;
      var p = slotPos(id, at, face); if (ground) p.y = ground(p.x, p.z); p.y += FLYY[id] || 0;
      f.position.copy(p); f.rotation.set(0, face, 0); f.userData.mode = "idle";
    });
  }
  function tickTeam(dt) { ALL.forEach(function (id) { var f = M[id]; if (f.visible && f.parent) CAST.animate(f, dt); }); }
  // someone new joins the team: a burst of sparkles and a little banner
  function joinFx(newIds) {
    newIds.forEach(function (id, k) {
      setTimeout(function () {
        var f = M[id]; if (!f.parent) return;
        C.burst(f.parent, f.position.clone().add(V(0, 1, 0)), { color: STORY.COLORS[id] || "#ffe68a", n: 70, speed: 6 });
        toast("<b>" + STORY.NAMES[id] + "</b> joined the team!", STORY.COLORS[id]); AUDIO.sfx("collect");
      }, 400 + k * 900);
    });
  }
  function setMembers(list, scene, announce) {
    var before = members.slice(); list = list || [];
    placeTeam(scene, isla.position, isla.rotation.y, W ? W.heightAt : null, list);
    if (announce) joinFx(list.filter(function (id) { return before.indexOf(id) < 0; }));
  }

  // ---------------------------------------------------------------- the title scene
  var title = (function () {
    var scene = new T.Scene();
    scene.fog = new T.Fog("#1a1040", 30, 120);
    var sky = C.sky({ top: "#06041a", mid: "#3a2a7a", bot: "#ff9a7a", stars: 1.4, sunDir: V(0.6, 0.05, -1), sun: "#ffb08a", sunSize: 2 });
    scene.add(sky);
    scene.environment = C.envFrom("#3a2a7a", "#c88aa8", "#2a1a3a");
    C.lights(scene, { sky: "#c8b8ff", ground: "#6a3a5a", hemi: 0.95, sun: "#ffd0a8", sunI: 1.5, sunPos: V(12, 18, 14), shadowR: 12 });
    var island = new T.Group(); scene.add(island);
    var top = C.terrain(16, 52, function (x, z) { var d = Math.hypot(x, z); return d > 6.4 ? -Math.pow(d - 6.4, 1.3) * 1.6 : (C.fbm(x * 0.4, z * 0.4, 3) - 0.5) * 0.3; }, function (x, z, y) { return y < -0.5 ? "#7a5a4a" : C.noise(x * 2, z * 2) > 0.5 ? "#6fc24f" : "#58ad42"; });
    island.add(top);
    var under = C.mesh(new T.ConeGeometry(6.6, 9, 12, 3), C.std("#6a4a5a", { flat: true }), 0, -4.8, 0); under.rotation.x = Math.PI; island.add(under);
    var gr = C.grass({ n: 900, x0: -6, x1: 6, z0: -6, z1: 6, inside: function (x, z) { return Math.hypot(x, z) < 6; }, colors: ["#5fb84a", "#7cc24f", "#4ea43c"], h: 0.45, seed: 3 }); island.add(gr);
    var B = KIT.Batch({ r: 0.8 }), r = C.rng(7);
    KIT.addTree(B, -3.8, 0, -3, 0.75, ["#e0602a", "#f0a030", "#e8c040"], r);
    KIT.addBare(B, 4.2, 0, -2.6, 0.75, r, true);
    island.add(B.build());
    // glowing threads looping around the island, like a web being woven
    var threads = new T.Group(); scene.add(threads);
    var TC = ["#ffd36b", "#9ad8ff", "#ff9ad0", "#c8a8ff", "#a8ff9a"];
    for (var i = 0; i < 9; i++) {
      var pts = [], a0 = i * 0.7;
      for (var k = 0; k <= 24; k++) { var a = a0 + k / 24 * Math.PI * 2.2; pts.push(V(Math.cos(a) * (9 + Math.sin(k * 0.7 + i) * 2), 2 + Math.sin(a * 2 + i) * 3 + i * 0.4, Math.sin(a) * (8 + Math.cos(k + i) * 2) - 5)); }
      var th = C.thread(pts, TC[i % 5], { r: 0.014, op: 0.38, core: TC[i % 5] }); threads.add(th);
    }
    var motes = C.field({ n: 120, r: 16, y0: -6, y1: 10, size: 0.3, color: "#ffe6a8", wander: 0.4, pulse: true }); scene.add(motes);
    var tangler = CAST.buildTangler(); tangler.scale.setScalar(2.4); tangler.position.set(8, -2, -26); tangler.traverse(function (x) { if (x.material) { x.material = x.material.clone(); x.material.transparent = true; x.material.opacity = 0.35; } }); scene.add(tangler);
    var t = 0;
    return {
      scene: scene,
      enter: function () {
        scene.add(isla); isla.position.set(0, 0, 0.8); isla.rotation.set(0, 0.3, 0); isla.userData.mode = "idle"; isla.visible = true;
        members = ["kuromi", "baku", "george", "shoemi"];
        placeTeam(scene, V(0, 0, 0.8), 0.3, null, members);
        C.setLook({ bloom: 0.45, vig: 0.38 });
      },
      tick: function (dt) {
        t += dt; sky.userData.tick(t); motes.userData.tick(t, dt); C.tickWind(t);
        var bob = Math.sin(t * 0.6) * 0.25; island.position.y = bob;
        isla.position.y = bob; isla.userData.mode = (t % 9) > 7.6 ? "wave" : "idle";
        members.forEach(function (id) { M[id].position.y = bob + (FLYY[id] || 0); });
        M.kuromi.userData.mode = (t % 7) > 5.5 ? "happy" : "idle"; M.george.userData.mode = (t % 11) > 9.6 ? "roar" : "idle";
        threads.rotation.y = t * 0.06;
        tangler.userData.mode = "weave"; CAST.animate(tangler, dt);
        CHARS.animIsla(isla, dt); tickTeam(dt);
        var wide = cam.aspect < 1 ? 1.6 : 1, side = cam.aspect > 1.2 ? 1 : 0;
        cam.position.set(Math.sin(t * 0.07) * 2 - 4.2 * side, 2.8, 11.5 * wide);
        cam.lookAt(-3.4 * side, 1.4, 0);
      },
    };
  })();

  // ---------------------------------------------------------------- portraits for the dialog box
  var portraits = {};
  function makePortraits() {
    var r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(160, 160); r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping;
    function shot(obj, camPos, look) {
      var sc = new T.Scene(); sc.add(new T.HemisphereLight("#ffffff", "#7a6a9a", 1.0));
      var d = new T.DirectionalLight("#fff4e0", 1.2); d.position.set(2, 3, 4); sc.add(d);
      var par = obj.parent, pos = obj.position.clone(), rot = obj.rotation.clone(), vis = obj.visible;
      sc.add(obj); obj.position.set(0, 0, 0); obj.rotation.set(0, 0, 0); obj.visible = true; obj.updateMatrixWorld(true);
      var c = new T.PerspectiveCamera(30, 1, 0.05, 100); c.position.copy(camPos); c.lookAt(look);
      r.setClearColor(0x000000, 0); r.render(sc, c);
      sc.remove(obj); if (par) par.add(obj); obj.position.copy(pos); obj.rotation.copy(rot); obj.visible = vis;
      return r.domElement.toDataURL("image/png");
    }
    function face(o, h, dist) { var s = o.scale.x; if (o.userData.parts.openMouth) { o.userData.parts.openMouth.visible = true; o.userData.parts.mouth.visible = false; } var u = shot(o, V(0.3 * s, h * s, dist * s), V(0, (h - 0.12) * s, 0)); if (o.userData.parts.openMouth) { o.userData.parts.openMouth.visible = false; o.userData.parts.mouth.visible = true; } return u; }
    function cat(o, flip) { var s = o.scale.x; return shot(o, V((flip ? -0.2 : 0.2) * s, 0.62 * s, 0.95 * s), V(0, 0.55 * s, 0.25 * s)); }
    portraits.isla = face(CHARS.buildIsla(), 1.5, 1.7);
    ["hermione", "luna", "manya", "katie", "marie", "katherine", "bilbo"].forEach(function (id) { portraits[id] = face(M[id], 1.45, 1.9); });
    ["squirrelflight", "lionblaze", "dovewing", "jayfeather", "brambleclaw", "ivypool"].forEach(function (id, i) { portraits[id] = cat(M[id], i % 2); });
    portraits.kuromi = shot(M.kuromi, V(0.15, 0.9, 1.6), V(0, 0.82, 0));
    portraits.baku = shot(M.baku, V(0.2, 1.2, 1.4), V(0, 1.12, 0));
    portraits.miffy = shot(M.miffy, V(0.1, 0.85, 1.5), V(0, 0.8, 0));
    portraits.george = shot(M.george, V(0.15, 0.7, 1.0), V(0, 0.62, 0));
    portraits.shoemi = shot(M.shoemi, V(0.35, 0.65, 1.1), V(0, 0.48, 0));
    portraits.zero = shot(M.zero, V(0, 0, 3.2), V(0, 0, 0));
    var tg = CAST.buildTangler(); portraits.tangler = shot(tg, V(0.6, 3.6, 2.4), V(0, 3.5, 0));
    var ot = TEAM.buildStranger(); TEAM.unhood(ot, true); portraits.ottoline = shot(ot, V(0, 1.95, 1.2), V(0, 1.9, 0));
    portraits.mom = face(TEAM.buildPerson({ hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a" }), 1.45, 1.9);
    portraits.dad = face(TEAM.buildPerson({ hair: "messy", hairColor: "#4a3020", top: "#3a6a9a", glasses: "#2a2a2a", eyes: "#4a3a2a" }), 1.45, 1.9);
    portraits.mcgonagall = face(TEAM.buildPerson({ hair: "bun", hairColor: "#4a4a4a", top: "#1a3a2a", glasses: "#3a3a3a", eyes: "#3a5a3a", robe: true }), 1.45, 1.9);
    portraits.mk = face(TEAM.buildPerson({ hair: "wavy", hairColor: "#2a1a14", top: "#4a8ab8", eyes: "#3a2a1a", skin: "#e0b08a" }), 1.45, 1.9);
    portraits.judge = face(TEAM.buildPerson({ hair: "bun", hairColor: "#b8b8c0", top: "#3a3a5a", glasses: "#8a6a2a", eyes: "#3a3a3a" }), 1.45, 1.9);
    portraits.dobby = portraits.george;
    var hatG = new T.Group(); var hc = THREE; var hh = CORE.mesh(new hc.ConeGeometry(0.4, 0.9, 16), CORE.std("#6a4a2a", { r: 0.9 }), 0, 0.5, 0); hh.rotation.z = 0.25; hatG.add(hh); hatG.add(CORE.mesh(new hc.CylinderGeometry(0.7, 0.7, 0.05, 20), CORE.std("#5a3a1a")));
    portraits.hat = shot(hatG, V(0, 0.5, 2.4), V(0, 0.4, 0));
    r.dispose(); try { r.forceContextLoss(); } catch (e) {}
  }

  // ---------------------------------------------------------------- dialog (and story choices)
  var dialogQ = null;
  function say(lines) {
    return new Promise(function (res) {
      var i = 0, box = $("dialog");
      function show() {
        if (i >= lines.length) { box.classList.remove("on"); dialogQ = null; setTimeout(res, 150); return; }
        var L = lines[i];
        if (L[0] === "?") { box.classList.remove("on"); dialogQ = null; return choose(L).then(function () { i++; show(); }); }
        var who = L[0];
        $("dlgPic").src = portraits[who] || portraits.isla; $("dlgPic").className = "pic " + who;
        $("dlgName").textContent = STORY.NAMES[who] || who;
        $("dlgText").innerHTML = beeHTML(L[1]);
        box.className = "dialog on " + who;
        box.querySelector(".dlgin").style.animation = "none"; void box.offsetWidth; box.querySelector(".dlgin").style.animation = "";
        AUDIO.sfx("tap");
        dialogQ = function () { i++; show(); };
      }
      show();
    });
  }
  $("dialog").addEventListener("pointerdown", function (e) { e.preventDefault(); if (dialogQ) dialogQ(); });
  // a choice: show the options; a wrong choice plays out, then asks again
  function choose(L) {
    return new Promise(function (res) {
      var box = $("choice");
      function ask() {
        $("chQ").innerHTML = beeHTML(L[1]); var list = $("chList"); list.innerHTML = "";
        L[2].forEach(function (opt) {
          var b = document.createElement("button"); b.className = "btn"; b.innerHTML = beeHTML(opt[0]);
          b.onclick = function () {
            AUDIO.sfx("choice"); box.classList.remove("on");
            say(opt[1]).then(function () { if (opt[2]) res(); else ask(); });
          };
          list.appendChild(b);
        });
        box.classList.add("on");
        if (window.__autoSpell) setTimeout(function () { var k = L[2].findIndex(function (o) { return o[2]; }); list.children[k].onclick(); }, 30);
      }
      ask();
    });
  }
  var toastT = null;
  function toast(html, color) {
    var el = $("toast"); el.innerHTML = html; el.style.setProperty("--tc", color || "#ffd36b");
    el.classList.remove("on"); void el.offsetWidth; el.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("on"); }, 3200);
  }

  // ---------------------------------------------------------------- tapping things in a challenge
  var pickState = null;
  function pick(meshes, prompt, ans) {
    return new Promise(function (res) {
      document.body.classList.add("picking"); SPELL.setMsg(prompt, "go"); $("pickMsg").textContent = prompt;
      pickState = { meshes: meshes, res: function (k) { document.body.classList.remove("picking"); pickState = null; res(k); } };
      if (window.__autoSpell) setTimeout(function () { if (pickState) { pickState.res(ans || 0); } }, 40);
    });
  }

  // ---------------------------------------------------------------- state
  var mode = "boot", W = null, WD = null, letters = [], beacon = null, target = null, marker = null, holding = false, hatItem = null;
  var camLook = V(), camPos = V(), shake = 0, keys = {}, notYetShown = false, busy = false, trail = [], encCam = null;
  function show(id, on) { $(id).classList.toggle("on", !!on); }
  function goTitle() {
    wideSlots = false; mode = "title"; SPELL.abort(); document.body.classList.remove("picking");
    title.enter(); document.body.className = "title"; updateTitleButtons(); AUDIO.play("title");
  }
  function updateTitleButtons() {
    var isNew = !P.introSeen && P.world === 0 && !P.letters.length;
    $("btnStartMain").textContent = isNew ? "Begin the Adventure" : P.done ? "Play Again" : "Continue";
    var wd = STORY.WORLDS[P.world];
    $("btnStartSub").textContent = isNew ? "" : P.done ? "You untangled every time!" : (wd.finale ? "Finale: " : "Chapter " + wd.num + ": ") + wd.name;
    $("btnNew").style.display = isNew ? "none" : "";
    $("starCount").textContent = totalStars() + " ★";
  }

  // ---------------------------------------------------------------- loading a world
  function enterWorld(idx, arriving) {
    WD = STORY.WORLDS[idx]; P.world = idx; saveP();
    $("loading").classList.add("on");
    return new Promise(function (res) { setTimeout(res, 60); }).then(function () {
      W = KIT.get(WD.id);
      $("loading").classList.remove("on");
      W.scene.add(isla); isla.visible = true; isla.scale.setScalar(1);
      CAST.wearHat(isla, P.hat);
      isla.position.set(W.spawn.x, W.heightAt(W.spawn.x, W.spawn.z), W.spawn.z);
      isla.rotation.set(0, W.spawn.face, 0); isla.userData.mode = "idle";
      target = null; encCam = null; trail = [];
      if (W.reset) W.reset();
      if (P.stage >= W.stages.length) P.stage = 0;
      W.stages.forEach(function (st, k) { if (st.reset) st.reset(); if (k < P.stage && st.done) st.done(); });
      if (W.setStage) W.setStage(P.stage);
      placeTeam(W.scene, isla.position, W.spawn.face, W.heightAt, SD().team || []);
      buildLetters(); buildHat();
      W.vivid.set(vivBase());
      C.setLook(W.look || {});
      snapCam();
      document.body.className = "explore";
      $("hudWorld").textContent = WD.name;
      hudNum(); drawSlots();
      mode = "explore";
      AUDIO.play(WD.music);
      notYetShown = false;
      return CINE.fade(0, 0.9);
    }).then(function () {
      if (arriving && WD.arrive) { busy = true; return say(WD.arrive).then(function () { busy = false; hint(true); }); }
      hint(true);
    });
  }
  function vivBase() { return W.vivOverride != null ? W.vivOverride : Math.min(1, 0.45 + P.letters.length * 0.06 + (P.stage || 0) * 0.12); }
  function hudNum() {
    var n = WD.stages.length;
    $("hudNum").textContent = (WD.finale ? "Finale" : "Chapter " + WD.num + " of 8") + "  ·  Challenge " + Math.min(n, (P.stage || 0) + 1) + " of " + n;
  }
  function camOffset() { var portrait = cam.aspect < 1; return V(0, portrait ? 10.5 : 7.4, portrait ? 13 : 10.5); }
  function snapCam() {
    camLook.copy(isla.position).add(V(0, 1.2, -3.4));
    camPos.copy(isla.position).add(camOffset());
    cam.position.copy(camPos); cam.lookAt(camLook);
  }

  // ---------------------------------------------------------------- loose letters (threads with letters on them)
  function buildLetters() {
    letters.forEach(function (L) { W.scene.remove(L.g); }); letters = [];
    if (beacon) { W.scene.remove(beacon); beacon = null; }
    WD.letters.split("").forEach(function (ch, i) {
      if (P.letters.indexOf(i) >= 0) return;
      var s = W.letterSpots[i], y = W.heightAt(s[0], s[1]);
      var g = new T.Group(); g.position.set(s[0], y, s[1]);
      var spr = C.letterSprite(ch, "#ffe68a", 1.5); spr.position.y = 1.7; g.add(spr);
      var glow = C.glowSprite(WD.color, 3.2, 0.7); glow.position.y = 1.7; g.add(glow);
      // a little loose thread spiralling around the letter
      var pts = []; for (var k = 0; k <= 30; k++) { var a = k / 30 * Math.PI * 5; pts.push(V(Math.cos(a) * 0.7, 0.3 + k / 30 * 2.6, Math.sin(a) * 0.7)); }
      var th = C.thread(pts, WD.color, { r: 0.02, op: 0.85 }); g.add(th);
      var ring = new T.Mesh(new T.RingGeometry(0.8, 1.0, 40), new T.MeshBasicMaterial({ color: "#ffe68a", transparent: true, opacity: 0.6, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08; g.add(ring);
      W.scene.add(g);
      letters.push({ i: i, ch: ch, g: g, spr: spr, glow: glow, ring: ring, th: th });
    });
    refreshBeacon();
  }
  function gated() { return SD().gate && P.letters.length < 5; }
  function refreshBeacon() { if (beacon) { W.scene.remove(beacon); beacon = null; } if (!gated()) makeBeacon(); }
  function makeBeacon() {
    var g = new T.Group(), s = SW().spot; g.position.set(s.x, W.heightAt(s.x, s.z), s.z);
    var bm = new T.Mesh(new T.CylinderGeometry(0.9, 1.4, 30, 20, 1, true), new T.MeshBasicMaterial({ color: WD.color, transparent: true, opacity: 0.2, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
    bm.position.y = 15; g.add(bm);
    var ring = new T.Mesh(new T.RingGeometry(1.4, 1.8, 48), new T.MeshBasicMaterial({ color: WD.color, transparent: true, opacity: 0.8, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.1; g.add(ring);
    g.userData.ring = ring; g.userData.beam = bm;
    W.scene.add(g); beacon = g;
  }
  function drawSlots() {
    var box = $("slots"); box.innerHTML = "";
    WD.letters.split("").forEach(function (ch, i) {
      var s = document.createElement("span"); s.className = "slot" + (P.letters.indexOf(i) >= 0 ? " got" : "");
      s.textContent = P.letters.indexOf(i) >= 0 ? ch : ""; s.id = "slot" + i; box.appendChild(s);
    });
    var hat = CAST.HATS.filter(function (h) { return h.world === WD.id; })[0];
    $("hudHat").textContent = hat ? (P.hats.indexOf(hat.id) >= 0 ? "Souvenir found ✓" : "A souvenir is hidden here...") : "";
  }
  function collect(L) {
    letters.splice(letters.indexOf(L), 1);
    P.letters.push(L.i); saveP(); AUDIO.sfx("collect");
    C.burst(W.scene, L.g.position.clone().add(V(0, 1.7, 0)), { color: "#ffe68a", n: 90, speed: 9 });
    var sp = L.g.position.clone().add(V(0, 1.7, 0)).project(cam);
    var fx = document.createElement("div"); fx.className = "flyLetter"; fx.textContent = L.ch;
    fx.style.left = ((sp.x + 1) / 2 * innerWidth) + "px"; fx.style.top = ((1 - sp.y) / 2 * innerHeight) + "px";
    document.body.appendChild(fx);
    var slot = $("slot" + L.i).getBoundingClientRect();
    requestAnimationFrame(function () { fx.style.left = (slot.left + slot.width / 2) + "px"; fx.style.top = (slot.top + slot.height / 2) + "px"; fx.style.transform = "translate(-50%,-50%) scale(0.5)"; });
    setTimeout(function () { fx.remove(); drawSlots(); var sl = $("slot" + L.i); if (sl) sl.classList.add("pop"); }, 850);
    W.scene.remove(L.g);
    var to = vivBase(), from = to - 0.06;
    C.tween(1.5, function (k) { W.vivid.set(C.lerp(from, to, k)); });
    if (P.letters.length >= 5) setTimeout(function () { refreshBeacon(); if (!SD().gate) return; busy = true; target = null; say(WD.gotAll).then(function () { busy = false; }); }, 1100);
  }
  // Kuromi's souvenir, hidden somewhere off the path
  function buildHat() {
    if (hatItem) { W.scene.remove(hatItem); hatItem = null; }
    var h = CAST.HATS.filter(function (x) { return x.world === WD.id; })[0];
    if (!h || !W.hatSpot || P.hats.indexOf(h.id) >= 0) return;
    var g = new T.Group(), s = W.hatSpot; g.position.set(s[0], W.heightAt(s[0], s[1]), s[1]);
    var hm = CAST.buildHat(h.id); hm.position.y = 0.6; hm.scale.setScalar(1.3); g.add(hm);
    var gl = C.glowSprite("#ff7ab8", 2.4, 0.55); gl.position.y = 1; g.add(gl);
    g.userData = { hat: h, hm: hm };
    W.scene.add(g); hatItem = g;
  }
  function grabHat() {
    var h = hatItem.userData.hat; W.scene.remove(hatItem); hatItem = null;
    P.hats.push(h.id); saveP(); AUDIO.sfx("star"); drawSlots();
    C.burst(W.scene, isla.position.clone().add(V(0, 1.5, 0)), { color: "#ff7ab8", n: 90, speed: 7 });
    busy = true; target = null;
    say([["kuromi", "Ooh! That's my " + h.name + "! I got it from " + h.from + ". You can have it. Wear it from the Wardrobe on the title screen. You'll look almost as cool as me."]]).then(function () { busy = false; });
  }

  // ---------------------------------------------------------------- input
  var ray = new T.Raycaster(), ndc = new T.Vector2();
  function groundPoint(e) {
    ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, cam);
    var hit = ray.intersectObjects(W.floors || [W.ground], false)[0];
    if (hit) return hit.point;
    // flat-floored worlds: intersect the y=0 plane
    var pl = new T.Plane(V(0, 1, 0), 0), p = V();
    return ray.ray.intersectPlane(pl, p) ? p : null;
  }
  var canvas = C.renderer.domElement;
  canvas.addEventListener("pointerdown", function (e) {
    AUDIO.init();
    if (pickState) {
      ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, cam);
      var hits = ray.intersectObjects(pickState.meshes, false);
      if (hits[0]) { var k = pickState.meshes.indexOf(hits[0].object); if (k >= 0) pickState.res(k); }
      return;
    }
    if (mode !== "explore" || busy) return;
    var p = groundPoint(e); if (!p) return;
    holding = true; setTarget(p, true);
  });
  canvas.addEventListener("pointermove", function (e) { if (!holding || mode !== "explore" || busy) return; var p = groundPoint(e); if (p) setTarget(p, false); });
  window.addEventListener("pointerup", function () { holding = false; });
  window.addEventListener("pointercancel", function () { holding = false; });
  window.addEventListener("keydown", function (e) { keys[e.key.toLowerCase()] = true; });
  window.addEventListener("keyup", function (e) { keys[e.key.toLowerCase()] = false; });
  function setTarget(p, showMark) {
    target = p.clone();
    if (showMark) {
      if (!marker) { marker = new T.Mesh(new T.RingGeometry(0.35, 0.55, 32), new T.MeshBasicMaterial({ color: "#fff6c0", transparent: true, opacity: 0.9, depthWrite: false, side: T.DoubleSide })); marker.rotation.x = -Math.PI / 2; }
      W.scene.add(marker); marker.position.copy(p).add(V(0, 0.08, 0)); marker.userData.t = 0;
    }
    hint(false);
  }
  var hintTimer = null;
  function hint(on) { clearTimeout(hintTimer); $("hint").classList.toggle("on", !!on); if (on) hintTimer = setTimeout(function () { $("hint").classList.remove("on"); }, 6000); }

  // ---------------------------------------------------------------- exploring
  function explore(dt, t) {
    var pos = isla.position, mv = V();
    var kx = (keys["arrowright"] || keys["d"] ? 1 : 0) - (keys["arrowleft"] || keys["a"] ? 1 : 0);
    var kz = (keys["arrowdown"] || keys["s"] ? 1 : 0) - (keys["arrowup"] || keys["w"] ? 1 : 0);
    if (busy) { kx = kz = 0; target = null; }
    if (kx || kz) { mv.set(kx, 0, kz).normalize(); target = null; }
    else if (target) { mv.set(target.x - pos.x, 0, target.z - pos.z); if (mv.length() < 0.25) { target = null; mv.set(0, 0, 0); } else mv.normalize(); }
    var speed = 6.2;
    if (mv.lengthSq() > 0) {
      var nx = pos.x + mv.x * speed * dt, nz = pos.z + mv.z * speed * dt, h0 = W.heightAt(pos.x, pos.z);
      // no walking off a ledge or up a wall (stairs are fine)
      function ok(x, z) { return !W.blocked(x, z) && Math.abs(W.heightAt(x, z) - h0) < 0.7; }
      if (ok(nx, nz)) { pos.x = nx; pos.z = nz; }
      else if (ok(nx, pos.z)) pos.x = nx;
      else if (ok(pos.x, nz)) pos.z = nz;
      else target = null;
      var want = Math.atan2(mv.x, mv.z), cur = isla.rotation.y, d = ((want - cur + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      isla.rotation.y = cur + d * Math.min(1, dt * 10);
      isla.userData.mode = "walk"; isla.userData.speed = speed;
    } else isla.userData.mode = "idle";
    pos.y = C.lerp(pos.y, W.heightAt(pos.x, pos.z), Math.min(1, dt * 15));
    letters.slice().forEach(function (L) {
      L.spr.position.y = 1.7 + Math.sin(t * 2 + L.i) * 0.25; L.glow.position.y = L.spr.position.y; L.th.rotation.y = t * 1.5;
      L.ring.scale.setScalar(1 + Math.sin(t * 3 + L.i) * 0.08);
      var dx = pos.x - L.g.position.x, dz = pos.z - L.g.position.z;
      if (dx * dx + dz * dz < 2.2 && !busy) collect(L);
    });
    if (hatItem) {
      hatItem.userData.hm.rotation.y = t * 1.2; hatItem.userData.hm.position.y = 0.6 + Math.sin(t * 2) * 0.15;
      if (Math.hypot(pos.x - hatItem.position.x, pos.z - hatItem.position.z) < 1.5 && !busy) grabHat();
    }
    if (beacon) { beacon.userData.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.1); beacon.userData.beam.material.opacity = 0.16 + Math.sin(t * 2) * 0.06; }
    if (marker && marker.parent) { marker.userData.t += dt; marker.scale.setScalar(1 + marker.userData.t * 1.2); marker.material.opacity = Math.max(0, 0.9 - marker.userData.t * 1.4); if (marker.userData.t > 0.7) W.scene.remove(marker); }
    var es = SW().spot, ed = Math.hypot(pos.x - es.x, pos.z - es.z);
    if (ed < 2.6 && !busy) {
      if (!gated()) startChallenge();
      else if (!notYetShown) { notYetShown = true; busy = true; target = null; say(WD.notYet).then(function () { busy = false; }); }
    } else if (ed > 6) notYetShown = false;
    // the team follows along Isla's path
    var lastT = trail[trail.length - 1];
    if (!lastT || lastT.distanceTo(pos) > 0.3) { trail.push(pos.clone()); if (trail.length > 120) trail.shift(); }
    var moving = isla.userData.mode === "walk";
    members.forEach(function (id, n) {
      var f = M[id], wantP;
      if (moving) {
        var idx = Math.max(0, trail.length - 1 - (n + 1) * 4), tp = trail[idx] || pos;
        var side = (n % 2 ? 1 : -1) * 0.8;
        wantP = tp.clone().add(V(Math.cos(isla.rotation.y) * side, 0, -Math.sin(isla.rotation.y) * side));
      } else wantP = slotPos(id, pos, isla.rotation.y);
      wantP.y = W.heightAt(wantP.x, wantP.z) + (FLYY[id] || 0);
      var prev = f.position.clone();
      f.position.lerp(wantP, Math.min(1, dt * (moving ? 4 : 2.2)));
      var step = f.position.clone().sub(prev); step.y = 0;
      if (step.lengthSq() > 0.00005) { f.rotation.y = Math.atan2(step.x, step.z); f.userData.mode = "walk"; f.userData.speed = 5; }
      else { if (f.userData.mode === "walk") f.userData.mode = "idle"; f.rotation.y += (((isla.rotation.y - f.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * Math.min(1, dt * 3); }
    });
    tickTeam(dt);
    var wantPos = pos.clone().add(camOffset()), wantLook = pos.clone().add(V(0, 1.2, -3.4));
    camPos.lerp(wantPos, Math.min(1, dt * 3)); camLook.lerp(wantLook, Math.min(1, dt * 4));
    cam.position.copy(camPos); cam.lookAt(camLook);
  }

  // ---------------------------------------------------------------- the challenge
  function startChallenge() {
    if (mode !== "explore") return;
    mode = "challenge"; busy = true; target = null; hint(false);
    var E = SW().enc, D = SD();
    if (beacon) { W.scene.remove(beacon); beacon = null; }
    var from = isla.position.clone(), to = V(E.islaAt.x, E.islaY != null ? E.islaY : W.heightAt(E.islaAt.x, E.islaAt.z), E.islaAt.z);
    var tAt = E.teamAt ? V(E.teamAt.x, 0, E.teamAt.z) : to;
    var cFrom = cam.position.clone(), lFrom = camLook.clone();
    var ec = { pos: E.cam.pos, look: E.cam.look }; encCam = null;
    var face = Math.atan2(E.face.x - to.x, E.face.z - to.z);
    var tStarts = {}; members.forEach(function (id) { tStarts[id] = M[id].position.clone(); });
    document.body.className = "challenge"; wideSlots = true;
    isla.userData.mode = "walk"; isla.userData.speed = 3;
    C.tween(1.4, function (k) {
      isla.position.lerpVectors(from, to, k); if (E.islaY == null) isla.position.y = W.heightAt(isla.position.x, isla.position.z);
      members.forEach(function (id) { var sp = slotPos(id, tAt, face); sp.y = W.heightAt(sp.x, sp.z) + (FLYY[id] || 0); M[id].position.lerpVectors(tStarts[id], sp, k); M[id].userData.mode = k < 1 ? "walk" : "idle"; });
      cam.position.lerpVectors(cFrom, ec.pos, k); camLook.lerpVectors(lFrom, ec.look, k); cam.lookAt(camLook);
    }, function () {
      encCam = ec;
      isla.userData.mode = "idle"; isla.rotation.y = face;
      members.forEach(function (id) { M[id].rotation.y = face; M[id].userData.mode = "idle"; });
      assistN = 0;
      say(D.start || []).then(function () {
        AUDIO.play(D.enc.music || (D.enc.type === "battle" ? "guards" : "mischief"));
        var helper = members.indexOf("katie") >= 0 ? "Katie's Second Look" : members.indexOf("luna") >= 0 ? "Luna's Spectrespecs" : members.indexOf("kuromi") >= 0 ? "Kuromi's Second Look" : "Second Look";
        return SPELL.run({
          settings: S, title: D.enc.title, goal: D.enc.goal, foe: D.enc.foe, type: D.enc.type, doneText: D.enc.done,
          pool: D.enc.pool ? STORY.POOLS[D.enc.pool] : null, mix: D.enc.mix, helpName: helper,
          begin: E.begin, beforeWord: E.choose,
          onCorrect: function (i, word, combo) {
            if (W.onWord) W.onWord(word);
            var tgt = E.target(i - 1);
            var helperId = D.enc.assists ? D.enc.assists[(i - 1) % D.enc.assists.length] : E.assister ? E.assister(i - 1) : null;
            if (D.enc.moves && E.target) KIT.flashLabel(W.scene, D.enc.moves[(i - 1) % D.enc.moves.length], tgt.clone().add(V(0, 2.2, 0)), STORY.COLORS[helperId] || "#fff4c8", 7);
            return Promise.all([castLetters(word, tgt, combo), assist(tgt, helperId)]).then(function () {
              shake = D.enc.type === "battle" ? 0.35 : 0.12; return E.hit(i);
            });
          },
          onMiss: function () {
            var p = E.miss();
            if (D.enc.type === "battle") {
              setTimeout(function () { isla.userData.mode = "hit"; inkSplat(); shake = 0.25; }, 300);
              setTimeout(function () { isla.userData.mode = "idle"; }, 1000);
            }
            return p;
          },
        });
      }).then(function (res) {
        if (!res || res.aborted) return;
        var key = WD.id + ":" + (P.stage || 0), was = P.stars[key] || 0;
        if (res.stars > was) { P.stars[key] = res.stars; saveP(); }
        return E.win().then(function () { return starBanner(res.stars, res.misses); }).then(function () { return stageDone(); });
      });
    });
  }
  function starBanner(n, misses) {
    var el = $("stars"); el.innerHTML = '<div class="row">' + [0, 1, 2].map(function (k) { return '<i class="' + (k < n ? "on" : "") + '" style="animation-delay:' + (k * 0.25) + 's">★</i>'; }).join("") + "</div><small>" + (n === 3 ? "Perfect! Not a single miss!" : n === 2 ? "Great spelling! (" + misses + " miss" + (misses === 1 ? "" : "es") + ")" : "You did it! Try again for more stars.") + "</small>";
    el.classList.add("on"); AUDIO.sfx("star");
    return C.wait(2.2).then(function () { el.classList.remove("on"); });
  }
  // one challenge is finished: on to the next one, or the end of the world
  function stageDone() {
    var D = SD(); wideSlots = false;
    if ((P.stage || 0) >= WD.stages.length - 1) { P.stage = 0; return say(D.after || []).then(finishWorld); }
    return say(D.after || []).then(function () {
      P.stage = (P.stage || 0) + 1; saveP(); hudNum();
      var N = SD();
      C.tween(1.2, function (k) { W.vivid.set(C.lerp(vivBase() - 0.12, vivBase(), k)); });
      var pre = N.cine ? playCine(N.cine) : Promise.resolve();
      return pre.then(function () {
        if (W.setStage) W.setStage(P.stage);
        if (N.cine) {   // back from the cutscene: put everyone near the next challenge
          W.scene.add(isla); isla.visible = true; isla.scale.setScalar(1);
          var sp = SW().spot; isla.position.set(sp.x, W.heightAt(sp.x, sp.z), sp.z + 2.5); isla.rotation.set(0, Math.PI, 0);
          placeTeam(W.scene, isla.position, Math.PI, W.heightAt, members); snapCam();
          document.body.className = "explore"; mode = "explore";
        }
        setMembers(N.team || members, W.scene, true);
        if (N.cine) CINE.fade(0, 0.8);
        if (N.chain) { mode = "explore"; busy = false; return C.wait(N.cine ? 0.8 : 0.2).then(startChallenge); }
        camPos.copy(cam.position); camLook.copy(encCam ? encCam.look : camLook); encCam = null;
        mode = "explore"; busy = false; document.body.className = "explore";
        refreshBeacon(); hint(true); AUDIO.play(WD.music);
      });
    });
  }
  function playCine(name) {
    mode = "cine"; busy = false; document.body.className = "cinebody";
    return CINE.play(name).then(function () { if (P.seen.indexOf(name) < 0) { P.seen.push(name); saveP(); } });
  }
  // a teammate adds their own magic to Isla's spell (only teammates who are here right now)
  var assistN = 0;
  function assist(to, forced) {
    var pool = members.filter(function (id) { return STORY.CHEERS[id]; });
    if (!pool.length) return Promise.resolve();
    var id = forced && members.indexOf(forced) >= 0 && STORY.CHEERS[forced] ? forced : pool[assistN++ % pool.length];
    var who = M[id], col = STORY.COLORS[id] || "#ffd36b";
    var cheer = STORY.CHEERS[id][Math.floor(Math.random() * STORY.CHEERS[id].length)];
    var msg = $("spMsg");
    setTimeout(function () { msg.innerHTML += ' <span class="assist" style="--ac:' + col + '">' + STORY.NAMES[id] + ": " + cheer + "</span>"; }, 350);
    var k = who.userData.kind;
    who.userData.mode = k === "person" ? "cast" : k === "kuromi" ? "draw" : k === "baku" ? "slurp" : k === "george" ? "roar" : "happy";
    if (id === "kuromi") AUDIO.sfx("scribble"); if (id === "baku") AUDIO.sfx("slurp"); if (id === "george") AUDIO.sfx("squeak"); if (id === "shoemi") AUDIO.sfx("boing");
    return new Promise(function (res) {
      setTimeout(function () {
        var from = V(); who.getWorldPosition(from); from.y += k === "person" ? 1.4 : k === "cat" ? 0.5 : 0.7;
        var orb = C.glowSprite(col, 1.6, 1), core = C.glowSprite("#ffffff", 0.6, 1);
        W.scene.add(orb); W.scene.add(core);
        var ctrl = from.clone().lerp(to, 0.5).add(V(0, 3, 0));
        C.tween(0.65, function (kk) {
          var p = from.clone().lerp(ctrl, kk).lerp(ctrl.clone().lerp(to, kk), kk);
          orb.position.copy(p); core.position.copy(p);
          if (Math.random() < 0.5) C.burst(W.scene, p, { color: col, n: 4, speed: 1, grav: 0, life: 0.5, size: 0.45 });
        }, function () {
          W.scene.remove(orb); W.scene.remove(core);
          C.burst(W.scene, to, { color: col, n: 50, speed: 8 });
          who.userData.mode = "idle"; res();
        });
      }, 250);
    });
  }
  function castLetters(word, to, combo) {
    return new Promise(function (res) {
      isla.userData.mode = "cast"; AUDIO.sfx("cast");
      var book = V(); isla.userData.parts.book.getWorldPosition(book);
      var chars = word.replace(/\s/g, "").split(""), left = chars.length;
      var col = combo >= 3 ? "#ffd2f0" : "#ffe68a";
      chars.forEach(function (ch, i) {
        var s = C.letterSprite(ch.toUpperCase(), col, 0.85), g = C.glowSprite(WD.color, 1.4, 0.8);
        s.position.copy(book); g.position.copy(book); W.scene.add(s); W.scene.add(g);
        var ctrl = book.clone().lerp(to, 0.5).add(V(C.rand(-2.5, 2.5), C.rand(2.5, 4.5), C.rand(-1, 1)));
        var start = book.clone().add(V(C.rand(-0.3, 0.3), C.rand(0, 0.4), 0));
        setTimeout(function () {
          C.tween(0.75, function (k) {
            var a = start.clone().lerp(ctrl, k), b = ctrl.clone().lerp(to, k);
            s.position.copy(a.lerp(b, k)); g.position.copy(s.position);
            var sc = 0.85 * (1 - k * 0.4); s.scale.set(sc, sc, 1);
          }, function () { W.scene.remove(s); W.scene.remove(g); if (--left === 0) { isla.userData.mode = "idle"; res(); } }, function (k) { return k * k * (3 - 2 * k); });
        }, i * 60);
      });
    });
  }
  function inkSplat() { var el = $("ink"); el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); }
  function finishWorld() {
    var idx = STORY.WORLDS.indexOf(WD);
    P.letters = [];
    if (P.seen.indexOf(WD.id) < 0) P.seen.push(WD.id);
    if (idx + 1 > P.unlocked) P.unlocked = Math.min(NW - 1, idx + 1);
    if (WD.finale) { P.done = true; P.world = 0; P.unlocked = NW - 1; } else P.world = idx + 1;
    P.stage = 0; saveP();
    var chain = Promise.resolve();
    (WD.end || []).forEach(function (n) { chain = chain.then(function () { return playCine(n); }); });
    return chain.then(function () {
      if (WD.finale) return theEnd();
      return enterWorld(idx + 1, true);
    });
  }
  function theEnd() {
    show("theEnd", true); AUDIO.sfx("fanfare"); AUDIO.play("goodbye");
    return CINE.fade(0, 0.1).then(function () { goTitle(); document.body.className = "title"; show("theEnd", true); });
  }

  // ---------------------------------------------------------------- starting / menus
  function begin() {
    AUDIO.init();
    if (P.done) { P = Object.assign(fresh(), { unlocked: NW - 1, introSeen: true, seen: P.seen, stars: P.stars, hats: P.hats, hat: P.hat }); saveP(); }
    if (!P.introSeen) {
      P.introSeen = true; saveP();
      return playCine("intro").then(function () { return enterWorld(0, true); });
    }
    mode = "loading";
    return CINE.fade(1, 0.6).then(function () { return enterWorld(P.world, P.letters.length === 0 && (P.stage || 0) === 0); });
  }
  function playWorld(i) {
    show("mapPanel", false);
    if (i !== P.world) { P.letters = []; P.stage = 0; }
    P.world = i; saveP();
    mode = "loading";
    CINE.fade(1, 0.6).then(function () { return enterWorld(i, P.letters.length === 0 && (P.stage || 0) === 0); });
  }
  function watch(name) {
    show("mapPanel", false);
    playCine(name).then(function () { goTitle(); CINE.fade(0, 0.6); });
  }
  function drawMap() {
    var box = $("mapList"); box.innerHTML = "";
    STORY.WORLDS.forEach(function (w, i) {
      var open = i <= P.unlocked, saved = P.seen.indexOf(w.id) >= 0;
      var st = w.stages.map(function (s, k) { return P.stars[w.id + ":" + k] || 0; }), sum = st.reduce(function (a, b) { return a + b; }, 0);
      var b = document.createElement("button");
      b.className = "wcard" + (open ? "" : " locked") + (saved ? " saved" : "");
      b.style.setProperty("--wc", w.color);
      b.innerHTML = '<span class="gem">' + w.num + '</span><span class="wn">' + (w.finale ? "Finale" : "Chapter " + w.num) + " · " + w.part + "</span><b>" + (open ? w.name : "???") + "</b><small>" + (open ? w.blurb : "Locked") + "</small>" + (open ? '<span class="wst">' + st.map(function (n) { return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n); }).join(" ") + " </span>" : "") + (saved ? '<span class="tick">Untangled! ' + sum + "/9 ★</span>" : "");
      if (open) b.onclick = function () { AUDIO.sfx("tap"); playWorld(i); };
      box.appendChild(b);
    });
    var sc = $("sceneList"); sc.innerHTML = "";
    STORY.SCENES.forEach(function (s) {
      if (P.seen.indexOf(s[0]) < 0) return;
      var b = document.createElement("button"); b.className = "btn small ghost"; b.textContent = "▶ " + s[1];
      b.onclick = function () { AUDIO.sfx("tap"); watch(s[0]); }; sc.appendChild(b);
    });
    $("sceneWrap").style.display = sc.children.length ? "" : "none";
    var m = SPELL.missed(), tricky = Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).slice(0, 16);
    $("tricky").innerHTML = tricky.length ? tricky.map(function (w) { return "<span>" + w + "</span>"; }).join("") : "<em>No tricky words yet. Keep spelling!</em>";
  }
  function drawWardrobe() {
    var box = $("hatList"), ts = totalStars(); box.innerHTML = "";
    $("wardStars").textContent = ts + " ★ earned";
    [{ id: null, name: "No hat", from: "Just Isla" }].concat(CAST.HATS).forEach(function (h) {
      var open = !h.id || P.hats.indexOf(h.id) >= 0 || (h.stars && ts >= h.stars);
      var b = document.createElement("button"); b.className = "hcard" + (open ? "" : " locked") + (P.hat === h.id ? " on" : "");
      b.innerHTML = "<b>" + (open ? h.name : "???") + "</b><small>" + (open ? "From " + h.from : h.stars ? "Earn " + h.stars + " stars" : "Hidden somewhere in " + (STORY.WORLDS.filter(function (w) { return w.id === h.world; })[0] || {}).name) + "</small>";
      if (open) b.onclick = function () { P.hat = h.id; saveP(); CAST.wearHat(isla, P.hat); AUDIO.sfx("boing"); drawWardrobe(); };
      box.appendChild(b);
    });
  }

  // ---------------------------------------------------------------- settings panel
  function drawSettings() {
    ["one", "two", "three"].forEach(function (k) { $("mix-" + k).value = S[k]; $("mixv-" + k).textContent = S[k] + "%"; });
    $("flashSec").value = S.flash; $("flashV").textContent = S.flash + (S.flash === 1 ? " second" : " seconds");
    $("optCount").checked = S.showCount; $("optVoice").checked = S.voice; $("optMusic").checked = S.music; $("optSfx").checked = S.sfx;
    $("optQuality").checked = S.quality !== "high";
    $("mixBar").innerHTML = ["one", "two", "three"].map(function (k) { return '<i class="' + k + '" style="width:' + S[k] + '%"></i>'; }).join("");
  }
  function setMix(key, val) {
    val = Math.round(val);
    var others = ["one", "two", "three"].filter(function (k) { return k !== key; });
    var rest = 100 - val, a = S[others[0]], b = S[others[1]], sum = a + b;
    var na = sum ? Math.round(rest * a / sum) : Math.round(rest / 2);
    S[key] = val; S[others[0]] = na; S[others[1]] = rest - na;
    saveS(); drawSettings();
  }
  function wire() {
    ["one", "two", "three"].forEach(function (k) { $("mix-" + k).addEventListener("input", function (e) { setMix(k, +e.target.value); }); });
    document.querySelectorAll("[data-mix]").forEach(function (b) {
      b.addEventListener("click", function () { var v = b.dataset.mix.split(",").map(Number); S.one = v[0]; S.two = v[1]; S.three = v[2]; saveS(); drawSettings(); AUDIO.sfx("tap"); });
    });
    $("flashSec").addEventListener("input", function (e) { S.flash = +e.target.value; saveS(); drawSettings(); });
    $("optCount").onchange = function (e) { S.showCount = e.target.checked; saveS(); };
    $("optVoice").onchange = function (e) { S.voice = e.target.checked; saveS(); if (S.voice) AUDIO.say("Hello, Isla!"); };
    $("optMusic").onchange = function (e) { S.music = e.target.checked; saveS(); AUDIO.setMusic(S.music); };
    $("optSfx").onchange = function (e) { S.sfx = e.target.checked; saveS(); AUDIO.setSfx(S.sfx); };
    $("optQuality").onchange = function (e) { S.quality = e.target.checked ? "low" : "high"; saveS(); C.setQuality(S.quality === "high"); C.resize(); };
    $("btnReset").onclick = function () {
      if (!confirm("Start the whole adventure over from the beginning? (Settings, stars and hats are kept.)")) return;
      P = Object.assign(fresh(), { stars: P.stars, hats: P.hats, hat: P.hat }); saveP();
      try { localStorage.removeItem("isla6-missed"); } catch (e) {}
      show("setPanel", false); goTitle();
    };
    $("btnStart").onclick = function () { AUDIO.sfx("tap"); show("theEnd", false); begin(); };
    $("btnNew").onclick = function () {
      if (!confirm("Start a brand new adventure? The chapters will be locked again (your stars and hats are kept).")) return;
      P = Object.assign(fresh(), { stars: P.stars, hats: P.hats, hat: P.hat }); saveP(); updateTitleButtons(); begin();
    };
    $("btnMap").onclick = function () { AUDIO.init(); AUDIO.sfx("tap"); drawMap(); show("mapPanel", true); };
    $("btnWard").onclick = function () { AUDIO.init(); AUDIO.sfx("tap"); drawWardrobe(); show("wardPanel", true); };
    $("btnSet").onclick = $("hudSet").onclick = function () { AUDIO.init(); AUDIO.sfx("tap"); drawSettings(); show("setPanel", true); };
    $("hudHome").onclick = function () {
      AUDIO.sfx("tap");
      if (mode === "challenge" && !confirm("Leave this challenge? You can come back to it any time.")) return;
      if (pickState) { document.body.classList.remove("picking"); pickState = null; }
      CINE.fade(1, 0.4).then(function () { goTitle(); return CINE.fade(0, 0.6); });
    };
    document.querySelectorAll("[data-close]").forEach(function (b) { b.onclick = function () { AUDIO.sfx("tap"); show(b.dataset.close, false); updateTitleButtons(); }; });
    $("btnSkip").onclick = function () { CINE.skip(); };
    $("theEnd").onclick = function () { show("theEnd", false); };
    document.addEventListener("visibilitychange", function () { if (!document.hidden) AUDIO.init(); });
  }

  // ---------------------------------------------------------------- main loop
  var last = performance.now(), clock = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    frame(dt);
  }
  window.__adv = function (sec) { for (var k = 0; k < sec * 30; k++) frame(1 / 30); };
  function frame(dt) {
    clock += dt;
    C.tickTweens(dt);
    var scene = null;
    if (CINE.state.active) {
      CINE.tick(dt); scene = CINE.state.scene; cam.clearViewOffset(); C.tickBursts(dt);
    } else if (mode === "title") {
      title.tick(dt); scene = title.scene; cam.clearViewOffset();
    } else if (W && (mode === "explore" || mode === "challenge" || mode === "loading")) {
      if (mode === "explore") explore(dt, clock);
      if (mode === "challenge") { tickTeam(dt); if (encCam) { cam.position.copy(encCam.pos); cam.lookAt(encCam.look); } }
      W.tick(clock, dt);
      CHARS.animIsla(isla, dt);
      C.tickBursts(dt);
      scene = W.scene;
      if (document.body.classList.contains("spelling") && !document.body.classList.contains("picking") && cam.aspect >= 1) cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.17, innerWidth, innerHeight);
      else cam.clearViewOffset();
    }
    if (window.__camO) { cam.position.set(__camO[0], __camO[1], __camO[2]); cam.lookAt(__camO[3], __camO[4], __camO[5]); }
    if (shake > 0) { shake = Math.max(0, shake - dt * 0.8); cam.position.add(V(C.rand(-1, 1), C.rand(-1, 1), 0).multiplyScalar(shake * 0.3)); }
    if (scene) C.render(scene, cam);
  }

  // ---------------------------------------------------------------- boot
  function boot() {
    SPELL.buildKeys(); SPELL.setSettings(S);
    wire();
    C.setQuality(S.quality === "high"); C.resize();
    makePortraits();
    goTitle();
    $("boot").classList.add("gone");
    requestAnimationFrame(loop);
    CINE.fade(0, 1.2);
    setTimeout(function () { KIT.get(STORY.WORLDS[P.world].id); }, 600);
    window.__isla = { P: function () { return P; }, setStage: function (k) { P.stage = k; saveP(); }, W: function () { return W; }, S: S, startChallenge: startChallenge, enterWorld: enterWorld, collectAll: function () { letters.slice().forEach(collect); }, watch: watch, M: M, members: function () { return members; } };
  }
  var api = { isla: isla, M: M, boot: boot, settings: S, placeTeam: placeTeam, tickTeam: tickTeam, say: say, pick: pick, toast: toast, members: function () { return members; }, setMembers: setMembers, P: function () { return P; } };
  return api;
})();
window.addEventListener("load", function () {
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(GAME.boot); else GAME.boot();
});
