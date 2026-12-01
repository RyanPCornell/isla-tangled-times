// ============================================================================
//  LEVEL 4 — KIERLAND AND SCOTTSDALE QUARTER (Part 5: The Kuromi Show)
//  Black Friday. Kierland (the splash fountain, the little outdoor stage, the
//  toy store, the hat store) across Scottsdale Road from the Quarter, where
//  the giant Christmas tree has turned into a knot three stories tall.
//  A Viking longship in the fountain, a woolly mammoth trying on scarves.
//    A. Kuromi Loose in Kierland: stand the bowing teddy bears back up.
//    B. The Kuromi Show: every act turns one more gray guard to watch.
//    C. Untying the Giant Knot: last tied, first untied (and Baku slurps).
// ============================================================================
KIT.register("kierland", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("kierland"), r = C.rng(444);
  var B0 = W.B0 = K.base({
    fog: "#e8d8c8", fogNear: 70, fogFar: 200,
    sky: { top: "#3a7ae0", mid: "#a8d0f8", bot: "#f8e0c0", sunDir: V(0.5, 0.55, -0.4), sun: "#fff3c4", sunSize: 1 },
    env: ["#a8d0f8", "#f8e0c0", "#a89070"],
    light: { sky: "#fff0d8", ground: "#b89a78", hemi: 0.62, sun: "#fff2d8", sunI: 1.1, sunPos: V(25, 45, 20), shadowR: 50 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.35, vig: 0.3, warm: 0.04 };
  W.heightAt = function () { return 0; };
  W.walkable = function (x, z) { return Math.abs(x) < 26 && z > -36 && z < 32; };
  var ground = W.ground = mesh(new T.PlaneGeometry(300, 300), std("#d8c8a8", { r: 1 }), 0, -0.05, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  var B = K.Batch({ r: 0.85 });
  // Scottsdale Road
  B.add(new T.BoxGeometry(200, 0.04, 9), V(0, 0, -2), null, 1, "#4a4a50");
  for (var i = 0; i < 30; i++) B.add(new T.BoxGeometry(2, 0.05, 0.2), V(-60 + i * 4, 0.03, -2), null, 1, "#f0e070");
  // pavers
  for (i = 0; i < 26; i++) for (var j = 0; j < 14; j++) B.add(new T.BoxGeometry(1.9, 0.05, 1.9), V(-25 + i * 2, 0.01, 4 + j * 2), null, 1, (i + j) % 2 ? "#e8d8b8" : "#dccaa8");
  for (i = 0; i < 26; i++) for (j = 0; j < 15; j++) B.add(new T.BoxGeometry(1.9, 0.05, 1.9), V(-25 + i * 2, 0.01, -8 - j * 2), null, 1, (i + j) % 2 ? "#d8d0c8" : "#ccc4bc");
  // shops along the edges (with awnings), Kierland to the south and the Quarter to the north
  var SHOPS = [["SOCKS", "#3a8ac8"], ["TOYS", "#e85a4a"], ["HATS", "#9a5ad8"], ["CANDY", "#ff7ab8"], ["PRETZELS", "#e8a030"], ["NATURE", "#3a9a5a"], ["SWEATERS", "#c84a6a"]];
  function shop(x, z, w, face, sk) {
    var c = Math.cos(face), s = Math.sin(face);
    B.add(new T.BoxGeometry(w, 5.5, 5), V(x, 2.75, z), [0, face, 0], 1, ["#e8d0b0", "#f0e4cc", "#dcc4a4"][(x * 7 + z) & 1]);
    B.add(new T.BoxGeometry(w * 0.9, 0.2, 1.6), V(x + s * 3.2, 3.1, z + c * 3.2), [0.25, face, 0], 1, SHOPS[sk][1]);
    var sg = K.sign(SHOPS[sk][0], { w: Math.min(4, w * 0.7), tw: 512, th: 128, size: 80, bg: SHOPS[sk][1], color: "#ffffff" });
    sg.position.set(x + s * 2.55, 4.4, z + c * 2.55); sg.rotation.y = face; scene.add(sg);
    var win = new T.Mesh(new T.PlaneGeometry(w * 0.7, 2), std("#8ac0e0", { r: 0.1, m: 0.4 })); win.position.set(x + s * 2.52, 1.4, z + c * 2.52); win.rotation.y = face; scene.add(win);
    K.box(W, x, z, Math.abs(c) > 0.5 ? w : 5, Math.abs(c) > 0.5 ? 5 : w);
  }
  shop(-20, 30, 8, Math.PI, 0); shop(-10, 34, 8, Math.PI, 1); shop(10, 34, 8, Math.PI, 3); shop(20, 30, 8, Math.PI, 4);
  shop(-28, 16, 8, Math.PI / 2, 2); shop(28, 14, 8, -Math.PI / 2, 5);
  shop(-20, -38, 10, 0, 6); shop(20, -38, 10, 0, 2); shop(-29, -22, 8, Math.PI / 2, 0); shop(29, -22, 8, -Math.PI / 2, 3);
  // the splash fountain, and the little stage beside it
  B.add(new T.CylinderGeometry(5, 5.2, 0.4, 28), V(-6, 0.2, 16), null, 1, "#b8b0a0"); K.round(W, -6, 16, 5.4);
  B.add(new T.BoxGeometry(9, 1, 5), V(10, 0.5, 26), null, 1, "#6a4a3a"); B.add(new T.BoxGeometry(9.4, 0.15, 5.4), V(10, 1.05, 26), null, 1, "#4a3a2e"); K.box(W, 10, 26, 9, 5);
  // the Viking longship in the fountain
  var viking = new T.Group(); viking.position.set(-6, 0.3, 16); scene.add(viking);
  C.put(viking, mesh(new T.CylinderGeometry(0.9, 0.5, 6, 12, 1, false, 0, Math.PI), std("#7a5030"), 0, 0.6, 0)).rotation.set(0, 0, Math.PI / 2);
  viking.add(mesh(new T.BoxGeometry(0.1, 3, 0.1), std("#5a3a20"), 0, 2, 0)); viking.add(mesh(new T.PlaneGeometry(2, 1.8), std("#c83a3a", { side: T.DoubleSide }), 0, 2.4, 0.1));
  var water = mesh(new T.CircleGeometry(4.9, 28), new T.MeshStandardMaterial({ color: "#4ab0e0", roughness: 0.1, transparent: true, opacity: 0.85 }), -6, 0.42, 16); water.rotation.x = -Math.PI / 2; scene.add(water);
  var spray = C.field({ n: 80, r: 3, y0: 0.4, y1: 3, size: 0.25, color: "#cfeaff", vy: 1.2, wander: 0.3 }); spray.position.set(-6, 0, 16); scene.add(spray); K.tickable(W, spray);
  // the woolly mammoth trying on scarves, a knight on a horse, palms, lampposts with juniper wreaths
  var mam = new T.Group(); mam.position.set(20, 0, 20); mam.rotation.y = -2; scene.add(mam); K.round(W, 20, 20, 2.6);
  C.put(mam, mesh(new T.SphereGeometry(1.8, 16, 12), std("#7a5030", { r: 1 }), 0, 2.4, 0)).scale.set(1, 0.9, 1.3);
  mam.add(mesh(new T.SphereGeometry(1, 14, 10), std("#7a5030", { r: 1 }), 0, 3, 2));
  [[-0.7, 0.8], [0.7, 0.8], [-0.7, -1], [0.7, -1]].forEach(function (l) { mam.add(mesh(new T.CylinderGeometry(0.4, 0.4, 1.6, 8), std("#6a4428"), l[0], 0.8, l[1])); });
  [-1, 1].forEach(function (s) { var tusk = mesh(new T.TorusGeometry(0.8, 0.09, 6, 12, Math.PI * 0.7), std("#f4ecd8"), 0.4 * s, 2.2, 2.6); tusk.rotation.set(0, Math.PI / 2, -0.8); mam.add(tusk); });
  C.put(mam, mesh(new T.TorusGeometry(0.75, 0.2, 8, 16), std("#e8304a"), 0, 2.8, 1.5)).rotation.x = 0.3;
  for (i = 0; i < 8; i++) { var px = -22 + i * 6.3; K.addPalm(B, px, 0, 1.8 + (i % 2) * 0.4, 0.7, r); }
  for (i = 0; i < 6; i++) { K.lamp(scene, -18 + i * 7.2, 9, "#ffd890", 3.6); var wr = mesh(new T.TorusGeometry(0.35, 0.1, 6, 16), std("#2a6a3a"), -18 + i * 7.2, 2.7, 9.15); scene.add(wr); }
  B.add(new T.SphereGeometry(10, 20, 12), V(-40, -2, -120), null, [3, 1.6, 1], "#c8987a"); B.add(new T.SphereGeometry(10, 20, 12), V(30, -2, -130), null, [2.5, 1.2, 1], "#b88a6a");
  scene.add(B.build());
  // shoppers and stranger visitors (cavemen, Roman soldiers)
  var crowd = K.crowd(scene, C.Q.high ? 150 : 90, ["#e85a4a", "#3a8ac8", "#f0c040", "#5aa860", "#9a5ad8", "#f4f0e8", "#2a2a3a", "#c87a3a", "#c82a2a"]);
  var mill = [], show = [];
  crowd.P.forEach(function (p, k) {
    var a = r() * 6.28, rr = 4 + r() * 18; p.x = mill[k] = 0; mill[k] = { x: Math.cos(a) * rr * 1.2, z: 14 + Math.sin(a) * rr * 0.7 };
    if (Math.hypot(mill[k].x + 6, mill[k].z - 16) < 6) mill[k].x += 12;
    show[k] = { x: 10 + (r() - 0.5) * 18, z: 18 - r() * 9 }; p.x = mill[k].x; p.z = mill[k].z; p.ry = r() * 6.28; p.ph = r() * 9;
  });
  var gather = { k: 0, dance: 0 };
  W.ticks.push(function (t) {
    crowd.P.forEach(function (p, k) {
      var g = C.clamp(gather.k * 1.4 - (k % 10) * 0.05, 0, 1);
      var wx = Math.sin(t * 0.2 + p.ph) * 2 * (1 - g), wz = Math.cos(t * 0.17 + p.ph) * 1.5 * (1 - g);
      p.x = C.lerp(mill[k].x + wx, show[k].x, g); p.z = C.lerp(mill[k].z + wz, show[k].z, g);
      p.ry = g > 0.5 ? Math.atan2(10 - p.x, 26 - p.z) : t * 0.1 + p.ph; p.bob = g > 0.5 ? 0.12 + gather.dance * 0.2 : 0.02;
    });
    crowd.update(t);
  });
  // ---- the Quarter: the giant knot where the Christmas tree used to be, and its ring of guards
  var KX = 0, KZ = -24;
  var tree = new T.Group(); tree.position.set(KX, 0, KZ); scene.add(tree);
  for (i = 0; i < 5; i++) tree.add(mesh(new T.ConeGeometry(5 - i * 0.9, 3.4, 16), std("#2a6a3a"), 0, 2.4 + i * 2.2, 0));
  for (i = 0; i < 40; i++) { var la = r() * 6.28, lh = 1 + r() * 10, lr = (5 - lh * 0.42) * 0.95; var b = C.glowSprite(["#ff5a5a", "#ffd84a", "#5ab8ff", "#5aff7a"][i % 4], 0.6, 0.9); b.position.set(Math.cos(la) * lr, lh, Math.sin(la) * lr); tree.add(b); }
  tree.visible = false;
  K.round(W, KX, KZ, 6.5);
  var knot = K.makeKnot(scene, V(KX, 6, KZ), { r: 3.2 });
  var big = new T.Group(); big.position.set(KX, 6, KZ); scene.add(big);
  var KC = ["#ffd36b", "#c8d8ff", "#9ad8ff", "#ff9ad0", "#a8ff9a"];
  for (i = 0; i < 14; i++) { var tk = mesh(new T.TorusKnotGeometry(3.6 + (i % 3) * 0.4, 0.06, 140, 8, 2 + (i % 3), 3 + (i % 2)), new T.MeshBasicMaterial({ color: KC[i % 5], transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false })); tk.rotation.set(r() * 6, r() * 6, r() * 6); tk.castShadow = false; big.add(tk); }
  W.ticks.push(function (t) { big.rotation.y = t * 0.15; big.scale.setScalar(bigS.v * (1 + Math.sin(t * 2.4) * 0.04)); });
  var bigS = { v: 1 };
  // threads from every wrist to the knot, like puppet strings
  var strings = new T.Group(); scene.add(strings);
  for (i = 0; i < 24; i++) { var sx = (r() - 0.5) * 40, sz = 6 + r() * 22; strings.add(C.thread([V(sx, 1.2, sz), V(sx * 0.5, 14, (sz + KZ) / 2), V(KX, 8, KZ)], KC[i % 5], { r: 0.015, op: 0.4 })); }
  var guards = [];
  for (i = 0; i < 10; i++) { var g = CAST.buildGuard(), ga = i / 10 * Math.PI * 2; g.position.set(KX + Math.cos(ga) * 8, 0, KZ + Math.sin(ga) * 8); g.rotation.y = Math.atan2(g.position.x - KX, g.position.z - KZ); g.userData.face0 = g.rotation.y; scene.add(g); guards.push(g); }
  W.ticks.push(function (t, dt) { guards.forEach(function (g) { if (g.visible) CAST.animate(g, dt); }); });
  // Mom and Aunt Rach, shopping for a sweater
  var mom = TEAM.buildPerson({ hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a", scale: 1.2 }); mom.position.set(-14, 0, 25); mom.rotation.y = Math.PI; scene.add(mom);
  var rach = TEAM.buildPerson({ hair: "curls", hairColor: "#3a2418", top: "#4a9a8a", eyes: "#3a2a1a", scale: 1.18 }); rach.position.set(-12.8, 0, 25.2); rach.rotation.y = Math.PI; scene.add(rach);
  W.ticks.push(function (t, dt) { CAST.animate(mom, dt); CAST.animate(rach, dt); });
  W.vivid.add(scene);

  // ======================================================================== A. Kuromi loose in Kierland: the bowing bears
  var bears = [], bearG = new T.Group(); bearG.position.set(-21, 0, 16); scene.add(bearG);
  var shelfB = K.Batch({ r: 0.8 }); shelfB.add(new T.BoxGeometry(1.2, 2.4, 8), V(-1, 1.2, 0), null, 1, "#8a5a3a"); bearG.add(shelfB.build()); K.box(W, -22, 16, 1.6, 8);
  for (i = 0; i < 10; i++) {
    var bear = new T.Group(), col = ["#a8784a", "#c89a6a", "#ffffff", "#e8b0c0", "#8a5a3a"][i % 5];
    bear.add(mesh(new T.SphereGeometry(0.3, 12, 10), std(col, { r: 1 }), 0, 0.3, 0)); bear.add(mesh(new T.SphereGeometry(0.22, 12, 10), std(col, { r: 1 }), 0, 0.72, 0));
    [-1, 1].forEach(function (s) { bear.add(mesh(new T.SphereGeometry(0.08, 8, 6), std(col), 0.15 * s, 0.9, 0)); });
    bear.add(mesh(new T.SphereGeometry(0.03, 6, 4), new T.MeshBasicMaterial({ color: "#1a1a1a" }), 0, 0.72, 0.21));
    bear.position.set(0, i < 5 ? 0.02 : 1.22, -3.2 + (i % 5) * 1.6); bear.rotation.y = Math.PI / 2; bear.userData.bow = 1; bearG.add(bear); bears.push(bear);
  }
  W.ticks.push(function () { bears.forEach(function (b) { b.rotation.z = -b.userData.bow * 0.9; }); });
  var stA = K.stage(W, {
    at: [-16.5, 16], face: [-21, 1, 16], cam: [-13.2, 4.2, 20.5, -20.6, 0.8, 15.4],
    target: function (i) { return K.worldPos(bears[i]).add(V(0, 0.6, 0)); },
    hit: function (i) { var b = bears[i - 1]; AUDIO.sfx("boing"); return tw(0.6, function (k) { b.userData.bow = 1 - k; }, C.easeOut).then(function () { C.burst(scene, K.worldPos(b).add(V(0, 0.7, 0)), { color: "#ffe68a", n: 25, speed: 3 }); }); },
    reset: function () { bears.forEach(function (b) { b.userData.bow = 1; }); },
    done: function () { bears.forEach(function (b) { b.userData.bow = 0; }); },
  });

  // ======================================================================== B. the Kuromi Show
  var ACTS = ["The hat fashion show: hat number one!", "A cowboy hat! The crowd cheers!", "The PIZZA hat! A man drops his smoothie!", "Magic: a quarter from a girl's ear!", "A pretzel from a boy's ear!", "A whole rubber chicken from a grandpa's ear!", "\"My lovely assistant, BAKU!\"", "Baku sings Jingle Bells, like a flute", "The choir joins in, a cappella!", "THE CONGA LINE!"];
  var stB = K.stage(W, {
    at: [6.5, 19.5], face: [10, 1.5, 26], cam: [21, 9, 13, 4, 1.5, 0],
    begin: function () { var Ku = GAME.M.kuromi; Ku.position.set(10, 1.1, 25.5); Ku.rotation.y = Math.PI; Ku.userData.mode = "cheer"; return wait(0.4); },
    target: function (i) { return guards[i].position.clone().add(V(0, 2.6, 0)); },
    assister: function (i) { return i === 6 || i === 7 ? "baku" : "kuromi"; },
    hit: function (i) {
      var g = guards[i - 1], Ku = GAME.M.kuromi;
      AUDIO.sfx(i === 10 ? "fanfare" : "crowd"); Ku.userData.mode = i % 2 ? "happy" : "cheer";
      K.flashLabel(scene, ACTS[i - 1], V(10, 4.2, 25.5), "#ffe68a", 8);
      var g0 = gather.k, r0 = g.rotation.y, want = Math.atan2(10 - g.position.x, 26 - g.position.z);
      return tw(1.0, function (k) { gather.k = C.lerp(g0, i / 10, k); g.rotation.y = C.lerp(r0, want, k); if (i === 10) gather.dance = k; }).then(function () { g.userData.mode = "calm"; });
    },
    reset: function () { gather.k = 0; gather.dance = 0; guards.forEach(function (g) { g.rotation.y = g.userData.face0; g.userData.mode = "idle"; g.visible = true; g.scale.setScalar(1); }); },
    done: function () { gather.k = 1; gather.dance = 1; guards.forEach(function (g) { g.rotation.y = Math.atan2(10 - g.position.x, 26 - g.position.z); g.userData.mode = "calm"; }); },
  });

  // ======================================================================== C. untying the giant knot
  var stC = K.stage(W, {
    at: [0, -12.5], face: [KX, 5, KZ], cam: [1.2, 5.6, -10.5, KX, 5.8, KZ],
    choose: K.knotChoose(knot, 1),
    begin: function () { big.children.forEach(function (c) { c.material.opacity = 0.05; }); return wait(0.3); },
    target: function () { var L = knot.next(); return L ? K.worldPos(L.g) : V(KX, 6, KZ); },
    hit: function (i) {
      var L = knot.next(), g = guards[i - 1], Ba = GAME.M.baku;
      var p = L ? knot.untie(L) : wait(0.5);
      // and Baku slurps a guard, every time
      AUDIO.sfx("slurp"); Ba.userData.mode = "slurp";
      var g0 = g.position.clone(), bp = K.worldPos(Ba);
      var q = tw(0.9, function (k) { g.position.lerpVectors(g0, bp, k * k); g.scale.set(1 - k * 0.9, 1 + k * 1.5, 1 - k * 0.9); }).then(function () { g.visible = false; Ba.userData.mode = "idle"; C.burst(scene, bp, { color: "#a8a8b8", n: 20, speed: 2 }); });
      bigS.v = 1 - i * 0.09;
      return Promise.all([p, q]).then(function () {
        if (i === 10) { AUDIO.sfx("fanfare"); big.visible = false; strings.visible = false; tree.visible = true; C.burst(scene, V(KX, 6, KZ), { color: "#ffe68a", n: 260, speed: 16, life: 2 }); }
      });
    },
    reset: function () { knot.reset(); big.visible = true; big.children.forEach(function (c) { c.material.opacity = 0.55; }); bigS.v = 1; strings.visible = true; tree.visible = false; },
    done: function () { knot.finish(); big.visible = false; strings.visible = false; tree.visible = true; guards.forEach(function (g) { g.visible = false; }); },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: -2, z: 28, face: Math.PI };
  W.letterSpots = [[-18, 24], [14, 14], [-14, -16], [16, -28], [-2, 6]];
  W.hatSpot = [-26, 9];   // the pizza hat, by the hat store
  W.setStage = function (s) { mom.visible = rach.visible = s < 2; };
  W.objs = { crowd: crowd, gather: gather, knot: knot, big: big, tree: tree, guards: guards, strings: strings, mom: mom, rach: rach, KX: KX, KZ: KZ, viking: viking, mam: mam };
  return W;
});

// ============================================================================ the knot unravels; Mom meets Kuromi; Katie starts to fade
(function () {
  var C = CORE, V = KIT.V;
  function Kk() { return KIT.get("kierland"); }
  CINE.def("knot", function (h) {
    var M = h.M, E = h.env("kierland");
    return [
      { env: E, dur: 7.5, start: function () { var O = Kk().objs; O.big.visible = true; O.tree.visible = false; O.strings.visible = true; h.actors(Kk().scene, 0, 0, -14, Math.PI, "cast", ["manya", "katie", "lionblaze"]); },
        update: function (k) { var O = Kk().objs; if (k > 0.4 && !this._b) { this._b = 1; O.big.visible = false; O.strings.visible = false; O.tree.visible = true; AUDIO.sfx("fanfare"); for (var q = 0; q < 6; q++) C.burst(Kk().scene, V(C.rand(-6, 6), C.rand(4, 14), -24 + C.rand(-4, 4)), { color: ["#ffd36b", "#9ad8ff", "#ff9ad0"][q % 3], n: 120, speed: 14, life: 2 }); } },
        cam: h.cm([6, 3, -6], [4, 4, -7], [0, 7, -24]) },
      { env: E, dur: 7.5, start: function () { var O = Kk().objs; O.viking.visible = true; O.mam.visible = true; }, update: function (k) { var O = Kk().objs; O.viking.scale.setScalar(Math.max(0.01, 1 - k)); O.mam.scale.setScalar(Math.max(0.01, 1 - k * 1.2)); }, end: function () { var O = Kk().objs; O.viking.visible = false; O.mam.visible = false; }, cam: h.cm([4, 6, 30], [0, 5, 28], [4, 1.5, 16]) },
      { env: E, dur: 7.5, start: function () { var O = Kk().objs; O.mom.visible = true; O.mom.position.set(-4, 0, 9); O.mom.rotation.y = Math.PI * 0.9; h.actors(Kk().scene, -3, 0, 7, 0, "idle", []); h.put("kuromi", Kk().scene, -3.6, 0, 7.6, 0.3, "idle"); },
        cam: h.cm([-1, 1.6, 4.4], [-1.6, 1.5, 4.8], [-3.8, 0.9, 8.2]) },
      { env: E, dur: 8, start: function () { M.kuromi.userData.mode = "sulk"; }, cam: h.cm([-4.6, 1.1, 6.4], [-4.4, 1.0, 6.6], [-3.6, 0.8, 7.6]) },
      { env: E, dur: 7.5, start: function () { var O = Kk().objs; O.mom.userData.mode = "sit"; M.kuromi.userData.mode = "happy"; }, update: function (k) { Kk().objs.mom.position.y = -0.4; }, end: function () { var O = Kk().objs; O.mom.position.y = 0; O.mom.userData.mode = "idle"; }, cam: h.cm([-2, 2.2, 3.8], [-2.5, 2, 4.4], [-3.8, 0.9, 8.6]) },
      { env: E, dur: 8, look: { bloom: 0.5, vig: 0.42 }, start: function () { h.actors(Kk().scene, 14, 0, -32, 0, "idle", ["katie", "manya"]); M.katie.position.set(14, 0, -33.4); M.katie.rotation.y = 0; M.manya.position.set(15, 0, -32.6); },
        update: function (k) { var f = 0.5 + 0.5 * Math.cos(k * 18); M.katie.traverse(function (x) { if (x.isMesh) { x.material.transparent = true; x.material.opacity = 0.35 + f * 0.65; } }); },
        end: function () { M.katie.traverse(function (x) { if (x.isMesh) { x.material.opacity = 1; x.material.transparent = false; } }); },
        cam: h.cm([14.6, 1.6, -30.4], [14.4, 1.5, -30.8], [14, 1.2, -33.4]) },
    ];
  }, ["tangled", "show", "home", "home", "home", "goodbye"]);
})();
