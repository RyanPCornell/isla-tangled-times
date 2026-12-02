// ============================================================================
//  LEVEL 3 — HOGWARTS AT THANKSGIVING (Parts 3 and 4)
//  The Great Hall dressed for Hermione's Muggle Thanksgiving: orange and gold
//  tablecloths, eleven turkeys (Dobby got carried away), a brazier roasting
//  sweet potatoes, and an enchanted ceiling of falling leaves. Off to the side:
//  Professor McGonagall's study, the little tower room, and, far away inside
//  the tapestry, a woven Legoland.
//    A. The Sorting Hat Has Opinions (HOUSE KUROMI!)
//    B. The Woven Day: unravel Isla's happiest day, so tomorrow can come.
//    C. The Great Kuromi Catch: read the clues, guess where she lands.
// ============================================================================
KIT.register("hall", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("hall"), r = C.rng(333);
  var B0 = W.B0 = K.base({
    fog: "#2a1a2a", fogNear: 50, fogFar: 160,
    sky: { top: "#1a1440", mid: "#c85a2a", bot: "#ffb060", stars: 0.6, sunDir: V(0.2, 0.08, -1), sun: "#ffb070", sunSize: 2 },
    env: ["#5a3a5a", "#c88a5a", "#2a1a1a"],
    light: { sky: "#ffd8b0", ground: "#4a2a2a", hemi: 0.55, sun: "#ffc890", sunI: 0.8, sunPos: V(10, 30, 20), shadowR: 40 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.6, vig: 0.36, warm: 0.05 };
  W.heightAt = function () { return 0; };
  W.walkable = function (x, z) { return (x > -13.5 && x < 13.5 && z > -24 && z < 9) || (x > 16.5 && x < 27.5 && z > -9.5 && z < 9) || (x > 13 && x < 17 && z > -3 && z < 3) || (Math.abs(x - 60) < 12 && z > -20 && z < 6); };
  var ground = W.ground = mesh(new T.PlaneGeometry(260, 260), std("#2a221e", { r: 1 }), 0, -0.12, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  var B = K.Batch({ r: 0.85 });
  // ---- the Great Hall
  K.room(B, W, { x: 0, z: -8, w: 28, d: 32, h: 7, floor: "#6a625a", floor2: "#5e564e", wall: "#8a8278", trim: "#5a4a3a", tile: 1.6, doorR: [0, 4.6] });
  for (var i = 0; i < 8; i++) { B.add(new T.BoxGeometry(1.2, 7, 1.2), V(-13.8, 3.5, -22 + i * 4), null, 1, "#9a9288"); if (Math.abs(-22 + i * 4) > 3) B.add(new T.BoxGeometry(1.2, 7, 1.2), V(13.8, 3.5, -22 + i * 4), null, 1, "#9a9288"); }
  for (i = 0; i < 6; i++) { var wg = C.glowSprite("#ffc070", 2.6, 0.7); wg.position.set(-12 + i * 4.8, 5.2, -23.7); scene.add(wg); }
  var CLOTH = ["#e07a2a", "#e0b040", "#e07a2a", "#e0b040"], TX = [-9, -3, 3, 9];
  TX.forEach(function (x, k) {
    B.add(new T.BoxGeometry(2.2, 0.12, 20), V(x, 0.85, -7), null, 1, CLOTH[k]);
    B.add(new T.BoxGeometry(2.0, 0.8, 19.6), V(x, 0.4, -7), null, 1, "#5a3a22");
    [-1, 1].forEach(function (s) { B.add(new T.BoxGeometry(0.6, 0.45, 19.6), V(x + s * 1.6, 0.22, -7), null, 1, "#4a3020"); });
    K.box(W, x, -7, 3.6, 20);
    for (var j = 0; j < 5; j++) {   // turkeys, pies, potatoes, rolls
      var zz = -15 + j * 4;
      B.add(new T.SphereGeometry(0.4, 12, 10), V(x, 1.15, zz), null, [1.2, 0.8, 1], "#c8803a");
      B.add(new T.CylinderGeometry(0.35, 0.3, 0.15, 14), V(x + 0.6, 0.98, zz + 1.6), null, 1, "#e8902a");
      B.add(new T.SphereGeometry(0.2, 10, 8), V(x - 0.6, 1.0, zz + 1.2), null, 1, "#f0e0c0");
    }
  });
  // the teachers' table, across the top
  B.add(new T.BoxGeometry(18, 0.12, 2), V(0, 1.05, -20.5), null, 1, "#e0b040"); B.add(new T.BoxGeometry(17.6, 1, 1.8), V(0, 0.5, -20.5), null, 1, "#5a3a22");
  B.add(new T.BoxGeometry(20, 0.4, 4), V(0, 0.2, -20.6), null, 1, "#4a4038"); K.box(W, 0, -20.5, 18, 2.4);
  // the brazier in the middle, roasting sweet potatoes
  B.add(new T.CylinderGeometry(0.9, 0.5, 1, 14), V(-12, 0.5, 7.4), null, 1, "#3a3a3e"); K.round(W, -12, 7.4, 1.0);
  // banners
  [["#a8202a", "#e8b030"], ["#1a5a2a", "#c0c0c8"], ["#1a3a8a", "#c08a3a"], ["#e8c030", "#1a1a1a"]].forEach(function (b, k) { B.add(new T.BoxGeometry(2.2, 4, 0.08), V(-9 + k * 6, 4.4, -23.75), null, 1, b[0]); B.add(new T.BoxGeometry(1.2, 1.2, 0.1), V(-9 + k * 6, 4.8, -23.7), null, 1, b[1]); });
  // ---- McGonagall's study, through the side door
  K.room(B, W, { x: 22, z: 0, w: 11, d: 18, floor: "#7a3a2a", floor2: "#6e3426", wall: "#9a8a7a", trim: "#4a3a2a", doorL: [0, 4.6] });
  // the corridor between the Great Hall and the study
  B.add(new T.BoxGeometry(2.6, 0.1, 4.6), V(15.25, -0.05, 0), null, 1, "#6a625a");
  B.add(new T.BoxGeometry(3, 2.6, 0.8), V(22, 1.3, -8.6), null, 1, "#7a7068"); B.add(new T.BoxGeometry(1.8, 1.4, 0.6), V(22, 0.7, -8.3), null, 1, "#1a1210");
  K.rug(B, 22, -3.5, 5, 3.6, "#2a5a3a", "#c8a050");
  K.table(B, W, 25.5, -6, 2.4, 1.2, 0.85, "#5a3a22");
  for (i = 0; i < 3; i++) K.shelf(B, W, 17.6 + i * 2.6, -8.7, 2.4, 2.8, 0, r);
  // the little tower room (two little beds), for Manya and Katie
  [[19.5, 5.5], [24.5, 5.5]].forEach(function (p) { B.add(new T.BoxGeometry(1.6, 0.5, 2.6), V(p[0], 0.3, p[1]), null, 1, "#e8e0d0"); B.add(new T.BoxGeometry(1.6, 0.3, 2.6), V(p[0], 0.6, p[1]), null, 1, "#a8202a"); B.add(new T.BoxGeometry(1.2, 0.2, 0.5), V(p[0], 0.85, p[1] - 1)); K.box(W, p[0], p[1], 1.6, 2.6); });
  B.add(new T.BoxGeometry(0.6, 0.6, 0.6), V(22, 0.3, 4.5), null, 1, "#5a3a22");
  scene.add(B.build());
  // floating candles (instanced) under the enchanted ceiling, and leaves falling from it
  var n = C.Q.high ? 110 : 60, cand = new T.InstancedMesh(new T.CylinderGeometry(0.07, 0.07, 0.5, 8), std("#f6f0e0", { e: "#ffe8b0", ei: 0.3 }), n); scene.add(cand);
  var cp = []; for (i = 0; i < n; i++) cp.push({ x: (r() - 0.5) * 26, y: 5 + r() * 3, z: -23 + r() * 30, ph: r() * 6 });
  var fg = new T.BufferGeometry(), fp = new Float32Array(n * 3); fg.setAttribute("position", new T.BufferAttribute(fp, 3));
  var flames = new T.Points(fg, new T.PointsMaterial({ map: C.glowTex, color: "#ffc060", size: 0.7, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); flames.frustumCulled = false; scene.add(flames);
  var dm = new T.Object3D();
  W.ticks.push(function (t) { for (var j = 0; j < n; j++) { var c = cp[j], y = c.y + Math.sin(t * 0.8 + c.ph) * 0.2; dm.position.set(c.x, y, c.z); dm.updateMatrix(); cand.setMatrixAt(j, dm.matrix); fp[j * 3] = c.x; fp[j * 3 + 1] = y + 0.35; fp[j * 3 + 2] = c.z; } cand.instanceMatrix.needsUpdate = true; fg.attributes.position.needsUpdate = true; });
  var leaves = C.field({ n: 120, r: 13, y0: 0.5, y1: 9, size: 0.35, color: "#ff9a3a", vy: -0.6, wander: 0.6, normal: true }); leaves.position.set(0, 0, -8); scene.add(leaves); K.tickable(W, leaves);
  var fire = C.field({ n: 30, r: 0.6, y0: 1, y1: 2.6, size: 0.6, color: "#ffa030", vy: 1, wander: 0.2 }); fire.position.set(-12, 0, 7.4); scene.add(fire); K.tickable(W, fire);
  var fireL = new T.PointLight("#ff9a40", 2, 12, 2); fireL.position.set(-12, 2, 7.4); scene.add(fireL);
  var studyL = new T.PointLight("#ffb070", 1.6, 14, 2); studyL.position.set(22, 2, -7); scene.add(studyL);
  var hallL = new T.PointLight("#ffd0a0", 1.4, 30, 2); hallL.position.set(0, 6, -10); scene.add(hallL);
  W.ticks.push(function (t) { fireL.intensity = 1.8 + Math.sin(t * 13) * 0.3; });
  // the doorway to the study: a sign and a warm glow, so it's easy to find
  var dsign = K.sign("To the Study ▸", { w: 2.6, tw: 512, th: 128, size: 72, bg: "#5a2a1a", color: "#ffd36b" }); dsign.position.set(13.75, 3.3, 0); dsign.rotation.y = -Math.PI / 2; scene.add(dsign);
  var dglow = C.glowSprite("#ffb060", 4, 0.55); dglow.position.set(14.6, 1.6, 0); scene.add(dglow);
  var dl = new T.PointLight("#ffb070", 1.4, 9, 2); dl.position.set(15.2, 2.2, 0); scene.add(dl);
  W.ticks.push(function (t) { dglow.material.opacity = 0.45 + Math.sin(t * 2) * 0.12; });
  // Professor McGonagall
  var mcg = TEAM.buildPerson({ hair: "bun", hairColor: "#4a4a4a", top: "#1a3a2a", glasses: "#3a3a3a", eyes: "#3a5a3a", robe: true, scale: 1.25 });
  var mhat = mesh(new T.ConeGeometry(0.34, 0.8, 16), std("#1a2a1a"), 0, 0.55, -0.02); mcg.userData.parts.head.add(mhat); mcg.userData.parts.head.add(mesh(new T.CylinderGeometry(0.55, 0.55, 0.03, 20), std("#1a2a1a"), 0, 0.2, 0));
  mcg.position.set(5, 0, -18.5); mcg.rotation.y = 0; scene.add(mcg);
  W.ticks.push(function (t, dt) { CAST.animate(mcg, dt); });

  // ======================================================================== A. the Sorting Hat
  var stool = new T.Group(); stool.position.set(0, 0, -16.5); scene.add(stool); K.round(W, 0, -16.5, 0.8);
  stool.add(mesh(new T.CylinderGeometry(0.35, 0.4, 0.8, 12), std("#5a3a22"), 0, 0.4, 0));
  var hat = new T.Group(); hat.position.y = 0.82; stool.add(hat);
  var hatM = std("#6a4a2a", { r: 0.95 });
  hat.add(mesh(new T.CylinderGeometry(0.6, 0.6, 0.05, 20), hatM));
  var cone = mesh(new T.ConeGeometry(0.36, 1.0, 16), hatM, 0, 0.5, 0); hat.add(cone);
  var tip = mesh(new T.ConeGeometry(0.16, 0.4, 10), hatM, 0.18, 1.05, 0); tip.rotation.z = -0.9; hat.add(tip);
  var brim = mesh(new T.TorusGeometry(0.1, 0.02, 6, 12, Math.PI), std("#2a1a10"), 0, 0.3, 0.3); hat.add(brim);   // the hat's mouth
  var banners = [], BAN = [["#a8202a", "Gryffindor"], ["#1a5a2a", "Slytherin"], ["#1a3a8a", "Ravenclaw"], ["#e8c030", "Hufflepuff"]];
  BAN.forEach(function (b, k) { var g = C.glowSprite(b[0], 5, 0); g.position.set(-9 + k * 6, 4.4, -23.3); scene.add(g); banners.push(g); });
  var hk = new T.Group(); hk.position.set(0, 7, -23.6); scene.add(hk); hk.visible = false;
  hk.add(mesh(new T.BoxGeometry(3.4, 5, 0.1), std("#1c1a22")));
  var hks = CAST.decal(128, 128, 2.2, function (g, w, h) { g.fillStyle = "#ff4fa3"; g.beginPath(); g.arc(w / 2, h * 0.42, w * 0.34, 0, 7); g.fill(); g.fillRect(w * 0.3, h * 0.58, w * 0.4, h * 0.2); g.fillStyle = "#1c1a22"; g.beginPath(); g.ellipse(w * 0.37, h * 0.43, 10, 13, 0, 0, 7); g.ellipse(w * 0.63, h * 0.43, 10, 13, 0, 0, 7); g.fill(); }); hks.position.set(0, 0.6, 0.07); hk.add(hks);
  var hkt = K.sign("HOUSE KUROMI", { w: 3.2, tw: 512, th: 128, size: 60, bg: "#1c1a22", color: "#ff7ab8" }); hkt.position.set(0, -1.6, 0.07); hk.add(hkt);
  var HATSAYS = ["Slytherin, perhaps?", "No... you'd drive them all mad within a week.", "Gryffindor? Brave, certainly.", "But you'd set fire to the common room.", "Ravenclaw?", "Too many rules.", "Hufflepuff?", "The poor Hufflepuffs. You'd eat all their snacks.", "Hmm. Very difficult...", "HOUSE KUROMI!"];
  var stA = K.stage(W, {
    at: [0, -11.5], face: [0, 1.2, -16.5], cam: [3.2, 3.4, -7.2, 0, 1.6, -17.5],
    begin: function () { var Ku = GAME.M.kuromi; Ku.position.set(0, 0.82, -16.5); Ku.rotation.y = 0; var hm = hat; hm.position.set(0, 1.55, 0); hm.scale.setScalar(1.2); return wait(0.3); },
    target: function () { return stool.position.clone().add(V(0, 2.2, 0)); },
    hit: function (i) {
      AUDIO.sfx(i === 10 ? "fanfare" : "hum", i);
      K.flashLabel(scene, HATSAYS[i - 1], stool.position.clone().add(V(0, 3.6, 0)), "#fff4c8", 7);
      var b = i <= 8 ? banners[[1, 1, 0, 0, 2, 2, 3, 3][i - 1]] : null;
      return tw(0.8, function (k) { hat.rotation.z = Math.sin(k * Math.PI * 3) * 0.15; if (b) b.material.opacity = Math.sin(k * Math.PI) * 0.9; }).then(function () {
        if (i === 10) { hk.visible = true; hk.position.y = 12; GAME.M.kuromi.userData.mode = "cheer"; return tw(1.4, function (k) { hk.position.y = C.lerp(12, 4.6, k); }, C.easeOut); }
      });
    },
    reset: function () { hk.visible = false; hat.position.set(0, 0.82, 0); hat.scale.setScalar(1); },
    done: function () { hk.visible = true; hk.position.y = 4.6; hat.position.set(0, 0.82, 0); hat.scale.setScalar(1); },
  });
  // the hat sits on Kuromi's head during the challenge (it comes all the way down to her feet)
  W.ticks.push(function () { if (W.hatOnKuromi) { var Ku = GAME.M.kuromi; var p = Ku.position; hat.position.set(p.x - stool.position.x, p.y + 0.55, p.z - stool.position.z); } });

  // ======================================================================== B. the woven day (Legoland, stitched in thread)
  var stitch = C.canvasTex(64, 64, function (g, w) { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, w); g.strokeStyle = "rgba(0,0,0,0.28)"; g.lineWidth = 4; for (var y = 0; y < w; y += 16) for (var x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x + 2, y + 2); g.lineTo(x + 8, y + 14); g.lineTo(x + 14, y + 2); g.stroke(); } });
  stitch.wrapS = stitch.wrapT = T.RepeatWrapping;
  function yarn(col, rep) { var t = stitch.clone(); t.needsUpdate = true; t.repeat.set(rep || 2, rep || 2); return new T.MeshStandardMaterial({ color: col, map: t, roughness: 1 }); }
  var LX = 60, LZ = -8, lego = new T.Group(); lego.position.set(LX, 0, LZ); scene.add(lego);
  var lg = mesh(new T.PlaneGeometry(26, 30), yarn("#5ab84a", 14), 0, 0.02, 2); lg.rotation.x = -Math.PI / 2; lego.add(lg);
  var backdrop = mesh(new T.CylinderGeometry(14, 14, 18, 40, 1, true, -Math.PI * 0.85, Math.PI * 1.7), yarn("#4aa8e8", 10), 0, 8, 0); backdrop.material.side = T.BackSide; lego.add(backdrop);
  var pieces = [];
  function piece(o) { lego.add(o); pieces.push(o); o.userData.home = o.position.clone(); return o; }
  // the castle, built of woven bricks
  var castle = new T.Group(); castle.position.set(-5, 0, -6);
  [[0, 0, "#e8c040"], [2.6, 0, "#e04a3a"], [-2.6, 0, "#3a7ae0"]].forEach(function (t) { castle.add(mesh(new T.BoxGeometry(1.6, 4.5, 1.6), yarn(t[2], 2), t[0], 2.25, t[1])); castle.add(mesh(new T.ConeGeometry(1.2, 1.6, 4), yarn("#e04a3a"), t[0], 5.3, t[1])); });
  castle.add(mesh(new T.BoxGeometry(6, 2.8, 1.2), yarn("#f0e0a0", 4), 0, 1.4, 0.4));
  piece(castle);
  var dragon = new T.Group(); dragon.position.set(5, 0, -5);
  for (var dk = 0; dk < 9; dk++) dragon.add(mesh(new T.SphereGeometry(0.55 - dk * 0.03, 10, 8), yarn("#3ac85a"), Math.sin(dk * 0.8) * 2, 2.2 + Math.cos(dk * 0.8) * 1.2, -dk * 0.4));
  dragon.add(mesh(new T.ConeGeometry(0.4, 0.9, 6), yarn("#e8c040"), 0, 3.5, 0.6)); piece(dragon);
  var track = new T.Group(); track.position.set(6, 0, 1);
  for (dk = 0; dk < 14; dk++) { var ta = dk / 14 * Math.PI * 2; track.add(mesh(new T.BoxGeometry(0.4, 0.2, 1.2), yarn("#e04a3a"), Math.cos(ta) * 2.4, 2.6 + Math.sin(ta) * 2.4, 0)); }
  piece(track);
  var flume = mesh(new T.BoxGeometry(2.4, 0.5, 14), yarn("#4ac8ff", 6), -1, 0.25, 4); flume.rotation.x = 0.04; piece(flume);
  var hill = mesh(new T.BoxGeometry(2.6, 3, 4), yarn("#8a6a4a", 3), -1, 1.5, -3.5); piece(hill);
  var boat = new T.Group(); boat.position.set(-1, 0.4, 8.5); piece(boat);
  boat.add(mesh(new T.BoxGeometry(2, 0.6, 3.4), yarn("#a8784a", 3)));
  var fam = [["#c84a6a", "wavy", "#5a3a22", 1.0, -0.55, -0.8], ["#3a6a9a", "messy", "#4a3020", 1.05, 0.55, -0.8], ["#7a5a9a", "bun", "#d8d8d8", 0.95, -0.55, 0.6], ["#3a9a8a", "long", "#8a5a3a", 1.0, 0.55, 0.6]];
  fam.forEach(function (f) { var p = TEAM.buildPerson({ top: f[0], hair: f[1], hairColor: f[2], scale: 0.62 * f[3] }); p.position.set(f[4], 0.1, f[5]); p.userData.parts.openMouth.visible = true; p.userData.parts.mouth.visible = false; p.userData.parts.head.rotation.x = -0.35; p.traverse(function (x) { if (x.isMesh && x.material.color) { x.material = yarn("#" + x.material.color.getHexString(), 1); } }); boat.add(p); });
  var sun = mesh(new T.CircleGeometry(1.6, 24), yarn("#ffd84a", 2), 6, 13, -12); lego.add(sun); piece(sun);
  for (dk = 0; dk < 3; dk++) { var cl = mesh(new T.SphereGeometry(1.4, 12, 8), yarn("#ffffff", 2), -8 + dk * 6, 11 + (dk % 2), -11); cl.scale.set(1.6, 0.7, 0.4); piece(cl); }
  var wovenLight = new T.PointLight("#fff0d0", 1.6, 40, 2); wovenLight.position.set(LX, 10, LZ + 6); scene.add(wovenLight);
  var unravel = [];
  var stB = K.stage(W, {
    at: [LX + 3, LZ + 10], face: [LX - 1, 1.5, LZ + 6], cam: [LX + 6, 4.6, LZ + 17, LX - 1, 2.6, LZ + 2],
    target: function (i) { return pieces[Math.min(pieces.length - 1, i)].getWorldPosition(V()).add(V(0, 1.5, 0)); },
    hit: function (i) {
      var p = pieces[Math.min(pieces.length - 1, i - 1)];
      AUDIO.sfx("untie"); unravel.push(p);
      var wp = p.getWorldPosition(V());
      for (var q = 0; q < 6; q++) { var th = C.thread([wp.clone(), wp.clone().add(V(C.rand(-2, 2), 4 + q, C.rand(-2, 2))), wp.clone().add(V(C.rand(-6, 6), 16, C.rand(-4, 4)))], ["#ffd36b", "#9ad8ff", "#ff9ad0"][q % 3], { r: 0.03, op: 0.8 }); scene.add(th); (function (th) { tw(1.6, function (k) { th.userData.setOp(0.8 * (1 - k)); th.position.y = k * 3; }).then(function () { scene.remove(th); }); })(th); }
      var s0 = p.scale.x;
      return tw(1.0, function (k) { p.scale.setScalar(s0 * (1 - k * 0.98)); p.rotation.y += 0.08; }).then(function () { p.visible = false; if (i === 10) { AUDIO.sfx("whoosh"); return tw(1, function (k) { backdrop.material.opacity = 1 - k; backdrop.material.transparent = true; }); } });
    },
    reset: function () { pieces.forEach(function (p) { p.visible = true; p.scale.setScalar(1); p.rotation.y = 0; }); backdrop.material.opacity = 1; },
    done: function () { pieces.forEach(function (p) { p.visible = false; }); },
  });

  // ======================================================================== C. the Great Kuromi Catch
  var SPOTS = {
    pie: { p: V(9, 1.05, -2.6), name: "the pumpkin pie (Gryffindor)" }, eclairs: { p: V(4, 1.2, -20.5), name: "the éclairs (teachers' table)" },
    gravy: { p: V(-3, 1.05, -8), name: "the gravy boat (Hufflepuff)" }, turkey: { p: V(3, 1.25, -12), name: "a turkey (Ravenclaw)" },
    potatoes: { p: V(-12, 1.2, 7.4), name: "the sweet potatoes (on the brazier)" }, salad: { p: V(-9, 1.05, -4), name: "the arugula salad (Slytherin)" },
  };
  var spotKeys = Object.keys(SPOTS), spotMesh = [], spotGlow = {};
  spotKeys.forEach(function (k) {
    var S = SPOTS[k], m = new T.Mesh(new T.SphereGeometry(1.1, 10, 8), new T.MeshBasicMaterial({ visible: false })); m.position.copy(S.p); scene.add(m); spotMesh.push(m);
    var g = C.glowSprite("#ffe68a", 2.2, 0); g.position.copy(S.p).add(V(0, 0.4, 0)); scene.add(g); spotGlow[k] = g;
    var lab = K.label(k === "eclairs" ? "éclairs" : k, "#fff4c8", 2.2); lab.position.copy(S.p).add(V(0, 1.2, 0)); lab.visible = false; scene.add(lab); S.lab = lab;
  });
  // the special foods (so the clues make sense)
  scene.add(mesh(new T.CylinderGeometry(0.5, 0.45, 0.16, 16), std("#e8802a"), 9, 0.98, -2.6));
  scene.add(mesh(new T.SphereGeometry(0.3, 12, 8, 0, 6.3, 0, 1.6), std("#f4f0e8"), -3, 1.0, -8)); C.put(scene, mesh(new T.CircleGeometry(0.28, 14), std("#7a4a1a"), -3, 1.06, -8)).rotation.x = -Math.PI / 2;
  for (i = 0; i < 6; i++) C.put(scene, mesh(C.capsule(0.06, 0.25, 8), std("#7a4a22"), 3.5 + i * 0.2, 1.18, -20.3)).rotation.z = Math.PI / 2;
  var trailThread = C.thread([V(0, 9, -8), V(2, 6, -6), V(0, 3, -4)], "#ffd36b", { r: 0.05, op: 0 }); scene.add(trailThread);
  var loopsLeft = { n: 3 };
  function catchRound(round) {
    var R = STORY.CATCH[round], ans = spotKeys.indexOf(R.at);
    spotKeys.forEach(function (k) { SPOTS[k].lab.visible = true; spotGlow[k].material.opacity = 0.35; });
    return GAME.say(R.clues.concat([["katie", round === 2 ? "Five! Four! Three! Where will she land?" : "Ten seconds! Where will she land?"]])).then(function ask() {
      return GAME.pick(spotMesh, "Where will Kuromi land? Tap the right spot!", ans).then(function (k) {
        if (k !== ans) { AUDIO.sfx("wrong"); return GAME.say([["isla", "Hmm, not " + SPOTS[spotKeys[k]].name + ". Let me read the clues again..."]].concat(R.clues)).then(ask); }
        var S = SPOTS[R.at], Ku = GAME.M.kuromi;
        spotKeys.forEach(function (kk) { SPOTS[kk].lab.visible = false; spotGlow[kk].material.opacity = 0; });
        AUDIO.sfx("splat"); scene.add(Ku); Ku.visible = true; Ku.position.copy(S.p).add(V(0, -0.2, 0)); Ku.rotation.y = 0;
        C.burst(scene, S.p.clone().add(V(0, 0.5, 0)), { color: R.at === "gravy" ? "#7a4a1a" : R.at === "pie" ? "#e8802a" : "#f8f0e0", n: 90, speed: 6, grav: 9, normal: true });
        return GAME.say([["isla", round === 0 ? "GOT HER! In the pie! Manya, now!" : round === 1 ? "She's in the éclairs! Grab her!" : "THE GRAVY! Lionblaze, Squirrelflight, NOW!"]]);
      });
    });
  }
  var trips = [];
  var stC = K.stage(W, {
    at: [0, -1], face: [0, 1, -10], cam: [0, 9, 9, 0, 0.5, -9],
    choose: function (i) { if (i === 0 || i === 4 || i === 8) return catchRound(i === 0 ? 0 : i === 4 ? 1 : 2); return Promise.resolve(); },
    target: function (i) { return GAME.M.kuromi.position.clone().add(V(0, 0.8, 0)); },
    hit: function (i) {
      var Ku = GAME.M.kuromi;
      if (i === 1 || i === 5 || i === 9 || i === 10) {   // a loop on her tail comes undone
        AUDIO.sfx("untie"); C.burst(scene, Ku.position.clone().add(V(0, 0.5, -0.3)), { color: "#ffd36b", n: 50, speed: 5 });
        K.flashLabel(scene, i === 10 ? "The last loop! Kuromi is FREE!" : "A loop comes undone!", Ku.position.clone().add(V(0, 2.4, 0)), "#ffe68a", 6);
        if (i === 10) { Ku.userData.mode = "cheer"; AUDIO.sfx("fanfare"); }
        return wait(0.8);
      }
      // between catches, Kuromi pops away through time and back again
      K.flashLabel(scene, STORY.TRIPS[i - 1], Ku.position.clone().add(V(0, 2.4, 0)), "#ff9ad0", 7);
      AUDIO.sfx("pop"); C.burst(scene, Ku.position.clone().add(V(0, 0.6, 0)), { color: "#ff7ab8", n: 60, speed: 6 });
      Ku.visible = false;
      return wait(0.6).then(function () { Ku.visible = true; AUDIO.sfx("pop"); return wait(0.2); });
    },
    reset: function () {},
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: 0, z: 7, face: Math.PI };
  W.letterSpots = [[-11.5, 1], [11.5, 4], [-6, -18], [6, -16], [22, 4]];
  W.hatSpot = [26.5, 6.5];   // the paper pilgrim hat, in the tower room
  W.setStage = function (s) { W.hatOnKuromi = s === 0; mcg.visible = s !== 1; };
  W.reset = function () { W.hatOnKuromi = false; };
  W.objs = {
    hat: hat, stool: stool, mcg: mcg, lego: lego, LX: LX, LZ: LZ, pieces: pieces, boat: boat,
    study: function (on) { },
  };
  return W;
});

// ============================================================================ cutscenes at Hogwarts
(function () {
  var C = CORE, V = KIT.V;
  function Hh() { return KIT.get("hall"); }
  CINE.def("pulled", function (h) {
    var M = h.M;
    return [
      { env: h.env("hall"), dur: 7, start: function () { h.actors(Hh().scene, 22, 0, -3.5, Math.PI, "sit", ["manya", "katie", "luna", "hermione"]); M.manya.position.set(20.6, 0, -4); M.katie.position.set(23.4, 0, -4); M.manya.rotation.y = 0.8; M.katie.rotation.y = -0.8; M.manya.userData.mode = "sit"; M.katie.userData.mode = "sit"; },
        cam: h.cm([22, 2.6, 2.4], [22, 2.2, 1.4], [22, 0.8, -4]) },
      { env: h.env("hall"), dur: 6.5, start: function () { GAME.isla.userData.mode = "fly"; AUDIO.sfx("twang"); },
        update: function (k) { var I = GAME.isla; I.position.y = k * 3; I.position.z = -3.5 - k * 5; I.rotation.x = -k; if (k > 0.6 && !this._f) { this._f = 1; C.burst(Hh().scene, I.position.clone(), { color: "#ffffff", n: 200, speed: 12 }); } }, end: function () { GAME.isla.rotation.x = 0; },
        cam: h.cm([24, 1.8, 2], [23.6, 2.4, 1.4], [22, 1.5, -6]) },
      { env: h.env("hall"), dur: 8, look: { bloom: 0.7, vig: 0.45, warm: 0.08 }, start: function () { var O = Hh().objs; h.actors(Hh().scene, O.LX + 3, 0, O.LZ + 10, Math.PI, "idle", []); GAME.isla.userData.lookX = -0.1; },
        cam: h.cm([60 + 8, 7, -8 + 22], [60 + 4, 4, -8 + 15], [60 - 1, 3, -8], [60 - 1, 1.4, -8 + 7]) },
    ];
  }, ["tangled", "web", "woven"]);
})();
