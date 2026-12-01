// ============================================================================
//  LEVEL 1 — BASIS SCOTTSDALE (Part 1: Something Out of Place)
//  A dollhouse school: the hallway, the library, the science lab, the math
//  room, the cafeteria, and the basement with the six doors.
//    A. Kuromi in the Library: stand the toppled books back up.
//    B. The Woman at the Chalkboard: draw John Glenn's orbit, piece by piece.
//    C. The Wobbly Doors: steady each rippling door until one opens.
// ============================================================================
KIT.register("school", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("school"), r = C.rng(11);
  var B0 = K.base({
    fog: "#e8e0d0", fogNear: 60, fogFar: 160,
    sky: { top: "#5a9ae8", mid: "#bfe0ff", bot: "#f4eee0", sunDir: V(0.4, 0.6, -0.5), sun: "#fff3c4", sunSize: 1 },
    env: ["#bfe0ff", "#f4eee0", "#a89a88"],
    light: { sky: "#fff4e0", ground: "#a89070", hemi: 0.62, sun: "#fff4dc", sunI: 0.95, sunPos: V(10, 40, 25), shadowR: 40 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.22, vig: 0.3 };
  W.heightAt = function () { return 0; };
  W.walkable = function (x, z) { return x > -23.5 && x < 41.5 && z > -10.4 && z < 11.5 && !(x > 26.3 && x < 27.7 && (z < 3.2 || z > 8.6)); };
  var ground = W.ground = mesh(new T.PlaneGeometry(200, 200), std("#8a8a82", { r: 1 }), 0, -0.12, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  var B = K.Batch({ r: 0.85 });
  // the hallway floor (speckled tiles), and the rooms
  for (var i = 0; i < 42; i++) for (var j = 0; j < 7; j++) B.add(new T.BoxGeometry(1.18, 0.1, 1.18), V(-24 + i * 1.2 + 0.6, -0.05, 3.6 + j * 1.2), null, 1, (i + j) % 2 ? "#d8d2c4" : "#cbc4b4");
  K.room(B, W, { x: -17, z: -4, w: 14, d: 14, floor: "#a8784a", floor2: "#9a6c42", wall: "#e8dcc4", right: false });
  K.room(B, W, { x: -4, z: -4, w: 12, d: 14, floor: "#e8e8ec", floor2: "#d8dce4", wall: "#dfe8e4", left: false, right: false });
  K.room(B, W, { x: 8, z: -4, w: 12, d: 14, floor: "#c8b490", floor2: "#bca884", wall: "#f0e4c8", left: false, right: false });
  K.room(B, W, { x: 20, z: -4, w: 12, d: 14, floor: "#e0d0b0", floor2: "#d4c4a4", wall: "#f4e8cc", left: false });
  // room dividers (half walls, so you can see in)
  [-10, 2, 14].forEach(function (x) { B.add(new T.BoxGeometry(0.3, 3.4, 9), V(x, 1.7, -6.5), null, 1, "#e8dcc4"); K.box(W, x, -6.5, 0.6, 9); });
  // the hallway's far wall with lockers, and the trophy case
  B.add(new T.BoxGeometry(0.3, 3.4, 9), V(-24, 1.7, 7.5), null, 1, "#e8dcc4"); K.box(W, -24, 7.5, 0.6, 9);
  for (i = 0; i < 6; i++) { B.add(new T.BoxGeometry(0.5, 2.2, 0.9), V(-23.6, 1.1, 4.5 + i * 0.95), null, 1, ["#3a6ac8", "#3a5ab8"][i % 2]); }
  // the basement (bricks, concrete, pipes), through the stairwell at the end of the hall
  for (i = 0; i < 12; i++) for (j = 0; j < 18; j++) B.add(new T.BoxGeometry(1.18, 0.1, 1.18), V(28 + i * 1.2 + 0.6, -0.05, -10.6 + j * 1.2 + 0.6), null, 1, (i + j) % 2 ? "#7a7672" : "#6e6a66");
  for (var row = 0; row < 9; row++) for (var k = 0; k < 16; k++) B.add(new T.BoxGeometry(0.86, 0.36, 0.3), V(28.4 + k * 0.9 + (row % 2 ? 0.45 : 0), 0.2 + row * 0.4, -11), null, 1, ["#8a4a3a", "#7a4232", "#944f3c", "#6e3a2e"][(row * 7 + k * 3) % 4]);
  B.add(new T.BoxGeometry(0.3, 3.6, 7.5), V(27, 1.8, -0.6), null, 1, "#8a4a3a"); B.add(new T.BoxGeometry(0.3, 3.6, 3), V(27, 1.8, 10.2), null, 1, "#8a4a3a");
  B.add(new T.BoxGeometry(0.3, 3.6, 22), V(42, 1.8, 0.5), null, 1, "#8a4a3a"); K.box(W, 42, 0.5, 0.6, 22);
  for (i = 0; i < 3; i++) B.add(new T.CylinderGeometry(0.1, 0.1, 14, 10), V(35, 3.2 - i * 0.3, -10.5 + i * 0.25), [0, 0, Math.PI / 2], 1, "#8a8a90");
  B.add(new T.BoxGeometry(1.6, 1.1, 1), V(40.5, 0.55, 8), null, 1, "#4a6a4a"); K.box(W, 40.5, 8, 1.6, 1);   // the old generator
  // library: tall shelves, reading tables, a panoramic painting of Rome
  for (i = 0; i < 4; i++) K.shelf(B, W, -21.5 + i * 3.3, -10.3, 3, 3.0, 0, r);
  K.shelf(B, W, -23.3, -4, 4, 2.8, Math.PI / 2, r);
  K.table(B, W, -17, -1.5, 3, 1.4, 0.75, "#8a5a34"); K.chair(B, -18, -0.5, 0); K.chair(B, -16, -0.5, 0);
  // science lab: lab benches, a sink, posters
  K.table(B, W, -6.5, -7.5, 4, 1.2, 0.9, "#2a2a30"); K.table(B, W, -1.5, -7.5, 4, 1.2, 0.9, "#2a2a30"); K.table(B, W, -4, -2, 4, 1.2, 0.9, "#2a2a30");
  B.add(new T.BoxGeometry(0.9, 0.4, 0.6), V(-1.3, 1.1, -7.5), null, 1, "#5a5e66");   // the lead box
  // math room: desks in rows
  for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) { K.table(B, W, 5 + i * 3, -3 + j * 2.6, 1.4, 0.9, 0.7, "#c8a070"); K.chair(B, 5 + i * 3, -2.3 + j * 2.6, Math.PI); }
  // cafeteria: long tables with trays
  for (i = 0; i < 2; i++) { K.table(B, W, 20, -8 + i * 4.5, 8, 1.3, 0.75, "#d8d0c0"); for (j = 0; j < 6; j++) B.add(new T.BoxGeometry(0.6, 0.04, 0.4), V(17.2 + j * 1.1, 0.8, -8 + i * 4.5), null, 1, ["#e86a4a", "#4ab8e8", "#f0c040"][j % 3]); }
  // the cactus in a cowboy hat (outside the music room), a propeller by the trophy case
  K.addCactus(B, -22.5, 10.5, 0.5); K.round(W, -22.5, 10.5, 0.6);
  B.add(new T.BoxGeometry(0.18, 2.2, 0.12), V(-2, 1.1, 11.7), [0, 0, 0.15], 1, "#8a5a2a");
  B.add(new T.CylinderGeometry(1.1, 1.1, 0.03, 20), V(4.5, 0.02, 9.5), null, 1, "#3a7ab0");   // the seawater puddle
  scene.add(B.build());
  // ---- things that move or glow
  var star = mesh(new T.ConeGeometry(0.2, 0.05, 5), std("#ff8a3a"), 4.2, 0.06, 9.3); scene.add(star);
  C.put(scene, mesh(new T.CircleGeometry(1.1, 24), new T.MeshStandardMaterial({ color: "#4a9ad8", transparent: true, opacity: 0.6, roughness: 0.05 }), 4.5, 0.04, 9.5)).rotation.x = -Math.PI / 2;
  // the Spelling Bee poster on a stand in the hall
  var stand = new T.Group(); stand.position.set(-3, 0, 4.2); scene.add(stand); K.box(W, -3, 4.2, 2.2, 0.5);
  stand.add(mesh(new T.BoxGeometry(2.4, 1.8, 0.1), std("#6a4a2a"), 0, 1.6, 0));
  var poster = K.sign("ALL-SCHOOL\nSPELLING BEE\nDec. 8", { w: 2.1, tw: 512, th: 400, size: 70, color: "#3a1a6a", bg: "#ffe68a" }); poster.position.set(0, 1.6, 0.06); stand.add(poster);
  var stache = CAST.decal(256, 128, 0.35, function (g, w, h) { g.strokeStyle = "#111"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(w / 2, h / 2); g.bezierCurveTo(w * 0.35, h * 0.2, w * 0.15, h * 0.8, w * 0.05, h * 0.4); g.moveTo(w / 2, h / 2); g.bezierCurveTo(w * 0.65, h * 0.2, w * 0.85, h * 0.8, w * 0.95, h * 0.4); g.stroke(); });
  stache.position.set(0.7, 1.15, 0.08); stache.visible = false; stand.add(stache);
  var deco = [K.sign("READING IS\nMAGIC", { w: 1.8, tw: 512, th: 300, size: 64, bg: "#c8e8ff" }), K.sign("Our Solar System", { w: 2.2, tw: 512, th: 200, size: 52, bg: "#1a2a4a", color: "#ffe68a" }), K.sign("CAFETERIA\nToday: Quiche!", { w: 2.2, tw: 512, th: 300, size: 56, bg: "#ffd0b0" })];
  deco[0].position.set(-17, 2.6, -10.8); deco[1].position.set(-4, 2.6, -10.8); deco[2].position.set(20, 2.6, -10.8); deco.forEach(function (d) { scene.add(d); });
  var stairs = K.sign("BASEMENT ▸", { w: 1.6, tw: 512, th: 160, size: 70, bg: "#2a2a30", color: "#ffd36b" }); stairs.position.set(26.8, 2.8, 5.9); stairs.rotation.y = -Math.PI / 2; scene.add(stairs);
  // ceiling lights (glows), and a warm light in the basement
  for (i = 0; i < 6; i++) { var gl = C.glowSprite("#fff8e0", 3, 0.25); gl.position.set(-20 + i * 8, 3.6, 7); scene.add(gl); }
  var bl = new T.PointLight("#ffd8a0", 1.2, 18, 2); bl.position.set(35, 3, 0); scene.add(bl);
  // the lab: the glowing tube, the lead box lid, a haze of smoke
  var tube = new T.Group(); tube.position.set(-6.5, 1.0, -7.5); scene.add(tube);
  tube.add(mesh(new T.CylinderGeometry(0.06, 0.06, 0.3, 12), new T.MeshStandardMaterial({ color: "#c8fff0", transparent: true, opacity: 0.5, roughness: 0.05 })));
  var tglow = C.glowSprite("#7affd0", 1.4, 0.9); tube.add(tglow); var tl = new T.PointLight("#7affd0", 1.2, 6, 2); tube.add(tl);
  var smoke = C.field({ n: 50, r: 4, y0: 0.3, y1: 3, size: 1.6, color: "#d8dce4", wander: 0.3, tex: C.smokeTex, normal: true, op: 0.35 }); smoke.position.set(-4, 0, -5); scene.add(smoke); K.tickable(W, smoke);
  W.ticks.push(function (t) { tglow.material.opacity = 0.7 + Math.sin(t * 3) * 0.2; });

  // ---- the six doors in the basement
  var DOORS = [["#c8ccd8", "The Arithmancy Door"], ["#2a6ad8", "The Star Laboratory"], ["#1a1a1e", "Ravenskill"], ["#f2eee4", "The Birch Door"], ["#ffd84a", "Pikachu's World"], ["#4a2a8a", "The Space Between"]];
  var doors = DOORS.map(function (d, i) {
    var g = new T.Group(); g.position.set(30 + i * 2.4, 0, -10.6); scene.add(g);
    g.add(mesh(new T.BoxGeometry(2.0, 3.3, 0.25), std("#3a3430", { r: 0.8 }), 0, 1.65, 0));
    var hinge = new T.Group(); hinge.position.set(-0.8, 0, 0.15); g.add(hinge);
    var mat = std(d[0], { r: 0.5, m: i === 0 ? 0.8 : 0.1, e: d[0], ei: 0.25 });
    var leaf = mesh(new T.BoxGeometry(1.6, 3.0, 0.12), mat, 0.8, 1.55, 0); hinge.add(leaf);
    var glow = C.glowSprite(d[0] === "#1a1a1e" ? "#4a9a4a" : d[0], 4, 0.4); glow.position.set(0, 1.6, 0.5); g.add(glow);
    var light = new T.Mesh(new T.PlaneGeometry(1.5, 2.9), new T.MeshBasicMaterial({ color: "#fff6d0", transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); light.position.set(0, 1.55, 0.1); g.add(light);
    return { g: g, hinge: hinge, mat: mat, glow: glow, base: new T.Color(d[0]), wob: 1, light: light, name: d[1] };
  });
  var mixC = new T.Color();
  W.ticks.push(function (t) {
    doors.forEach(function (d, i) {
      var w = d.wob;
      d.g.scale.set(1 + Math.sin(t * 2.2 + i) * 0.04 * w, 1 + Math.sin(t * 1.7 + i * 2) * 0.05 * w, 1);
      d.g.rotation.z = Math.sin(t * 1.3 + i) * 0.04 * w;
      mixC.copy(d.base).lerp(doors[(i + 1) % 6].base, (0.5 + 0.5 * Math.sin(t * 0.9 + i)) * 0.6 * w);
      d.mat.color.copy(mixC); d.mat.emissive.copy(mixC);
      d.glow.material.opacity = 0.25 + 0.2 * w + Math.sin(t * 3 + i) * 0.1 * w;
    });
  });
  W.vivid.add(scene);

  // ======================================================================== A. the library
  var books = [];
  for (i = 0; i < 10; i++) {
    var bk = mesh(new T.BoxGeometry(0.36, 0.5, 0.12), std(K.BOOKC[i % K.BOOKC.length], { r: 0.7 }));
    var lie = { p: V(-21 + i * 0.85, 0.07, -7.2 + (i % 2) * 0.3), r: [Math.PI / 2, 0, 0.3 * (i % 3 - 1)] };
    var home = { p: V(-20.6 + i * 0.6, 1.0 + (i >= 5 ? 0.55 : 0) * 0, -9.7), r: [0, 0, 0] };
    home.p.set(-21.8 + (i % 5) * 0.55 + (i >= 5 ? 3.3 : 0), 0.95, -9.9);
    bk.userData = { lie: lie, home: home }; scene.add(bk); books.push(bk);
  }
  function placeBook(b, k) { var L = b.userData.lie, H = b.userData.home; b.position.lerpVectors(L.p, H.p, k); b.position.y += Math.sin(k * Math.PI) * 1.2; b.rotation.set(C.lerp(L.r[0], 0, k), 0, C.lerp(L.r[2], 0, k)); }
  var stA = K.stage(W, {
    at: [-17.5, -3.2], face: [-19.5, 1, -9.5], cam: [-15.4, 5.4, 2.6, -19.4, 0.6, -8.6],
    target: function (i) { return books[i].position.clone(); },
    hit: function (i) {
      var b = books[i - 1]; AUDIO.sfx("place");
      return tw(0.8, function (k) { placeBook(b, k); }, C.easeOut).then(function () { C.burst(scene, b.position, { color: "#ffe68a", n: 30, speed: 4 }); });
    },
    reset: function () { books.forEach(function (b) { placeBook(b, 0); }); },
    done: function () { books.forEach(function (b) { placeBook(b, 1); }); },
  });

  // ======================================================================== B. the chalkboard
  var board = new T.Group(); board.position.set(8, 2.2, -10.75); scene.add(board);
  board.add(mesh(new T.BoxGeometry(8.4, 3.2, 0.1), std("#7a5a3a"), 0, 0, -0.03));
  board.add(mesh(new T.BoxGeometry(8, 2.9, 0.06), std("#26402e", { r: 0.95 }), 0, 0, 0.02));
  var chalk = C.textTex("x = r cos θ     ✓     t = 4 h 55 m", { w: 1024, h: 128, size: 54, color: "#e8f0e8" });
  var eq = new T.Mesh(new T.PlaneGeometry(7, 0.9), new T.MeshBasicMaterial({ map: chalk, transparent: true })); eq.position.set(0, 1.1, 0.06); board.add(eq);
  var earth = mesh(new T.CircleGeometry(0.7, 32), new T.MeshBasicMaterial({ color: "#4a8ad8" }), -0.6, -0.2, 0.07); board.add(earth);
  board.add(mesh(new T.RingGeometry(0.68, 0.72, 32), new T.MeshBasicMaterial({ color: "#e8f0e8" }), -0.6, -0.2, 0.075));
  var orbitPts = []; for (i = 0; i <= 60; i++) { var a = i / 60 * Math.PI * 2 * 0.95 - 0.3; orbitPts.push(V(-0.6 + Math.cos(a) * 3.2, -0.2 + Math.sin(a) * 1.15, 0.09)); }
  var segs = [];
  for (i = 0; i < 10; i++) { var sp = orbitPts.slice(i * 6, i * 6 + 7); var th = C.thread(sp, "#f4f8f0", { r: 0.025, core: "#f4f8f0" }); th.visible = false; board.add(th); segs.push(th); }
  var capsule = C.letterSprite("▲", "#ffe68a", 0.4); board.add(capsule); capsule.visible = false;
  var splash = C.glowSprite("#9ad8ff", 1.2, 0); board.add(splash); splash.position.copy(orbitPts[60]);
  var stB = K.stage(W, {
    at: [8, -6.2], face: [8, 2.3, -10.7], cam: [8.4, 4.4, 0.2, 7.8, 1.6, -10.7],
    target: function (i) { return board.localToWorld(orbitPts[Math.min(60, i * 6 + 6)].clone()); },
    begin: function () { capsule.visible = true; capsule.position.copy(orbitPts[0]); return wait(0.3); },
    hit: function (i) {
      var s = segs[i - 1]; s.visible = true; AUDIO.sfx("scribble");
      var p0 = orbitPts[(i - 1) * 6], p1 = orbitPts[Math.min(60, i * 6)];
      return tw(0.9, function (k) { s.userData.setOp(k); capsule.position.lerpVectors(p0, p1, k); }).then(function () {
        if (i === 10) { AUDIO.sfx("splash"); splash.material.opacity = 1; return tw(1, function (k) { splash.material.opacity = 1 - k; splash.scale.setScalar(1.2 + k * 2); }); }
      });
    },
    reset: function () { segs.forEach(function (s) { s.visible = false; }); capsule.visible = false; splash.material.opacity = 0; },
    done: function () { segs.forEach(function (s) { s.visible = true; s.userData.setOp(1); }); capsule.visible = true; capsule.position.copy(orbitPts[60]); },
  });

  // ======================================================================== C. the wobbly doors
  var stC = K.stage(W, {
    at: [36, -4.5], face: [36, 1.6, -10.6], cam: [36, 4.8, 4.2, 36, 1.4, -10.2],
    target: function (i) { var d = doors[Math.min(5, i % 6)]; return d.g.position.clone().add(V(0, 1.6, 0.4)); },
    hit: function (i) {
      AUDIO.sfx("hum", i);
      if (i <= 6) { var d = doors[i - 1], w0 = d.wob; C.burst(scene, d.g.position.clone().add(V(0, 1.6, 0.6)), { color: "#" + d.base.getHexString(), n: 40, speed: 5 }); return tw(0.8, function (k) { d.wob = C.lerp(w0, 0.15, k); }); }
      if (i < 10) return tw(0.6, function (k) { doors.forEach(function (d) { d.wob = Math.max(0, d.wob - 0.02); }); });
      // the tenth: the Arithmancy Door swings open
      var A = doors[0]; AUDIO.sfx("portal"); doors.forEach(function (d) { d.wob = 0; });
      return tw(1.4, function (k) { A.hinge.rotation.y = -k * 1.6; A.light.material.opacity = k * 0.9; }, C.easeOut);
    },
    reset: function () { doors.forEach(function (d) { d.wob = 1; }); doors[0].hinge.rotation.y = 0; doors[0].light.material.opacity = 0; },
    done: function () { doors.forEach(function (d) { d.wob = 0.1; }); },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: -12, z: 9, face: Math.PI };
  W.letterSpots = [[-20, 8], [-4, -4.5], [10, 6], [22, -3], [33, 6]];
  W.hatSpot = [-23, 8.5];   // the cactus's cowboy hat
  W.setStage = function () {};
  W.reset = function () { stache.visible = false; };
  W.objs = { stand: stand, stache: stache, tube: tube, doors: doors, smoke: smoke, books: books, board: board };
  return W;
});

// ============================================================================ cutscenes: the intro, the lab, and the weaver
(function () {
  var C = CORE, V = KIT.V;
  function Sc() { return KIT.get("school"); }
  function Hs() { return KIT.get("house"); }
  CINE.def("intro", function (h) {
    var M = h.M;
    return [
      { env: h.env("house"), dur: 8, start: function () { var O = Hs().objs; O.setTime("day"); O.mom.visible = true; O.dad.visible = true; O.mom.position.set(-0.4, 0, -2.2); O.mom.rotation.y = -2.4; O.mom.userData.mode = "sit"; O.dad.position.set(-1, 0.25, 1.25); h.actors(Hs().scene, -1.6, 0, -3.2, 0.7, "sit", []); },
        cam: h.cm([3, 3.2, 4], [2, 2.6, 2.6], [-1, 0.8, -2.8]) },
      { env: h.env("house"), dur: 8, cam: h.cm([-0.2, 1.4, -1.0], [-0.4, 1.3, -1.4], [-1.4, 0.9, -3.2]) },
      { env: h.env("house"), dur: 8, start: function () { GAME.isla.userData.mode = "cheer"; }, update: function (k) { if (k > 0.4) GAME.isla.userData.mode = "sit"; }, cam: h.cm([-2.8, 1.2, -1.4], [-2.6, 1.1, -1.8], [-1.6, 0.9, -3.2]) },
      { env: h.env("house"), dur: 8, start: function () { Hs().objs.mom.userData.mode = "idle"; Hs().objs.mom.position.set(-0.4, 0, -2.2); }, cam: h.cm([0.6, 1.8, -0.2], [0.4, 1.7, -0.6], [-0.4, 1.6, -2.2]) },
      { env: h.env("house"), dur: 9, start: function () { var O = Hs().objs; O.snowPatch.visible = true; O.flakes.visible = true; h.actors(Hs().scene, -6, 0, 6.5, 0.8, "idle", []); }, cam: h.cm([-3, 2.4, 15], [-4.5, 2, 14], [-9, 0.6, 10]) },
      { env: env2("school"), dur: 8, start: function () { h.actors(Sc().scene, 6, 0, 8, -1.6, "walk", []); var I = GAME.isla; I.userData.speed = 3; }, update: function (k) { GAME.isla.position.x = 6 - k * 3; }, cam: h.cm([10, 2.4, 11.5], [8, 2.2, 11], [2, 1.4, 7]) },
      { env: env2("school"), dur: 9, start: function () { var O = Sc().objs; O.stache.visible = false; h.actors(Sc().scene, 3, 0, 7, -1.6, "idle", []); h.put("kuromi", Sc().scene, -2.2, 0, 5, Math.PI, "draw"); }, update: function (k) { if (k > 0.55 && !Sc().objs.stache.visible) { Sc().objs.stache.visible = true; AUDIO.sfx("giggle"); } }, cam: h.cm([-0.6, 1.4, 8.4], [-1, 1.3, 8], [-2.8, 1.4, 4.3]) },
      { env: env2("school"), dur: 8.5, start: function () { M.kuromi.rotation.y = 0.6; M.kuromi.userData.mode = "happy"; AUDIO.sfx("giggle"); }, update: function (k) { if (k > 0.5) { M.kuromi.position.x = -2.2 - (k - 0.5) * 12; M.kuromi.userData.mode = "walk"; M.kuromi.rotation.y = -Math.PI / 2; GAME.isla.userData.mode = "walk"; GAME.isla.position.x = 3 - (k - 0.5) * 6; } }, cam: h.cm([-2.4, 1.2, 6.6], [-2.4, 1.15, 6.4], [-2.2, 0.9, 5]) },
    ];
    function env2(id) { return h.env(id); }
  }, ["title", "title", "title", "home", "web", "school", "mischief", "mischief"]);

  CINE.def("lab", function (h) {
    var M = h.M;
    return [
      { env: h.env("school"), dur: 8, start: function () { var O = Sc().objs; O.smoke.visible = true; h.actors(Sc().scene, -4, 0, 1.5, Math.PI, "idle", ["kuromi"]); h.hide(["marie"]); }, cam: h.cm([-1, 2.8, 4], [-2, 2.4, 3], [-5, 1, -6]) },
      { env: h.env("school"), dur: 8.5, start: function () { var O = Sc().objs; h.put("marie", Sc().scene, -5.6, 0, -6.2, 0.3, "cast"); O.tube.position.set(-5.4, 1.75, -5.6); }, update: function (k) { M.marie.userData.mode = "cast"; }, cam: h.cm([-3.4, 2, -2.4], [-3.8, 1.9, -3], [-5.6, 1.6, -6]) },
      { env: h.env("school"), dur: 8, start: function () { M.marie.userData.mode = "idle"; }, cam: h.cm([-4.6, 1.8, -3.4], [-4.8, 1.8, -3.8], [-5.6, 2.1, -6.2]) },
      { env: h.env("school"), dur: 8.5, start: function () { M.kuromi.position.set(-4.8, 0, -4.4); M.kuromi.rotation.y = Math.PI; }, update: function (k) { var O = Sc().objs; O.tube.position.lerpVectors(V(-5.4, 1.75, -5.6), V(-1.3, 1.25, -7.5), C.clamp((k - 0.4) * 2, 0, 1)); if (k > 0.9 && !this._l) { this._l = 1; AUDIO.sfx("place"); O.tube.visible = false; } }, end: function () { var O = Sc().objs; O.tube.visible = true; O.tube.position.set(-6.5, 1.0, -7.5); O.smoke.visible = false; }, cam: h.cm([-2.6, 2.6, -1.4], [-2.8, 2.4, -2], [-3.6, 1.2, -6.4]) },
      { env: h.env("school"), dur: 8.5, start: function () { M.kuromi.userData.mode = "happy"; M.kuromi.position.set(-5, 0, -5.4); }, cam: h.cm([-4.4, 1.3, -3.8], [-4.6, 1.2, -4.2], [-5.2, 1.0, -5.8]) },
      { env: h.env("school"), dur: 7.5, start: function () { h.actors(Sc().scene, 4, 0, 6, -Math.PI / 2, "walk", ["kuromi", "marie"]); AUDIO.sfx("scribble"); }, update: function (k) { GAME.isla.position.x = 4 + k * 3; }, cam: h.cm([9, 2.4, 9], [9.4, 2.2, 8], [8, 1.6, -8]) },
    ];
  }, ["web", "mischief", "tangled", "mischief", "mischief", "school"]);

  CINE.def("weaver", function (h) {
    var M = h.M;
    return [
      { env: h.env("school"), dur: 8.5, start: function () { h.actors(Sc().scene, 17.6, 0, -1, Math.PI * 0.8, "idle", []); h.put("bilbo", Sc().scene, 20, 0, -7, -0.2, "sit"); M.bilbo.position.y = 0.05; }, update: function (k) { M.bilbo.userData.mode = k % 0.3 < 0.15 ? "cast" : "sit"; }, cam: h.cm([16, 2.6, 0.5], [17, 2.2, -1], [20, 1, -7]) },
      { env: h.env("school"), dur: 8.5, start: function () { M.bilbo.userData.mode = "idle"; M.bilbo.position.set(20, 0, -6.6); M.bilbo.rotation.y = Math.PI * 0.9; }, cam: h.cm([19.4, 1.5, -4.4], [19.5, 1.4, -4.8], [20, 1.4, -6.6]) },
      { env: h.env("school"), dur: 8.5, cam: h.cm([20.8, 1.3, -4.8], [20.6, 1.25, -5.1], [20, 1.4, -6.6]) },
      { env: h.env("school"), dur: 8, update: function (k) { M.bilbo.traverse(function (x) { if (x.isMesh) { x.material.transparent = true; x.material.opacity = 1 - k; } }); if (k > 0.85 && !this._p) { this._p = 1; AUDIO.sfx("pop"); } }, end: function () { M.bilbo.traverse(function (x) { if (x.isMesh) { x.material.opacity = 1; x.material.transparent = false; } }); h.hide(["bilbo"]); }, cam: h.cm([18.6, 1.8, -3.4], [18.8, 1.7, -3.8], [20, 1.2, -6.6]) },
      { env: h.env("school"), dur: 9, start: function () { h.actors(Sc().scene, 34, 0, -1, Math.PI, "idle", ["kuromi", "marie", "katherine", "hermione", "luna", "squirrelflight", "lionblaze", "dovewing", "jayfeather"]); }, cam: h.cm([36, 3.4, 6], [35.6, 3, 5], [34, 1, -4]) },
      { env: h.env("house"), dur: 8, start: function () { var O = Hs().objs; O.setTime("night"); h.actors(Hs().scene, -18.5, 3.6, -6.9, Math.PI, "idle", []); h.put("kuromi", Hs().scene, -17.6, 4.7, -7.8, Math.PI, "idle"); }, cam: h.cm([-18.5, 5.6, -3], [-18.5, 5.4, -4], [-18.5, 4.8, -8]) },
      { env: h.env("house"), dur: 9, start: function () { AUDIO.sfx("needles"); }, cam: h.cm([-18.5, 5.4, -5.2], [-18.5, 6, -4.6], [-12, 22, -60], [-10, 28, -70]) },
      { env: h.env("house"), dur: 9.5, start: function () { Hs().objs.tangler.userData.mode = "weave"; }, update: function (k) { Hs().objs.tangler.rotation.y = Math.sin(k * 1.6) * 0.6; }, cam: h.cm([-11, 26, -48], [-10.5, 27, -52], [-10, 26, -68]) },
    ];
  }, ["school", "school", "school", "mischief", "tangled", "web", "web", "web"]);
})();
