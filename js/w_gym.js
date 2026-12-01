// ============================================================================
//  LEVEL 8 — DECEMBER 8th (Part 10: The Last Word)
//  The gym at BASIS Scottsdale Primary East, set up for the all-school
//  Spelling Bee: a stage with a row of chairs and a single microphone, the
//  judges' table with its blue cloth, rows of families (Aunt Rach has a glitter
//  sign), and the cats up in the rafters. At 2:07 the great wave comes, the
//  ceiling turns to threads, and the loom comes down.
//    A. The Great Wave: everyone grabs on (and then: let go).
//    B. The Last Knot: the Tangler calls the knots, in reverse.
//    C. The Spelling Bee.
// ============================================================================
KIT.register("gym", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("gym"), r = C.rng(888);
  var B0 = W.B0 = K.base({
    fog: "#d8d0c0", fogNear: 60, fogFar: 160,
    sky: { top: "#4a7ae0", mid: "#a8c8f0", bot: "#f0e8d8", sunDir: V(0.3, 0.6, -0.5), sun: "#fff3c4", sunSize: 0.8 },
    env: ["#c8d8e8", "#f0e8d8", "#8a7a60"],
    light: { sky: "#fff4e0", ground: "#a88a60", hemi: 0.62, sun: "#fff2dc", sunI: 0.95, sunPos: V(12, 40, 20), shadowR: 34 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.3, vig: 0.3 };
  var SZ = -11.5;   // the front edge of the stage
  W.heightAt = function (x, z) { if (z < SZ && Math.abs(x) < 10) return 1.2; if (z < SZ + 3 && x > 10 && x < 12.5) return C.clamp((SZ + 3 - z) / 3, 0, 1) * 1.2; return 0; };
  W.walkable = function (x, z) { return Math.abs(x) < 13.4 && z > -16 && z < 13.5; };
  var ground = W.ground = mesh(new T.PlaneGeometry(200, 200), std("#8a7a6a", { r: 1 }), 0, -0.1, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  var B = K.Batch({ r: 0.8 });
  // the gym floor (wooden boards, a painted circle) and walls
  for (var i = 0; i < 28; i++) B.add(new T.BoxGeometry(1, 0.1, 30), V(-13.5 + i, -0.05, -2), null, 1, i % 2 ? "#d8a868" : "#cc9c5c");
  B.add(new T.TorusGeometry(3, 0.06, 6, 40), V(0, 0.02, 2), [Math.PI / 2, 0, 0], 1, "#c83a3a");
  K.room(B, W, { x: 0, z: -2, w: 28, d: 30, h: 6, noFloor: true, wall: "#e8e0cc", trim: "#3a5ab8" });
  // the stage
  B.add(new T.BoxGeometry(20, 1.2, 4.6), V(0, 0.6, -13.8), null, 1, "#5a3a7a"); B.add(new T.BoxGeometry(20, 0.08, 4.6), V(0, 1.22, -13.8), null, 1, "#7a5a3a");
  for (i = 0; i < 4; i++) B.add(new T.BoxGeometry(2.5, 0.3 * (i + 1), 0.75), V(11.25, 0.15 * (i + 1), SZ + 2.6 - i * 0.75), null, 1, "#7a5a3a");
  for (i = 0; i < 8; i++) K.chair(B, -8 + i * 2.2, -15, 0, "#3a3a4a");
  B.add(new T.CylinderGeometry(0.03, 0.03, 1.6, 8), V(0, 2, -12.2), null, 1, "#2a2a2a"); B.add(new T.CylinderGeometry(0.3, 0.3, 0.04, 12), V(0, 1.24, -12.2), null, 1, "#2a2a2a");
  B.add(new T.BoxGeometry(0.1, 0.18, 0.1), V(0, 2.85, -12.2), null, 1, "#4a4a4a");
  // the judges' table with its blue cloth
  B.add(new T.BoxGeometry(5, 0.9, 1.2), V(-8, 0.45, -8.5), null, 1, "#2a5ab8"); K.box(W, -8, -8.5, 5, 1.2);
  // the rafters
  for (i = 0; i < 6; i++) B.add(new T.BoxGeometry(28, 0.4, 0.4), V(0, 7.2, -14 + i * 5), null, 1, "#6a6a72");
  // the bake sale table, by the door
  B.add(new T.BoxGeometry(4, 0.8, 1), V(10.6, 0.4, 11.6), null, 1, "#e8d0a0"); K.box(W, 10.6, 11.6, 4, 1);
  scene.add(B.build());
  var banner = K.sign("ALL-SCHOOL SPELLING BEE", { w: 12, tw: 1024, th: 128, size: 76, bg: "#2a3a9a", color: "#ffe68a" }); banner.position.set(0, 5.2, -16.7); scene.add(banner);
  var clock = K.sign("2:00", { w: 1.4, tw: 256, th: 128, size: 90, bg: "#ffffff", color: "#1a1a1a" }); clock.position.set(9, 5, -16.7); scene.add(clock);
  function setClock(t) { clock.material.map = C.textTex(t, { w: 256, h: 128, size: 90, bg: "#ffffff", color: "#1a1a1a" }); clock.material.needsUpdate = true; }
  // the audience (instanced), with Isla's family in the third row
  var aud = K.crowd(scene, C.Q.high ? 96 : 64, ["#c84a6a", "#3a6a9a", "#e8c040", "#5aa860", "#8a5ad8", "#f4f0e8", "#2a2a3a", "#c87a3a"]);
  aud.P.forEach(function (p, k) { var row = Math.floor(k / 16), col = k % 16, side = col < 8 ? -1 : 1, c = col % 8; p.x = side * (2.4 + c * 1.25); p.z = -3 + row * 2; p.ry = Math.PI; p.y = 0; p.s = 0.75; });
  var cheer = { v: 0 }, frozen = { v: false };
  W.ticks.push(function (t) { aud.P.forEach(function (p) { p.bob = frozen.v ? 0 : cheer.v * 0.25; }); aud.update(frozen.v ? 0 : t); });
  var fam = [["mom", { hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a", scale: 1.1 }, -1.4], ["dad", { hair: "messy", hairColor: "#4a3020", top: "#3a6a9a", glasses: "#2a2a2a", scale: 1.15 }, -0.4], ["rach", { hair: "curls", hairColor: "#3a2418", top: "#4a9a8a", scale: 1.1 }, 0.6], ["grandma", { hair: "bun", hairColor: "#d8d8dc", top: "#a83a5a", glasses: "#8a6a2a", scale: 1.05 }, 1.6]];
  var people = {};
  fam.forEach(function (f) { var p = TEAM.buildPerson(f[1]); p.position.set(f[2], 0, 1); p.rotation.y = Math.PI; scene.add(p); people[f[0]] = p; });
  var glitter = K.sign("GO ISLA!", { w: 1.2, tw: 256, th: 128, size: 70, bg: "#ff7ab8", color: "#ffffff" }); glitter.position.set(0.6, 2.4, 0.9); glitter.rotation.y = Math.PI; scene.add(glitter);
  // the other spellers on stage, and the judges
  var sophia = TEAM.buildPerson({ hair: "long", hairColor: "#3a2a1a", top: "#e8a040", scale: 1.05 }); sophia.position.set(-4, 1.2, -14.4); scene.add(sophia);
  var marcus = TEAM.buildPerson({ hair: "curls", hairColor: "#1a1210", skin: "#8a5a3a", top: "#3a8a5a", scale: 1.0 }); marcus.position.set(4, 1.2, -14.4); scene.add(marcus);
  var judge = TEAM.buildPerson({ hair: "bun", hairColor: "#b8b8c0", top: "#3a3a5a", glasses: "#8a6a2a", scale: 1.2 }); judge.position.set(-8, 0, -9.6); scene.add(judge);
  var msk = TEAM.buildPerson({ hair: "wavy", hairColor: "#2a1a14", top: "#4a8ab8", skin: "#e0b08a", scale: 1.2 }); msk.position.set(-11, 1.2, -12.4); scene.add(msk);
  var npcs = [people.mom, people.dad, people.rach, people.grandma, sophia, marcus, judge, msk];
  W.ticks.push(function (t, dt) { if (!frozen.v) npcs.forEach(function (p) { CAST.animate(p, dt); }); });
  // the cats in the rafters
  var raft = [["squirrelflight", -6], ["brambleclaw", -3], ["lionblaze", 0.5], ["dovewing", 3.5], ["ivypool", 6], ["jayfeather", 8.5]];
  // ---- the great wave, the web in the sky, and the loom coming down
  var wave = mesh(new T.PlaneGeometry(40, 9, 30, 4), new T.MeshBasicMaterial({ color: "#4ab0ff", transparent: true, opacity: 0.3, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), 0, 4.5, 30); wave.castShadow = false; scene.add(wave); wave.visible = false;
  var web = new T.Group(); web.position.set(0, 22, -6); scene.add(web); web.visible = false;
  var WC = ["#ffd36b", "#c8d8ff", "#9ad8ff", "#ff9ad0", "#a8ff9a"];
  for (i = 0; i < 18; i++) { var a = i / 18 * Math.PI * 2; web.add(C.thread([V(0, 0, 0), V(Math.cos(a) * 20, 0, Math.sin(a) * 14), V(Math.cos(a) * 45, -4, Math.sin(a) * 34)], WC[i % 5], { r: 0.08, op: 0.6 })); }
  for (var rg = 1; rg <= 4; rg++) { var pts = []; for (i = 0; i <= 36; i++) { var a2 = i / 36 * Math.PI * 2; pts.push(V(Math.cos(a2) * rg * 8, 0, Math.sin(a2) * rg * 6)); } web.add(C.thread(pts, WC[rg % 5], { r: 0.06, op: 0.45, closed: true })); }
  var loom = new T.Group(); loom.position.set(0, 16, -9); scene.add(loom); loom.visible = false;
  var LB = K.Batch({ r: 0.7 }); LB.add(new T.BoxGeometry(0.6, 7, 0.6), V(-5, 0, 0), null, 1, "#2a1e18"); LB.add(new T.BoxGeometry(0.6, 7, 0.6), V(5, 0, 0), null, 1, "#2a1e18"); LB.add(new T.BoxGeometry(11, 0.6, 0.6), V(0, 3.4, 0), null, 1, "#2a1e18"); LB.add(new T.BoxGeometry(11, 0.5, 0.7), V(0, -2.6, 0.2), null, 1, "#2a1e18"); loom.add(LB.build());
  for (i = 0; i < 20; i++) loom.add(C.thread([V(-4.6 + i * 0.48, 3.2, 0), V(-4.6 + i * 0.48, -2.4, 0.2)], WC[i % 5], { r: 0.03, op: 0.7 }));
  var tg = CAST.buildTangler(); tg.scale.setScalar(1.6); tg.position.set(0, -3.4, 1.6); tg.rotation.y = Math.PI; loom.add(tg); tg.userData.baseY = -3.4;
  W.ticks.push(function (t, dt) { if (loom.visible) CAST.animate(tg, dt); if (web.visible) web.rotation.y = t * 0.03; });
  var great = C.thread([V(0, 2.5, -11.8), V(0.3, 8, -10.5), V(0, 13.6, -8)], "#ffe68a", { r: 0.07, op: 0 }); scene.add(great);
  var falling = [];
  for (i = 0; i < 8; i++) { var gd = CAST.buildGuard({ scale: 0.95 }); gd.position.set(-10 + i * 2.8, 9, -4 + (i % 3) * 2); gd.visible = false; scene.add(gd); falling.push(gd); }
  W.ticks.push(function (t, dt) { falling.forEach(function (g) { if (g.visible) CAST.animate(g, dt); }); });
  var skyKnot = K.makeKnot(scene, V(0, 9.5, -8), { r: 2.2 }); skyKnot.g.visible = false;
  W.vivid.add(scene);
  W.vivOverride = 1;

  // ======================================================================== A. the great wave
  var lift = { v: 0 };
  var GRAB = ["kuromi", "miffy", "manya", "katie", "george", "hermione", "baku", "shoemi", "bilbo", "luna"];
  var stA = K.stage(W, {
    at: [0, -12.4], face: [0, 3, -8], cam: [2, 4.4, -1, 0, 4, -11],
    islaY: 1.2,
    begin: function () {
      frozen.v = true; wave.visible = true; web.visible = true; loom.visible = true; great.userData.setOp(0.95); AUDIO.sfx("wave"); setClock("2:07");
      return tw(2.6, function (k) { wave.position.z = C.lerp(30, -20, k); loom.position.y = C.lerp(24, 16, k); lift.v = k * 3.2; GAME.isla.position.y = 1.2 + lift.v; GAME.isla.userData.mode = "fly"; }).then(function () { wave.visible = false; falling.forEach(function (g) { g.visible = true; g.userData.mode = "walk"; }); return tw(1.4, function (k) { falling.forEach(function (g) { g.position.y = C.lerp(9, 0, k); }); }); });
    },
    target: function () { return GAME.isla.position.clone().add(V(0, 1, 0)); },
    hit: function (i) {
      var g = falling[(i - 1) % falling.length]; if (g.visible && i <= 8) { AUDIO.sfx("hit"); C.burst(scene, g.position.clone().add(V(0, 1.6, 0)), { color: "#c8c8d8", n: 30, speed: 5 }); g.visible = false; }
      var l0 = lift.v, l1 = Math.max(0.6, 3.2 - i * 0.28);
      if (i === 9) { AUDIO.sfx("ignite"); C.burst(scene, loom.position.clone().add(V(0, 2, 0)), { color: "#ff8a2a", n: 120, speed: 6 }); }
      return tw(0.6, function (k) { lift.v = C.lerp(l0, l1, k); GAME.isla.position.y = 1.2 + lift.v; });
    },
    miss: function () { AUDIO.sfx("twang"); var l0 = lift.v; return tw(0.6, function (k) { lift.v = l0 + k * 0.3; GAME.isla.position.y = 1.2 + lift.v; }); },
    win: function () { GAME.isla.userData.mode = "idle"; return wait(0.3); },
    reset: function () { lift.v = 0; frozen.v = false; wave.visible = false; web.visible = false; loom.visible = false; great.userData.setOp(0); falling.forEach(function (g) { g.visible = false; g.position.y = 9; }); setClock("2:00"); CAST.tanglerColor(tg, 0); },
    done: function () { frozen.v = true; web.visible = true; loom.visible = true; CAST.tanglerColor(tg, 1); great.userData.setOp(0.6); },
  });

  // ======================================================================== B. the last knot
  var stB = K.stage(W, {
    at: [0, -12.4], face: [0, 9, -8], cam: [3.2, 3.2, -3.4, 0, 8.4, -8.4], islaY: 1.2,
    begin: function () { skyKnot.g.visible = true; CAST.tanglerColor(tg, 1); tg.userData.mode = "idle"; return wait(0.3); },
    choose: K.knotChoose(skyKnot, 3),
    target: function () { var L = skyKnot.next(); return L ? K.worldPos(L.g) : V(0, 9.5, -8); },
    hit: function (i) {
      var L = skyKnot.next(); var p = L ? skyKnot.untie(L) : wait(0.4);
      web.children.forEach(function (th, k) { if (k % 10 === i - 1) th.visible = false; });
      return p.then(function () { if (i === 10) { AUDIO.sfx("fanfare"); web.visible = false; great.userData.setOp(0); C.burst(scene, V(0, 12, -8), { color: "#ffe68a", n: 300, speed: 14, life: 2.2 }); } });
    },
    reset: function () { skyKnot.reset(); skyKnot.g.visible = false; web.children.forEach(function (th) { th.visible = true; }); },
    done: function () { skyKnot.finish(); skyKnot.g.visible = false; web.visible = false; loom.visible = false; frozen.v = false; },
  });

  // ======================================================================== C. the Spelling Bee
  var ROUND = ["Round one: correct!", "Round two: correct!", "Round three: correct!", "A Three Bee word: correct!", "Halfway! Aunt Rach waves her glitter sign", "Grandma stops knitting to listen", "Sophia gives Isla a friendly nod", "Marcus gives her a thumbs-up", "Mom and Dad are holding hands", "Every word, spelled. Calm and completely herself."];
  var conf = [];
  var stC = K.stage(W, {
    at: [0, -12.2], face: [0, 1.6, 4], cam: [-3.2, 4.2, -15.8, 0.6, 1.4, -2], islaY: 1.2,
    begin: function () { frozen.v = false; setClock("2:30"); return wait(0.3); },
    target: function () { return V(0, 3, -12.2); },
    assister: function () { return "isla"; },
    hit: function (i) {
      AUDIO.sfx(i === 10 ? "fanfare" : "bell"); K.flashLabel(scene, ROUND[i - 1], V(0.6, 3.4, -4), "#ffe68a", 6);
      if (i === 10) { for (var q = 0; q < 6; q++) C.burst(scene, V(C.rand(-8, 8), 6, C.rand(-6, 6)), { color: ["#ff5a5a", "#5ab8ff", "#ffd84a", "#5aff7a", "#ff7ab8"][q % 5], n: 90, speed: 8, grav: 3, life: 2.4 }); people.mom.userData.mode = people.dad.userData.mode = "cheer"; }
      return tw(0.9, function (k) { cheer.v = Math.sin(k * Math.PI) * (i === 10 ? 1.6 : 0.8); });
    },
    reset: function () { cheer.v = 0; },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: 0, z: 11, face: Math.PI };
  W.letterSpots = [[-12, 10], [12, 6], [-12, -6], [12.6, -9], [0, 6.5]];
  W.hatSpot = [-12.6, 2];   // Luna's bumblebee hat, left on a back-row chair
  W.setStage = function (s) { frozen.v = s === 1; setClock(s === 0 ? "1:00" : s === 1 ? "2:07" : "2:30"); };
  W.objs = { tg: tg, loom: loom, web: web, wave: wave, great: great, people: people, frozen: frozen, setClock: setClock, raft: raft, sophia: sophia, marcus: marcus, aud: aud, cheer: cheer };
  return W;
});

// ============================================================================ the finale's cutscenes
(function () {
  var C = CORE, V = KIT.V;
  function G() { return KIT.get("gym"); }
  function cats(scene) { G().objs.raft.forEach(function (c) { var f = GAME.M[c[0]]; scene.add(f); f.visible = true; f.position.set(c[1], 7.4, -6); f.rotation.y = Math.PI; f.userData.mode = "idle"; }); }
  CINE.def("nextto", function (h) {
    var M = h.M, E = h.env("gym");
    return [
      { env: E, dur: 8.5, start: function () { var O = G().objs; O.frozen.v = true; O.loom.visible = true; O.web.visible = true; CAST.tanglerColor(O.tg, 0); h.actors(G().scene, 0, 1.2, -12.4, Math.PI, "fly", []); GAME.isla.rotation.y = Math.PI; },
        update: function (k) { var I = GAME.isla; I.position.y = 1.2 + k * 10; I.position.z = -12.4 + k * 1.6; }, cam: h.cm([5, 3, -3], [4, 6, -4], [0, 5, -10], [0, 11, -9]) },
      { env: E, dur: 8.5, start: function () { var I = GAME.isla; I.position.set(0, 11.6, -7.6); I.rotation.y = Math.PI; I.userData.mode = "idle"; G().objs.tg.userData.mode = "sad"; }, cam: h.cm([3, 12.6, -2.6], [2.4, 12.4, -3.4], [0, 12.4, -8]) },
      { env: E, dur: 8.5, cam: h.cm([-2.4, 12.2, -5], [-2, 12.1, -5.4], [0, 12.4, -8]) },
      { env: E, dur: 8.5, start: function () { GAME.isla.userData.mode = "cast"; }, update: function (k) { var tg = G().objs.tg; tg.userData.parts.arms[1].sh.rotation.x = -0.9 - k * 0.8; }, cam: h.cm([1.6, 12, -4.6], [1.2, 12, -5], [0, 12.2, -7.8]) },
      { env: E, dur: 9, start: function () { GAME.isla.userData.mode = "idle"; AUDIO.sfx("star"); }, update: function (k) { CAST.tanglerColor(G().objs.tg, k); }, cam: h.cm([0, 11, -1], [0, 12, -2], [0, 13, -8.6]) },
    ];
  }, ["web", "goodbye", "goodbye", "goodbye", "tangled"]);

  CINE.def("goinghome", function (h) {
    var M = h.M, E = h.env("gym");
    function wave(k) { var O = G().objs; O.wave.visible = k > 0 && k < 1; O.wave.position.z = C.lerp(8, -30, k); }
    return [
      { env: E, dur: 8, start: function () { var O = G().objs; O.frozen.v = true; O.web.visible = false; O.loom.visible = false; h.actors(G().scene, 0, 0, 2, Math.PI, "idle", []); h.put("manya", G().scene, -0.8, 0, 0.6, 0.3, "idle"); h.put("katie", G().scene, 0.8, 0, 0.6, -0.3, "idle"); O.wave.visible = true; O.wave.position.z = 9; },
        cam: h.cm([0, 1.8, 6], [0, 1.6, 5.2], [0, 1.2, 0.6]) },
      { env: E, dur: 8.5, start: function () { M.manya.position.set(-0.5, 0, 1.2); M.manya.rotation.y = 0.6; }, cam: h.cm([-1.6, 1.5, 3], [-1.4, 1.5, 2.8], [-0.3, 1.3, 1.5]) },
      { env: E, dur: 8.5, start: function () { M.manya.position.set(-0.6, 0, -2); M.katie.position.set(0.6, 0, -2); M.manya.rotation.y = M.katie.rotation.y = Math.PI; },
        update: function (k) { wave(k * 0.4); var s = 0.95 + k * 0.3; M.manya.scale.setScalar(s); M.katie.scale.setScalar(s); }, cam: h.cm([0, 2, 6], [0, 2.2, 5], [0, 1.4, -2]) },
      { env: E, dur: 8.5, start: function () { h.hide(["manya", "katie"]); h.put("marie", G().scene, -0.8, 0, -4, 0, "wave"); h.put("katherine", G().scene, 0.8, 0, -4, 0, "wave"); },
        update: function (k) { wave(0.4 + k * 0.6); [M.marie, M.katherine].forEach(function (f) { f.traverse(function (x) { if (x.isMesh) { x.material.transparent = true; x.material.opacity = 1 - Math.max(0, k - 0.6) * 2.5; } }); }); },
        end: function () { [M.marie, M.katherine].forEach(function (f) { f.traverse(function (x) { if (x.isMesh) { x.material.opacity = 1; x.material.transparent = false; } }); }); h.hide(["marie", "katherine"]); }, cam: h.cm([0, 1.8, 3], [0, 1.8, 2.4], [0, 1.6, -4]) },
      { env: E, dur: 8.5, start: function () { G().objs.wave.visible = false; h.actors(G().scene, 0, 0, 3, Math.PI, "idle", ["zero"]); var tg = G().objs.tg; G().scene.add(tg); tg.position.set(2, 0, -1); tg.rotation.y = -0.4; tg.userData.baseY = 0; CAST.tanglerColor(tg, 1); M.zero.position.set(-1.6, 1.3, -0.4); h.put("shoemi", G().scene, -0.4, 0, -0.2, 0.2, "happy"); },
        end: function () { var O = G().objs; O.loom.add(O.tg); O.tg.position.set(0, -3.4, 1.6); O.tg.rotation.y = Math.PI; O.tg.userData.baseY = -3.4; }, cam: h.cm([0, 2.6, 7], [0, 2.4, 6], [0.4, 2, -1]) },
      { env: E, dur: 8.5, start: function () { h.actors(G().scene, 0, 0, 3, Math.PI, "idle", ["jayfeather", "bilbo", "lionblaze"]); M.jayfeather.position.set(-0.6, 0, 2); M.bilbo.position.set(1, 0, 1.6); M.bilbo.rotation.y = -0.5; }, cam: h.cm([-1.4, 1.2, 5], [-1.2, 1.1, 4.4], [0, 0.8, 2]) },
      { env: E, dur: 9, start: function () { h.actors(G().scene, 1.6, 0, 3.4, Math.PI, "idle", []); h.put("kuromi", G().scene, -0.3, 0, 2.2, 1.6, "sulk"); h.put("miffy", G().scene, 0.5, 0, 2.2, -1.6, "idle"); },
        update: function (k) { if (k > 0.55) { M.kuromi.position.x = C.lerp(-0.3, 0.15, Math.min(1, (k - 0.55) * 6)); M.kuromi.userData.mode = "happy"; } }, cam: h.cm([0.1, 1.1, 4], [0.1, 1.0, 3.6], [0.1, 0.8, 2.2]) },
      { env: E, dur: 9, start: function () { h.actors(G().scene, 0, 0, 3.4, Math.PI, "idle", []); h.put("kuromi", G().scene, -0.4, 0, 2.2, 0, "cheer"); h.put("baku", G().scene, 0.6, 0, 2.2, 0, "idle"); var door = C.glowSprite("#ff7ab8", 3, 0.8); door.position.set(0, 1.4, 0.8); G().scene.add(door); this._d = door; },
        update: function (k) { if (k > 0.7) { var s = 1 - (k - 0.7) * 3; M.kuromi.scale.setScalar(Math.max(0.01, s)); M.baku.scale.setScalar(Math.max(0.01, s)); } }, end: function () { G().scene.remove(this._d); M.kuromi.scale.setScalar(1); M.baku.scale.setScalar(1); }, cam: h.cm([0, 1.6, 5.8], [0, 1.5, 5.2], [0, 1, 1.8]) },
      { env: E, dur: 9, start: function () { h.actors(G().scene, 0, 0, 3, Math.PI, "kneel", []); h.put("george", G().scene, -0.3, 0, 1.8, 0.2, "idle"); h.put("shoemi", G().scene, 0.4, 0, 1.8, -0.2, "happy"); },
        update: function (k) { if (k > 0.6) { var s = Math.max(0.01, 1 - (k - 0.6) * 2.5); M.george.scale.setScalar(1.15 * s); M.shoemi.scale.setScalar(1.25 * s); if (!this._b) { this._b = 1; C.burst(G().scene, V(0, 0.8, 1.8), { color: "#e8f0ff", n: 120, speed: 4 }); AUDIO.sfx("star"); } } },
        end: function () { M.george.scale.setScalar(1.15); M.shoemi.scale.setScalar(1.25); }, cam: h.cm([0.3, 1.0, 4], [0.3, 1.0, 3.6], [0, 0.6, 1.8]) },
    ];
  }, ["goodbye", "goodbye", "goodbye", "goodbye", "goodbye", "goodbye", "goodbye", "goodbye", "goodbye"]);

  CINE.def("final", function (h) {
    var M = h.M, E = h.env("gym");
    return [
      { env: E, dur: 8.5, start: function () { var O = G().objs; O.frozen.v = false; h.actors(G().scene, -1.4, 0, 9.4, 0, "idle", []); var note = KIT.sign("4,101. Still counting.\nGood luck, Isla.\nLove, Katie.", { w: 0.9, tw: 512, th: 400, size: 46, bg: "#fffaf0", color: "#1a3a8a" }); note.position.set(-1.4, 1.3, 9.9); note.rotation.x = -0.4; note.rotation.y = Math.PI; G().scene.add(note); this._n = note; },
        end: function () { G().scene.remove(this._n); }, cam: h.cm([-1.4, 2.0, 8.2], [-1.4, 1.8, 8.6], [-1.4, 1.2, 9.9]) },
      { env: E, dur: 8.5, start: function () { cats(G().scene); h.put("zero", G().scene, 10, 1.6, 12.6, Math.PI, "idle"); }, update: function (k) { if (k > 0.6) G().objs.raft.forEach(function (c) { if (GAME.M[c[0]].parent) GAME.M[c[0]].visible = k < 0.8; }); }, cam: h.cm([-4, 4, 4], [-3, 4.6, 3], [0, 7.4, -6], [6, 4, 10]) },
      { env: E, dur: 9, start: function () { h.hide(["squirrelflight", "brambleclaw", "lionblaze", "dovewing", "ivypool", "jayfeather", "zero"]); h.actors(G().scene, 4, 0, 10, Math.PI, "idle", []); GAME.isla.userData.lookX = 0.4; var nb = new THREE.Group(); nb.add(CORE.mesh(new THREE.BoxGeometry(0.6, 0.04, 0.45), CORE.std("#f8f4ea"))); var gl = CORE.glowSprite("#e8f0ff", 1.2, 0.8); gl.position.y = 0.1; nb.add(gl); GAME.isla.userData.parts.lArm.grip.add(nb); this._nb = nb; },
        end: function () { GAME.isla.userData.parts.lArm.grip.remove(this._nb); GAME.isla.userData.lookX = 0; }, cam: h.cm([4.6, 2.0, 8.6], [4.5, 1.9, 8.9], [4, 1.1, 10]) },
      { env: E, dur: 9.5, start: function () { h.actors(G().scene, 0, 1.2, -12.2, 0, "idle", []); var O = G().objs; O.people.mom.userData.mode = "cheer"; },
        end: function () { G().objs.people.mom.userData.mode = "idle"; }, cam: h.cm([0, 2.6, -7], [0, 2.4, -8.4], [0, 2.2, -12.2]) },
    ];
  }, ["goodbye", "goodbye", "soup", "bee"]);
})();
