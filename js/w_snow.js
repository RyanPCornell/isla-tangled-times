// ============================================================================
//  LEVEL 6 — HOGWARTS IN THE SNOW (Part 7: The Evil Club)
//  Snowy grounds in front of the castle: the grand staircase up to the doors,
//  the greenhouses, the frozen lake. And, through the Arithmancy Door, the
//  basement of BASIS Scottsdale, where the web closes in.
//    A. Counting to Stay Solid: Katie counts every flight of stairs.
//    B. The Homework Gobbler: finish the homework, and it shrinks away.
//    C. The Web Closes In: hold the circle until something that isn't there arrives.
// ============================================================================
KIT.register("snow", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("snow"), r = C.rng(666);
  var B0 = W.B0 = K.base({
    fog: "#c8d4e4", fogNear: 40, fogFar: 150,
    sky: { top: "#6a7a9a", mid: "#c8d0e0", bot: "#eef2f8", sunDir: V(0.3, 0.3, -1), sun: "#fff8e8", sunSize: 0.6 },
    env: ["#c8d0e0", "#eef2f8", "#8a94a8"],
    light: { sky: "#e8f0ff", ground: "#a8b4c8", hemi: 0.7, sun: "#fff4e8", sunI: 1.0, sunPos: V(20, 40, 25), shadowR: 45 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.4, vig: 0.32 };
  // the stairs climb from z = -12 (ground) to z = -22 (the doors, 5 up)
  var BX = 80, BZ = 0;   // the basement, far away
  W.heightAt = function (x, z) {
    if (x > 60) return 0;
    var base = (C.fbm(x * 0.06, z * 0.06, 3) - 0.5) * 0.9 * C.clamp((Math.abs(x) - 4) / 6, 0, 1);
    if (Math.abs(x) < 5 && z < -12) return Math.min(5, Math.floor((-12 - z) / 1) * 0.5);
    return base;
  };
  W.walkable = function (x, z) { if (x > 60) return Math.abs(x - BX) < 9 && z > -6.5 && z < 9; return Math.abs(x) < 30 && z < 28 && (z > -12 || (Math.abs(x) < 4.6 && z > -22.6)); };
  var ground = W.ground = C.terrain(150, 120, W.heightAt, function (x, z, y) { var n = C.noise(x * 0.4, z * 0.4); return n > 0.6 ? "#f8fbff" : n > 0.3 ? "#eef3fa" : "#e2e9f4"; });
  scene.add(ground);
  var B = K.Batch({ r: 0.9 });
  // the castle front, with towers and lit windows
  B.add(new T.BoxGeometry(60, 18, 6), V(0, 9, -26), null, 1, "#8a8478");
  var i;
  [-26, -14, 14, 26].forEach(function (x) { B.add(new T.CylinderGeometry(3, 3.3, 24, 16), V(x, 12, -25), null, 1, "#9a9488"); B.add(new T.ConeGeometry(3.6, 7, 16), V(x, 27.5, -25), null, 1, "#2e3a6a"); });
  B.add(new T.BoxGeometry(5, 7, 0.6), V(0, 8.5, -22.8), null, 1, "#5a3a22");   // the great doors
  // the grand staircase: ten flights of steps
  for (i = 0; i < 10; i++) B.add(new T.BoxGeometry(9, 0.5 * (i + 1), 1), V(0, 0.25 * (i + 1), -12.5 - i), null, 1, i % 2 ? "#b8b2a6" : "#aaa498");
  B.add(new T.BoxGeometry(9, 5, 1.2), V(0, 2.5, -22.4), null, 1, "#aaa498");
  [-4.8, 4.8].forEach(function (x) { B.add(new T.BoxGeometry(0.6, 1.4, 11), V(x, 3, -17), [Math.atan2(5, 10), 0, 0], 1, "#9a9488"); });
  // greenhouses, to the east
  [[18, 6], [24, 14]].forEach(function (g) { B.add(new T.BoxGeometry(6, 3, 9), V(g[0], 1.5, g[1]), null, 1, "#cfe8f0"); B.add(new T.ConeGeometry(5.5, 2.2, 4), V(g[0], 4.1, g[1]), [0, Math.PI / 4, 0], [0.8, 1, 1.15], "#bfe0e8"); K.box(W, g[0], g[1], 6.4, 9.4); });
  // the frozen lake, to the west
  B.add(new T.CylinderGeometry(9, 9, 0.1, 32), V(-20, 0.05, 10), null, 1, "#bcd8ec");
  for (i = 0; i < 40; i++) { var px = (r() - 0.5) * 140, pz = 20 + r() * 40; if (Math.abs(px) < 32 && pz < 30) continue; K.addPine(B, px, W.heightAt(px, pz), pz, 1.4 + r(), true, r); }
  for (i = 0; i < 16; i++) { var qx = -40 - r() * 20, qz = -30 + r() * 60; K.addPine(B, qx, W.heightAt(qx, qz), qz, 1.4 + r(), true, r); qx = 40 + r() * 12; K.addPine(B, qx, W.heightAt(qx, qz), qz, 1.4 + r(), true, r); }
  scene.add(B.build());
  for (i = 0; i < 40; i++) { var wg = C.glowSprite("#ffc870", 1.4, 0.85); wg.position.set(-28 + (i % 20) * 3, 6 + Math.floor(i / 20) * 6, -22.7); scene.add(wg); }
  var snowFx = C.field({ n: 400, r: 40, y0: 0, y1: 20, size: 0.24, color: "#ffffff", vy: -1, wander: 0.4, normal: true, op: 0.9 }); scene.add(snowFx); K.tickable(W, snowFx);
  // first-years running from the Gobbler, holding their books over their heads
  var kids = [];
  for (i = 0; i < 4; i++) { var kd = TEAM.buildPerson({ robe: true, top: "#1c1c26", hair: ["messy", "curls", "wavy", "messy"][i], hairColor: ["#3a2a1a", "#c8783a", "#e8c870", "#1a1210"][i], scale: 0.78, scarf: [["#a8202a", "#e8b030"], ["#1a5a2a", "#c0c0c8"], ["#1a3a8a", "#c08a3a"], ["#e8c030", "#1a1a1a"]][i] }); kd.position.set(14 + i * 1.6, 0, 18 + (i % 2)); kd.rotation.y = Math.PI * 0.8; scene.add(kd); kids.push(kd); }
  W.ticks.push(function (t, dt) { kids.forEach(function (k) { if (k.visible) CAST.animate(k, dt); }); });

  // ======================================================================== A. counting to stay solid
  var flights = [];
  for (i = 0; i < 10; i++) { var gl = new T.Mesh(new T.PlaneGeometry(8.6, 0.9), new T.MeshBasicMaterial({ color: "#ffe68a", transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); gl.rotation.x = -Math.PI / 2; gl.position.set(0, 0.5 * (i + 1) + 0.02, -12.5 - i); scene.add(gl); flights.push(gl); }
  var NUMS = ["Twelve times twelve is one forty-four!", "The square root of one forty-four: twelve!", "Fourteen staircases...", "Thirty-one... the moving ones count twice!", "Fifty-nine staircases!", "Eighty-eight!", "One hundred and three!", "One hundred and twenty-seven!", "One hundred and forty-two staircases!", "7,412 steps! (Not counting the trick step.)"];
  function fadeChar(f, a) { f.traverse(function (x) { if (x.isMesh) { x.material.transparent = a < 1; x.material.opacity = a; x.material.depthWrite = a >= 1; } }); }
  var flick = { v: 0 };
  W.ticks.push(function (t) { if (flick.v > 0 && GAME.M.katie.parent === scene) fadeChar(GAME.M.katie, 1 - flick.v * (0.5 + 0.5 * Math.max(0, Math.sin(t * 7)))); });
  var stA = K.stage(W, {
    at: [2.5, -8.5], face: [0, 2.5, -18], cam: [9, 6.5, -2, 0, 2.6, -16],
    begin: function () { flick.v = 0.7; var Ka = GAME.M.katie; Ka.position.set(-1.5, W.heightAt(-1.5, -13), -13); Ka.rotation.y = Math.PI; return wait(0.3); },
    target: function (i) { return flights[i].position.clone().add(V(0, 0.6, 0)); },
    assister: function () { return "katie"; },
    hit: function (i) {
      var f = flights[i - 1], Ka = GAME.M.katie; AUDIO.sfx("hum", i);
      K.flashLabel(scene, NUMS[i - 1], f.position.clone().add(V(0, 2.4, 0)), "#fff4c8", 8);
      var to = V(-1.5, f.position.y, f.position.z), from = Ka.position.clone();
      Ka.userData.mode = "walk";
      return tw(0.8, function (k) { f.material.opacity = k * 0.5; Ka.position.lerpVectors(from, to, k); }).then(function () { Ka.userData.mode = "idle"; flick.v = 0.7 * (1 - i / 10); if (i === 10) { fadeChar(Ka, 1); Ka.userData.mode = "cheer"; } });
    },
    reset: function () { flights.forEach(function (f) { f.material.opacity = 0; }); flick.v = 0; },
    done: function () { flights.forEach(function (f) { f.material.opacity = 0.25; }); flick.v = 0; fadeChar(GAME.M.katie, 1); },
  });

  // ======================================================================== B. the Homework Gobbler
  var gob = CAST.buildGobbler(); gob.position.set(10.5, 0, 12.5); gob.rotation.y = -2.4; scene.add(gob);
  W.ticks.push(function (t, dt) { if (gob.visible) CAST.animate(gob, dt); });
  var essays = [];
  var stB = K.stage(W, {
    at: [5, 18], face: [12, 1, 12], cam: [0.5, 5.4, 25, 11, 1.2, 11],
    begin: function () { gob.visible = true; gob.scale.setScalar(2.2); gob.userData.mode = "chomp"; AUDIO.sfx("chomp"); kids.forEach(function (k) { k.visible = false; }); return wait(0.5).then(function () { gob.userData.mode = "idle"; }); },
    target: function () { return gob.position.clone().add(V(0, 1 * gob.scale.x, 0)); },
    hit: function (i) {
      AUDIO.sfx(i === 10 ? "pop" : "squeak"); var s0 = gob.scale.x, s1 = 2.2 * (1 - i * 0.095);
      return tw(0.6, function (k) { gob.scale.setScalar(C.lerp(s0, Math.max(0.05, s1), k)); gob.rotation.y = -2.4 + Math.sin(k * 20) * 0.2; }).then(function () {
        if (i === 10) { gob.visible = false; C.burst(scene, gob.position.clone().add(V(0, 0.4, 0)), { color: "#ff7ab8", n: 70, speed: 5 }); C.burst(scene, gob.position.clone().add(V(0, 0.4, 0)), { color: "#5ab8ff", n: 70, speed: 5 }); C.burst(scene, gob.position.clone().add(V(0, 0.4, 0)), { color: "#ffd84a", n: 70, speed: 5 }); }
      });
    },
    miss: function () { AUDIO.sfx("chomp"); gob.userData.mode = "chomp"; var p0 = gob.position.clone(); return tw(0.7, function (k) { gob.position.lerpVectors(p0, p0.clone().add(V(-0.4, 0, 0.4)), k); }).then(function () { gob.userData.mode = "idle"; }); },
    reset: function () { gob.visible = true; gob.scale.setScalar(2.2); gob.position.set(10.5, 0, 12.5); kids.forEach(function (k) { k.visible = true; }); },
    done: function () { gob.visible = false; kids.forEach(function (k) { k.visible = true; }); },
  });

  // ======================================================================== C. the web closes in (the school basement)
  var BB = K.Batch({ r: 0.9 });
  for (i = 0; i < 16; i++) for (var j = 0; j < 14; j++) BB.add(new T.BoxGeometry(1.18, 0.1, 1.18), V(BX - 9 + i * 1.2, -0.05, -7 + j * 1.2), null, 1, (i + j) % 2 ? "#7a7672" : "#6e6a66");
  for (var row = 0; row < 9; row++) for (var k2 = 0; k2 < 21; k2++) BB.add(new T.BoxGeometry(0.86, 0.36, 0.3), V(BX - 9.4 + k2 * 0.9 + (row % 2 ? 0.45 : 0), 0.2 + row * 0.4, -7.4), null, 1, ["#8a4a3a", "#7a4232", "#944f3c", "#6e3a2e"][(row * 7 + k2 * 3) % 4]);
  [-9.6, 9.6].forEach(function (dx) { BB.add(new T.BoxGeometry(0.3, 3.6, 16), V(BX + dx, 1.8, 0.5), null, 1, "#8a4a3a"); });
  for (i = 0; i < 3; i++) BB.add(new T.CylinderGeometry(0.1, 0.1, 18, 10), V(BX, 3.2 - i * 0.3, -6.9 + i * 0.25), [0, 0, Math.PI / 2], 1, "#8a8a90");
  scene.add(BB.build());
  var DCOL = ["#c8ccd8", "#2a6ad8", "#1a1a1e", "#f2eee4", "#ffd84a", "#4a2a8a"];
  DCOL.forEach(function (c, k) { var d = mesh(new T.BoxGeometry(1.6, 3, 0.15), std(c, { r: 0.5, e: c, ei: 0.2 }), BX - 6 + k * 2.4, 1.55, -7.15); scene.add(d); });
  var bl = new T.PointLight("#ffd8a0", 1.2, 20, 2); bl.position.set(BX, 3, 0); scene.add(bl);
  // the net: threads everywhere, closing in on a circle around the team
  var net = new T.Group(); net.position.set(BX, 0, 1); scene.add(net);
  var NC = ["#ffd36b", "#c8d8ff", "#9ad8ff", "#ff9ad0", "#ffffff"];
  for (i = 0; i < 40; i++) { var na = i / 40 * Math.PI * 2, h0 = 0.3 + (i % 5) * 0.7; net.add(C.thread([V(Math.cos(na) * 9, h0, Math.sin(na) * 8), V(Math.cos(na + 0.4) * 5, h0 + 1, Math.sin(na + 0.4) * 5), V(Math.cos(na + 0.9) * 9, h0 + 2.5, Math.sin(na + 0.9) * 8)], NC[i % 5], { r: 0.035, op: 0.75 })); }
  var netR = { v: 1 };
  W.ticks.push(function (t) { if (net.visible) { net.scale.set(netR.v, 1, netR.v); net.rotation.y = Math.sin(t * 0.3) * 0.1; } });
  var hole = new T.Group(); hole.position.set(BX, 1.5, -5.6); scene.add(hole); hole.visible = false;
  var holeD = mesh(new T.CircleGeometry(1.3, 40), new T.MeshBasicMaterial({ color: "#000000" })); hole.add(holeD);
  var holeR = mesh(new T.RingGeometry(1.3, 1.45, 48), new T.MeshBasicMaterial({ color: "#2a6aff", transparent: true, opacity: 0.8, blending: T.AdditiveBlending })); hole.add(holeR);
  var stC = K.stage(W, {
    at: [BX, 2], face: [BX, 1.5, -5], cam: [BX + 3.5, 6.8, 9.5, BX, 1, -1],
    begin: function () { net.visible = true; netR.v = 1.25; AUDIO.sfx("needles"); return tw(2, function (k) { netR.v = C.lerp(1.25, 0.62, k); }); },
    target: function (i) { var a = i * 0.63; return V(BX + Math.cos(a) * 4, 1.2, 1 + Math.sin(a) * 4); },
    hit: function (i) {
      AUDIO.sfx("needles"); var r0 = netR.v;
      if (i < 10) return tw(0.6, function (k) { netR.v = r0 + Math.sin(k * Math.PI) * 0.12 - k * 0.02; });
      // the tenth: everything goes quiet, and a circle of nothing appears
      hole.visible = true; hole.scale.setScalar(0.01); AUDIO.sfx("portal");
      return tw(2.4, function (k) { hole.scale.setScalar(Math.max(0.01, k * 1.4)); net.children.forEach(function (th) { th.userData.setOp(0.75 * (1 - k)); }); netR.v = r0 + k * 0.8; }).then(function () { net.visible = false; });
    },
    miss: function () { AUDIO.sfx("tighten"); var r0 = netR.v; return tw(0.6, function (k) { netR.v = r0 - k * 0.04; }); },
    reset: function () { net.visible = false; netR.v = 1.25; hole.visible = false; net.children.forEach(function (th) { th.userData.setOp(0.75); }); },
    done: function () { net.visible = false; hole.visible = true; hole.scale.setScalar(1.4); },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: 0, z: 24, face: Math.PI };
  W.letterSpots = [[-16, 20], [16, 24], [-22, -6], [22, -6], [-8, 2]];
  W.hatSpot = [-26, 18];   // Luna's lion hat, by the frozen lake
  W.vivid.add(scene);
  W.setStage = function (s) { };
  W.objs = { net: net, netR: netR, hole: hole, BX: BX, gob: gob, kids: kids, fadeChar: fadeChar };
  return W;
});

// ============================================================================ cutscenes for the snow, the basement, Miffy, and the empty bed
(function () {
  var C = CORE, V = KIT.V;
  function Sn() { return KIT.get("snow"); }
  CINE.def("netfall", function (h) {
    var M = h.M, E = h.env("snow"), team = ["manya", "katie", "hermione", "kuromi", "george", "shoemi", "lionblaze", "dovewing"];
    var web = null;
    return [
      { env: E, dur: 7.5, start: function () {
          h.actors(Sn().scene, 10, 0, 16, 0, "idle", team);
          if (!web) { web = new THREE.Group(); var NC = ["#ffd36b", "#c8d8ff", "#9ad8ff", "#ff9ad0"]; for (var i = 0; i < 30; i++) { var a = i / 30 * Math.PI * 2; web.add(C.thread([V(0, 30, -20), V(Math.cos(a) * 30, 16 + Math.sin(i) * 4, -20 + Math.sin(a) * 20), V(Math.cos(a) * 50, 2, Math.sin(a) * 40)], NC[i % 4], { r: 0.1, op: 0.6 })); } Sn().scene.add(web); }
          web.visible = true; web.scale.setScalar(0.3); AUDIO.sfx("needles");
        }, update: function (k) { web.scale.setScalar(0.3 + k * 0.8); web.position.y = (1 - k) * 10; }, cam: h.cm([14, 2, 26], [12, 2.4, 24], [6, 14, -10], [4, 18, -14]) },
      { env: E, dur: 7, start: function () { GAME.members().forEach(function (id) { M[id].userData.mode = "walk"; }); GAME.isla.userData.mode = "walk"; },
        update: function (k) { var I = GAME.isla, z = 16 - k * 26; I.position.set(0, Sn().heightAt(0, z), z); I.rotation.y = Math.PI; GAME.members().forEach(function (id, n) { var f = M[id], zz = z + 1.5 + Math.floor(n / 2) * 1.2, xx = n % 2 ? 1.5 : -1.5; f.position.set(xx, Sn().heightAt(xx, zz), zz); f.rotation.y = Math.PI; }); },
        end: function () { if (web) web.visible = false; }, cam: h.cm([8, 6, 22], [6, 7, 18], [0, 2, -6], [0, 5, -18]) },
      { env: E, dur: 7, start: function () { var O = Sn().objs; h.actors(Sn().scene, O.BX, 0, 4, Math.PI, "idle", team); GAME.members().forEach(function (id) { M[id].userData.mode = "idle"; }); C.burst(Sn().scene, V(O.BX - 6, 1.6, -6.6), { color: "#ffffff", n: 120, speed: 8 }); AUDIO.sfx("portal"); },
        cam: h.cm([Sn().objs.BX + 2, 3, 11], [Sn().objs.BX + 1, 2.6, 9], [Sn().objs.BX - 2, 1.2, -4]) },
      { env: E, dur: 7.5, start: function () { var O = Sn().objs; O.net.visible = true; O.netR.v = 1.4; AUDIO.sfx("needles"); }, update: function (k) { Sn().objs.netR.v = 1.4 - k * 0.7; }, cam: h.cm([Sn().objs.BX + 6, 8, 12], [Sn().objs.BX + 4, 9, 10], [Sn().objs.BX, 0, 0]) },
    ];
  }, ["web", "guards", "web", "web"]);

  CINE.def("nothing", function (h) {
    var M = h.M, E = h.env("snow"), team = ["manya", "katie", "hermione", "luna", "kuromi", "baku", "george", "shoemi", "lionblaze", "dovewing"];
    function BX() { return Sn().objs.BX; }
    return [
      { env: E, dur: 7.5, start: function () { var O = Sn().objs; h.actors(Sn().scene, O.BX, 0, 2, Math.PI, "idle", team); O.net.visible = true; O.netR.v = 0.7; O.hole.visible = true; O.hole.scale.setScalar(0.4); M.zero.visible = false; }, update: function (k) { Sn().objs.hole.scale.setScalar(0.4 + k); }, cam: h.cm([BX() + 3, 2.6, 7], [BX() + 2, 2.4, 6], [BX(), 1.5, -5.6]) },
      { env: E, dur: 7.5, start: function () { AUDIO.sfx("portal"); }, update: function (k) { var O = Sn().objs; O.net.children.forEach(function (th) { th.userData.setOp(0.75 * (1 - k)); }); O.netR.v = 0.7 + k * 0.8; }, end: function () { Sn().objs.net.visible = false; }, cam: h.cm([BX() + 7, 5, 9], [BX() + 6, 5.5, 8], [BX(), 1, -2]) },
      { env: E, dur: 8, start: function () { var O = Sn().objs; O.hole.visible = false; h.put("zero", Sn().scene, O.BX, 1.3, -3.8, 0, "idle"); }, cam: h.cm([BX() + 1.2, 1.5, 1.2], [BX() + 0.8, 1.4, 0.6], [BX(), 1.3, -3.8]) },
      { env: E, dur: 8, start: function () { var I = GAME.isla; I.position.set(BX(), 0, -2.6); I.rotation.y = Math.PI; I.userData.mode = "cheer"; }, update: function (k) { if (k > 0.4) GAME.isla.userData.mode = "cast"; }, cam: h.cm([BX() + 2.4, 1.9, 0.6], [BX() + 2.2, 1.8, 0.2], [BX(), 1.2, -3.2]) },
      { env: E, dur: 8, start: function () { GAME.isla.userData.mode = "idle"; h.put("george", Sn().scene, BX() + 0.3, 0, -2.6, Math.PI, "idle"); }, update: function (k) { M.george.userData.mode = k > 0.5 ? "happy" : "idle"; }, cam: h.cm([BX() + 1.6, 1.0, -1.2], [BX() + 1.4, 1.0, -1.5], [BX() + 0.1, 0.9, -3.2]) },
      { env: E, dur: 8, start: function () { M.george.userData.mode = "sulk"; M.george.position.set(BX() + 0.9, 0, -3.6); M.george.rotation.y = -1.2; }, cam: h.cm([BX() + 2.6, 1.4, -1.4], [BX() + 2.4, 1.3, -1.8], [BX() + 0.5, 1, -3.7]) },
      { env: E, dur: 8, start: function () { h.put("kuromi", Sn().scene, BX() - 0.9, 0, -3.2, 0.6, "draw"); AUDIO.sfx("scribble"); }, update: function (k) { if (k > 0.5) M.kuromi.userData.mode = "happy"; }, cam: h.cm([BX() - 0.6, 1.4, -0.8], [BX() - 0.4, 1.3, -1.2], [BX(), 1, -3.8]) },
    ];
  }, ["web", "web", "goodbye", "goodbye", "soup", "goodbye", "mischief"]);

  CINE.def("miffy", function (h) {
    var M = h.M, Ssc = function () { return KIT.get("school"); };
    return [
      { env: h.env("school"), dur: 8, start: function () { h.actors(Ssc().scene, -15.5, 0, -2, Math.PI, "idle", []); h.put("miffy", Ssc().scene, -16.8, 0, -4.6, 0.3, "idle"); },
        cam: h.cm([-13.6, 2, 1.4], [-14.2, 1.7, 0.4], [-16.6, 0.7, -4.6]) },
      { env: h.env("school"), dur: 8, start: function () { h.put("kuromi", Ssc().scene, -15, 0, -3.4, -0.8, "sulk"); M.miffy.rotation.y = 0.9; }, cam: h.cm([-14.6, 1.4, -0.8], [-15, 1.3, -1.2], [-16, 0.7, -4]) },
      { env: h.env("school"), dur: 8, start: function () { h.actors(Ssc().scene, 2, 0, 8, -0.4, "idle", []); h.put("kuromi", Ssc().scene, -10, 0, 9, Math.PI / 2, "walk"); h.put("miffy", Ssc().scene, -4, 0, 6, 0, "walk"); },
        update: function (k) { M.kuromi.position.x = -10 + Math.min(1, k * 4) * 20; M.kuromi.userData.mode = k < 0.25 ? "walk" : "happy"; M.miffy.position.x = -4 + k * 3; M.miffy.userData.mode = "walk"; }, cam: h.cm([0, 4, 18], [1, 3.6, 17], [2, 0.8, 7]) },
      { env: h.env("school"), dur: 8, start: function () { h.actors(Ssc().scene, 20, 0, 0, Math.PI, "idle", []); h.put("miffy", Ssc().scene, 19, 0.6, -5.3, 0, "idle"); h.put("kuromi", Ssc().scene, 21, 0.6, -5.3, 0, "sulk"); },
        cam: h.cm([20, 2.4, -1.6], [20, 2.2, -2.2], [20, 1, -5.4]) },
      { env: h.env("house"), dur: 8.5, start: function () { var Hs = KIT.get("house"); Hs.objs.setTime("night"); Hs.objs.dad.visible = true; Hs.objs.dad.position.set(10.4, 0, -0.4); Hs.objs.dad.rotation.y = Math.PI; Hs.objs.dad.userData.mode = "cheer"; h.actors(Hs.scene, -6.8, 3.6, -6.4, Math.PI / 2, "idle", []); h.put("kuromi", Hs.scene, -6, 3.6, -5.6, Math.PI / 2, "happy"); h.put("miffy", Hs.scene, -6, 3.6, -7, Math.PI / 2, "idle"); },
        end: function () { KIT.get("house").objs.dad.userData.mode = "idle"; }, cam: h.cm([12, 2.6, 4], [11.4, 2.4, 3], [10, 1, -1]) },
    ];
  }, ["school", "mischief", "mischief", "mischief", "home"]);

  CINE.def("taken", function (h) {
    var M = h.M, Hh = function () { return KIT.get("hall"); };
    return [
      { env: h.env("house"), dur: 7.5, start: function () { var Hs = KIT.get("house"); Hs.objs.setTime("night"); h.actors(Hs.scene, -18.5, 3.6, -6.4, Math.PI, "idle", []); h.put("dovewing", Hs.scene, -18.9, 4.7, -7.8, 0, "idle"); h.put("ivypool", Hs.scene, -18.1, 4.7, -7.8, 0, "idle"); },
        cam: h.cm([-18.4, 5.6, -3.4], [-18.4, 5.4, -4.2], [-18.5, 4.6, -7.6]) },
      { env: h.env("hall"), dur: 7.5, start: function () { h.actors(Hh().scene, 22, 0, 9, Math.PI, "walk", ["kuromi", "miffy", "dovewing", "ivypool", "george"]); },
        update: function (k) { var I = GAME.isla; I.position.z = 9 - k * 3; }, cam: h.cm([18, 2.2, 3], [18.6, 2, 3.4], [22, 1, 7]) },
      { env: h.env("hall"), dur: 8, start: function () { GAME.isla.userData.mode = "idle"; h.put("manya", Hh().scene, 19.5, 0.75, 5.5, Math.PI, "sit"); }, cam: h.cm([23, 2.6, 9.4], [23, 2.4, 9], [24.5, 0.6, 5.5]) },
      { env: h.env("hall"), dur: 8, start: function () { M.manya.position.set(19.5, 0.75, 5.5); h.put("miffy", Hh().scene, 20.3, 0.75, 5.8, Math.PI, "idle"); h.put("kuromi", Hh().scene, 19.5, 0.95, 6.1, Math.PI, "sulk"); }, cam: h.cm([19.6, 1.6, 8.6], [19.6, 1.5, 8.2], [19.8, 1.0, 5.8]) },
      { env: h.env("hall"), dur: 8.5, start: function () { h.put("dovewing", Hh().scene, 22, 0, 6.6, 0, "idle"); }, update: function (k) { M.dovewing.userData.parts.head.rotation.y = Math.sin(k * 6) * 0.5; }, cam: h.cm([22.6, 0.8, 8.2], [22.4, 0.8, 7.9], [22, 0.6, 6.6]) },
    ];
  }, ["web", "guards", "goodbye", "goodbye", "web"]);
})();
