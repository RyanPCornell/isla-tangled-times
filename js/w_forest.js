// ============================================================================
//  LEVEL 2 — THE FOREST OF THE CLANS (Part 2: The Time Wave)
//  Half the trees bare and frosty, half thick with summer leaves. A steep
//  embankment above a hollow, where a knot as big as a house pulses like a
//  heart, guarded by the Tangler's gray sentinels.
//    A. The Time Wave: run for the rocks before the wave hits.
//    B. The Genius Quiz: Manya and Katie quiz Isla on a log.
//    C. Kuromi's Plan: she draws faces on the guards with Ms. K's marker.
// ============================================================================
KIT.register("forest", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("forest"), r = C.rng(222);
  var B0 = W.B0 = K.base({
    fog: "#a8b8c8", fogNear: 35, fogFar: 140,
    sky: { top: "#5a7ab8", mid: "#c8d8e8", bot: "#e8eef0", sunDir: V(-0.3, 0.4, -0.8), sun: "#fff4d8", sunSize: 0.8 },
    env: ["#a8c0e0", "#d8e4e8", "#6a6a5a"],
    light: { sky: "#e0ecff", ground: "#5a6a4a", hemi: 0.7, sun: "#fff0d8", sunI: 1.25, sunPos: V(-20, 40, 15), shadowR: 45 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.5, vig: 0.34 };
  // the ground: the path climbs to the top of the bank; the hollow is below it, to the north
  var HX = 0, HZ = -30;
  W.heightAt = function (x, z) {
    var d = Math.hypot(x - HX, z - HZ), bowl = d < 16 ? -Math.pow(1 - d / 16, 1.4) * 6 : 0;
    var rise = z < -10 ? 1.6 : C.lerp(0, 1.6, C.clamp((10 - z) / 20, 0, 1));
    return rise + bowl + (C.fbm(x * 0.08, z * 0.08, 3) - 0.5) * 0.8;
  };
  W.walkable = function (x, z) { return Math.abs(x) < 30 && z < 30 && z > -15.5 && Math.hypot(x - HX, z - HZ) > 15.5; };
  var ground = W.ground = C.terrain(140, 140, W.heightAt, function (x, z, y) {
    var winter = x < -2 + Math.sin(z * 0.2) * 3, n = C.noise(x * 0.3, z * 0.3);
    if (Math.hypot(x - HX, z - HZ) < 13) return n > 0.5 ? "#4a5a3a" : "#3e4e30";
    if (winter) return n > 0.55 ? "#e8eef4" : n > 0.3 ? "#cfd8e0" : "#9aa4a0";
    return n > 0.6 ? "#5a9a3a" : n > 0.3 ? "#4e8a34" : "#6aa848";
  });
  scene.add(ground);
  var B = K.Batch({ r: 0.9 });
  for (var i = 0; i < 90; i++) {
    var x = (r() - 0.5) * 120, z = (r() - 0.5) * 120 - 10;
    if (Math.abs(x) < 6 && z > -12 && z < 30) continue;
    if (Math.hypot(x - HX, z - HZ) < 17) continue;
    var y = W.heightAt(x, z);
    if (x < Math.sin(z * 0.2) * 3 - 2) { if (r() < 0.6) K.addBare(B, x, y, z, 1 + r() * 0.6, r, true); else K.addPine(B, x, y, z, 1.3 + r(), true, r); }
    else K.addTree(B, x, y, z, 0.9 + r() * 0.5, ["#4e9a3c", "#64b347", "#7cc24f", i % 7 === 0 ? "#f8c8e0" : "#5aa840"], r);
    if (Math.abs(x) < 32 && z < 32 && z > -18) K.round(W, x, z, 1.2);
  }
  // the one tree with snow AND blossoms
  K.addTree(B, 14, W.heightAt(14, 4), 4, 0.9, ["#f8c8e0", "#ffffff", "#f8d8e8"], r); K.round(W, 14, 4, 1.4);
  // the boulders at the top of the bank (cover from the wave)
  [[-3, -11], [0, -12], [3, -11.2], [-6, -10], [6, -10.4]].forEach(function (p) { K.addRock(B, p[0], W.heightAt(p[0], p[1]) - 0.3, p[1], 1.4, "#8a8a84", r); });
  // the stone tower on the embankment (it appeared out of nowhere), with stone statues like sentinels
  B.add(new T.CylinderGeometry(2, 2.4, 9, 12), V(-22, W.heightAt(-22, -6) + 4.5, -6), null, 1, "#9a948a");
  B.add(new T.ConeGeometry(2.6, 3, 12), V(-22, W.heightAt(-22, -6) + 10.5, -6), null, 1, "#6a5a4a"); K.round(W, -22, -6, 2.8);
  scene.add(B.build());
  var gr = C.grass({ n: 3000, x0: -30, x1: 30, z0: -15, z1: 30, heightAt: W.heightAt, colors: ["#5aa03e", "#6ab048", "#4e9034"], h: 0.5, seed: 4, inside: function (x, z) { return x > Math.sin(z * 0.2) * 3 - 1 && Math.hypot(x - HX, z - HZ) > 15; } }); scene.add(gr);
  var snowFx = C.field({ n: 160, r: 30, y0: 0, y1: 16, size: 0.22, color: "#ffffff", vy: -0.8, wander: 0.3 }); snowFx.position.x = -20; scene.add(snowFx); K.tickable(W, snowFx);
  var petals = C.field({ n: 60, r: 20, y0: 0, y1: 10, size: 0.22, color: "#ffc8e0", vy: -0.3, wander: 0.5 }); petals.position.x = 18; scene.add(petals); K.tickable(W, petals);

  // ---- the hollow: threads from tree to tree, and the great knot pulsing like a heart
  var hy = W.heightAt(HX, HZ);
  var knot = new T.Group(); knot.position.set(HX, hy + 4, HZ); scene.add(knot);
  var KC = ["#ffd36b", "#c8d8ff", "#9ad8ff", "#a8ff9a"];
  for (i = 0; i < 22; i++) { var tk = mesh(new T.TorusKnotGeometry(2.4 + (i % 4) * 0.3, 0.07, 120, 8, 2 + (i % 3), 3 + (i % 2)), new T.MeshBasicMaterial({ color: KC[i % 4], transparent: true, opacity: 0.7, blending: T.AdditiveBlending, depthWrite: false })); tk.rotation.set(r() * 6, r() * 6, r() * 6); tk.castShadow = false; knot.add(tk); }
  var kglow = C.glowSprite("#fff0c0", 14, 0.5); knot.add(kglow);
  var hThreads = new T.Group(); scene.add(hThreads);
  for (i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2, rr = 15 + r() * 6, tx = HX + Math.cos(a) * rr, tz = HZ + Math.sin(a) * rr; hThreads.add(C.thread([V(tx, W.heightAt(tx, tz) + 3 + r() * 4, tz), V(HX + Math.cos(a) * 6, hy + 5, HZ + Math.sin(a) * 6), knot.position.clone()], KC[i % 4], { r: 0.04, op: 0.55 })); }
  // the one bright thread that rises into the clouds
  var upThread = C.thread([knot.position.clone(), V(HX + 2, hy + 30, HZ - 6), V(HX - 4, hy + 80, HZ - 20)], "#ffffff", { r: 0.12, op: 0.9 }); scene.add(upThread);
  W.ticks.push(function (t) { var s = 1 + Math.sin(t * 2.4) * 0.06; knot.scale.setScalar(s); knot.rotation.y = t * 0.2; kglow.material.opacity = 0.4 + Math.sin(t * 2.4) * 0.15; });
  // the gray guards around the knot (they climb toward the girls in challenge C)
  var guards = [];
  for (i = 0; i < 10; i++) {
    var g = CAST.buildGuard({ scale: 1.05 }), ga = i / 10 * Math.PI * 2;
    g.userData.home = V(HX + Math.cos(ga) * 9, 0, HZ + Math.sin(ga) * 9); g.userData.home.y = W.heightAt(g.userData.home.x, g.userData.home.z);
    g.userData.up = V(-6.8 + i * 1.5, 0, -15.2 - (i % 2) * 1.1); g.userData.up.y = W.heightAt(g.userData.up.x, g.userData.up.z);
    g.position.copy(g.userData.home); g.rotation.y = Math.atan2(HX - g.position.x, HZ - g.position.z) + Math.PI; scene.add(g); guards.push(g);
  }
  W.ticks.push(function (t, dt) { guards.forEach(function (g) { CAST.animate(g, dt); }); });
  W.vivid.add(scene);

  // ======================================================================== A. the time wave
  var wave = new T.Group(); scene.add(wave); wave.visible = false;
  var waveM = new T.MeshBasicMaterial({ color: "#4ab0ff", transparent: true, opacity: 0.35, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
  var wv = mesh(new T.PlaneGeometry(70, 14, 40, 6), waveM); wv.position.y = 7; wv.castShadow = false; wave.add(wv);
  var wp = wv.geometry.attributes.position, wbase = wp.array.slice();
  var waveFx = C.field({ n: 120, r: 30, y0: 0, y1: 14, size: 0.6, color: "#bfe4ff", wander: 0.8 }); waveFx.scale.z = 0.08; wave.add(waveFx);
  var waveZ = { z: -60 };
  W.ticks.push(function (t, dt) {
    if (!wave.visible) return;
    waveFx.userData.tick(t, dt);
    for (var k = 0; k < wp.count; k++) { var bx = wbase[k * 3], by = wbase[k * 3 + 1]; wp.setZ(k, Math.sin(bx * 0.25 + t * 3) * 1.2 + Math.sin(by * 0.6 + t * 2) * 0.6); wp.setY(k, by * (1 + 0.25 * Math.sin(bx * 0.1))); }
    wp.needsUpdate = true; wave.position.z = waveZ.z;
  });
  var rocks = []; for (i = 0; i < 10; i++) rocks.push(V(-1.5 + Math.sin(i) * 1.5, 0, 4 - i * 1.6));
  var stA = K.stage(W, {
    at: [0, 6], face: [0, 2, -12], cam: [3.5, 6.8, 15, 0, 0.6, -3],
    begin: function () { wave.visible = true; waveZ.z = -58; AUDIO.sfx("wave"); return wait(0.5); },
    target: function (i) { var p = rocks[Math.min(9, i)].clone(); p.y = W.heightAt(p.x, p.z) + 1; return p; },
    hit: function (i) {
      var to = rocks[Math.min(9, i - 1)].clone(), I = GAME.isla, from = I.position.clone(); to.y = W.heightAt(to.x, to.z);
      I.userData.mode = "walk"; I.userData.speed = 7;
      var zz = waveZ.z;
      return tw(0.8, function (k) { I.position.lerpVectors(from, to, k); I.position.y = W.heightAt(I.position.x, I.position.z); waveZ.z = C.lerp(zz, -58 + i * 4.2, k); GAME.members().forEach(function (id, n) { var f = GAME.M[id]; var tp = to.clone().add(V((n % 2 ? 1 : -1) * (1.4 + Math.floor(n / 2) * 0.9), 0, 1 + Math.floor(n / 2) * 0.5)); tp.y = W.heightAt(tp.x, tp.z) + (id === "zero" ? 1.25 : 0); f.position.lerp(tp, k * 0.5 + 0.1); f.userData.mode = "walk"; }); }).then(function () {
        I.userData.mode = "idle"; GAME.members().forEach(function (id) { GAME.M[id].userData.mode = "idle"; });
        if (i === 10) { I.userData.mode = "kneel"; AUDIO.sfx("rumble"); }
      });
    },
    miss: function () { AUDIO.sfx("whoosh"); var zz = waveZ.z; return tw(0.6, function (k) { waveZ.z = zz + k * 1.5; }); },
    reset: function () { wave.visible = false; waveZ.z = -60; },
    done: function () { wave.visible = false; },
  });

  // ======================================================================== B. the genius quiz, on a log
  var log = mesh(new T.CylinderGeometry(0.45, 0.5, 4.5, 12), std("#6a4a2e", { r: 0.9 }), 10, W.heightAt(10, 14) + 0.4, 14); log.rotation.z = Math.PI / 2; scene.add(log); K.box(W, 10, 14, 4.6, 1);
  var stars = [], CONST = [[-2.4, 0], [-1.6, 0.9], [-0.6, 1.2], [0.4, 0.9], [1.2, 0.2], [2.2, 0.6], [2.6, 1.6], [0.0, -0.5], [-1.0, -0.4], [1.8, -0.6]];
  var sky = new T.Group(); sky.position.set(10, W.heightAt(10, 14) + 5.5, 11); scene.add(sky);
  CONST.forEach(function (c) { var s = C.glowSprite("#fff0b0", 1.1, 0); s.position.set(c[0] * 1.2, c[1] * 1.2, 0); sky.add(s); stars.push(s); });
  var whale = C.thread(CONST.slice(0, 7).map(function (c) { return V(c[0] * 1.2, c[1] * 1.2, 0); }), "#bfe4ff", { r: 0.03, op: 0 }); sky.add(whale);
  var stB = K.stage(W, {
    at: [10, 17.4], face: [10, 1.2, 13], cam: [13.6, W.heightAt(10, 17) + 3.6, 21.6, 10, W.heightAt(10, 14) + 2.6, 12.5],
    target: function (i) { return K.worldPos(stars[i]); },
    hit: function (i) {
      var s = stars[i - 1]; AUDIO.sfx("hum", i);
      return tw(0.7, function (k) { s.material.opacity = k; s.scale.setScalar(1.1 + Math.sin(k * Math.PI) * 1.2); }).then(function () { if (i === 7) { AUDIO.sfx("fanfare"); return tw(1, function (k) { whale.userData.setOp(k * 0.8); }); } });
    },
    reset: function () { stars.forEach(function (s) { s.material.opacity = 0; }); whale.userData.setOp(0); },
    done: function () { stars.forEach(function (s) { s.material.opacity = 1; }); whale.userData.setOp(0.8); },
  });

  // ======================================================================== C. Kuromi's plan
  var stC = K.stage(W, {
    at: [0, -9.5], face: [0, 2, -16], cam: [4.2, 7.4, -2.5, 0, 2.6, -15.6],
    begin: function () {
      AUDIO.sfx("rumble");
      guards.forEach(function (g) { g.userData.mode = "walk"; });
      return tw(3, function (k) { guards.forEach(function (g) { g.position.lerpVectors(g.userData.home, g.userData.up, k); g.position.y = W.heightAt(g.position.x, g.position.z); g.rotation.y = 0; }); }).then(function () { guards.forEach(function (g) { g.userData.mode = "reach"; }); });
    },
    target: function (i) { return guards[i].position.clone().add(V(0, 2.5, 0)); },
    assister: function () { return "kuromi"; },
    hit: function (i) {
      var g = guards[i - 1], K2 = GAME.M.kuromi, from = K2.position.clone();
      AUDIO.sfx("scribble"); K2.userData.mode = "draw";
      return tw(0.5, function (k) { K2.position.lerpVectors(from, g.position.clone().add(V(0, 0, 0.6)), Math.sin(k * Math.PI) * 0.8); K2.position.y += Math.sin(k * Math.PI) * 2.2; }).then(function () {
        CAST.guardFace(g, CAST.FACE_KINDS[(i - 1) % 10]); g.userData.mode = "confused"; AUDIO.sfx("giggle");
        C.burst(scene, g.position.clone().add(V(0, 2.5, 0.3)), { color: "#ff4fa3", n: 30, speed: 3 }); K2.userData.mode = "happy";
        return wait(0.3);
      });
    },
    miss: function () { AUDIO.sfx("tighten"); guards.forEach(function (g) { if (g.userData.mode === "reach") g.position.z += 0.3; }); return wait(0.6); },
    reset: function () { guards.forEach(function (g) { g.position.copy(g.userData.home); CAST.guardFace(g, null); g.userData.mode = "idle"; }); },
    done: function () { guards.forEach(function (g, k) { g.position.copy(g.userData.up); CAST.guardFace(g, CAST.FACE_KINDS[k]); g.userData.mode = "confused"; }); },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: 0, z: 24, face: Math.PI };
  W.letterSpots = [[-14, 16], [16, 20], [-18, -4], [20, -6], [-6, 4]];
  W.hatSpot = [24, 24];   // the flying goggles, by the old biplane wreck
  var plane = new T.Group(); plane.position.set(25, W.heightAt(25, 26), 26); scene.add(plane);
  C.put(plane, mesh(new T.CylinderGeometry(0.4, 0.3, 4, 10), std("#c83a2a"), 0, 0.6, 0)).rotation.x = Math.PI / 2;
  [0.2, 1.2].forEach(function (y) { plane.add(mesh(new T.BoxGeometry(6, 0.08, 1), std("#e8d8b0"), 0, y, 0.4)); });
  K.round(W, 25, 26, 2.4);
  W.setStage = function (s) { };
  W.reset = function () {};
  W.objs = { knot: knot, guards: guards, wave: wave, waveZ: waveZ, HX: HX, HZ: HZ };
  return W;
});

// ============================================================================ cutscenes in the forest
(function () {
  var C = CORE, V = KIT.V;
  function F() { return KIT.get("forest"); }
  function y(x, z) { return F().heightAt(x, z); }
  CINE.def("wave", function (h) {
    var E = h.env("forest"), M = h.M;
    return [
      { env: E, dur: 7, start: function () { var O = F().objs; O.wave.visible = true; O.waveZ.z = -30; h.actors(F().scene, 0, y(0, -10), -10, Math.PI, "kneel", ["hermione", "luna", "kuromi"]); h.put("marie", F().scene, 5, y(5, -13), -13, Math.PI, "cast"); h.put("katherine", F().scene, 7, y(7, -13), -13, Math.PI, "cast"); AUDIO.sfx("wave"); },
        update: function (k) { var O = F().objs; O.waveZ.z = C.lerp(-30, -6, k); var s = 1 - Math.max(0, k - 0.6) * 1.2; M.marie.scale.setScalar(1.2 * Math.max(0.79, s)); M.katherine.scale.setScalar(1.2 * Math.max(0.79, s)); },
        cam: h.cm([12, y(12, -2) + 4, -2], [11, y(11, -4) + 3.2, -4.5], [5, 1.8, -14]) },
      { env: E, dur: 6.5, start: function () { F().objs.waveZ.z = -4; }, update: function (k) { F().objs.waveZ.z = -4 + k * 30; }, cam: h.cm([0, y(0, -6) + 1.6, -6], [0, y(0, -6) + 2.2, -5], [0, 4, 10]) },
      { env: E, dur: 7.5, start: function () { var O = F().objs; O.wave.visible = false; h.hide(["marie", "katherine"]); h.actors(F().scene, 4, y(4, -10), -10, Math.PI, "kneel", ["jayfeather"]); M.jayfeather.position.set(5, y(5, -12), -12); h.put("manya", F().scene, 5.6, y(5.6, -13.2), -13.2, 0.4, "sit"); h.put("katie", F().scene, 7, y(7, -13.2), -13.2, -0.4, "sit"); M.manya.scale.setScalar(0.95); M.katie.scale.setScalar(0.95); },
        cam: h.cm([6.2, y(6, -9) + 2.4, -8.6], [6.3, y(6, -9) + 2, -9.6], [6.3, y(6, -13) + 0.6, -13.2]) },
      { env: E, dur: 7.5, start: function () { M.katie.userData.mode = "idle"; M.manya.userData.mode = "idle"; }, cam: h.cm([7.2, y(7, -11) + 1.2, -11.2], [7.1, y(7, -11) + 1.1, -11.6], [7, y(7, -13) + 1.0, -13.2]) },
      { env: E, dur: 7.5, start: function () { h.put("kuromi", F().scene, 6.2, y(6.2, -11.4), -11.4, Math.PI, "happy"); }, update: function (k) { M.kuromi.rotation.y = Math.PI + Math.sin(k * 20) * 0.5; }, cam: h.cm([5, y(5, -9) + 2, -8.2], [5.4, y(5, -9) + 1.8, -8.8], [6.2, y(6, -12) + 0.6, -12.2]) },
      { env: E, dur: 7, start: function () { M.hermione.position.set(4, y(4, -11), -11); M.hermione.rotation.y = -1; M.hermione.userData.mode = "cast"; F().scene.add(M.hermione); M.hermione.visible = true; C.burst(F().scene, V(6.3, y(6, -13) + 0.8, -13.2), { color: "#ffb84a", n: 120, speed: 5 }); AUDIO.sfx("cast"); }, end: function () { M.hermione.userData.mode = "idle"; }, cam: h.cm([7, y(7, -8) + 2.6, -7], [6.5, y(6, -8) + 2.4, -8], [6, y(6, -13) + 0.8, -12.8]) },
    ];
  }, ["guards", "guards", "goodbye", "forest", "mischief", "forest"]);

  CINE.def("wrist", function (h) {
    var M = h.M;
    return [
      { env: h.env("forest"), dur: 7, start: function () { h.actors(F().scene, 0, y(0, 2), 2, 0, "walk", ["manya", "katie", "kuromi", "lionblaze", "squirrelflight"]); },
        update: function (k) { var I = GAME.isla, z = 2 + k * 18; I.position.set(0, y(0, z), z); GAME.members().forEach(function (id, n) { var f = M[id]; var zz = z - 1.5 - Math.floor(n / 2) * 1.2, xx = (n % 2 ? 1.4 : -1.4); f.position.set(xx, y(xx, zz), zz); f.rotation.y = 0; f.userData.mode = "walk"; }); },
        cam: h.cm([6, y(6, 26) + 3, 28], [4, y(4, 26) + 2.6, 26], [0, 1.5, 12], [0, 1.5, 18]) },
      { env: h.env("hall"), dur: 7.5, start: function () { var H = KIT.get("hall"); H.objs.study(true); h.actors(H.scene, 0, 0, 6, Math.PI, "idle", ["manya", "katie", "luna"]); }, cam: h.cm([3, 2.6, 11], [2, 2.2, 10], [0, 1.2, 5]) },
      { env: h.env("hall"), dur: 7.5, start: function () { M.manya.userData.mode = "idle"; }, cam: h.cm([-0.8, 1.6, 8.4], [-0.6, 1.5, 8.0], [-1.4, 1.2, 6.2]) },
      { env: h.env("house"), dur: 7, start: function () { var Hs = KIT.get("house"); Hs.objs.setTime("night"); h.actors(Hs.scene, -18.5, 3.6, -5.2, Math.PI, "idle", []); h.put("kuromi", Hs.scene, -18.5, 4.4, -7.3, 0, "sulk"); }, cam: h.cm([-18, 5.4, -1.4], [-18.2, 5.2, -2.4], [-18.5, 4.4, -6]) },
      { env: h.env("house"), dur: 7.5, start: function () { GAME.isla.userData.lookX = 0.4; var g = C.glowSprite("#ffe0a0", 0.5, 1); g.position.set(0.3, 0.9, 0.2); GAME.isla.userData.parts.lArm.grip.add(g); this._g = g; GAME.isla.userData.mode = "cast"; },
        end: function () { GAME.isla.userData.parts.lArm.grip.remove(this._g); }, cam: h.cm([-18.1, 5.0, -4.4], [-18.2, 4.9, -4.6], [-18.6, 4.6, -5.6]) },
      { env: h.env("house"), dur: 7.5, start: function () { GAME.isla.userData.mode = "idle"; GAME.isla.userData.lookX = -0.3; GAME.isla.position.set(-18.5, 3.6, -7.2); }, cam: h.cm([-18.5, 5.4, -4.6], [-18.5, 6.4, -3.6], [-14, 22, -60]) },
    ];
  }, ["guards", "tangled", "goodbye", "home", "web", "web"]);
})();
