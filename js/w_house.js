// ============================================================================
//  LEVEL 5 — ISLA'S HOUSE (Parts 6 and 7)
//  A dollhouse of Isla's house on the cul-de-sac: the living room (settee,
//  credenza, Grandma's crocheted blanket), the kitchen, Isla's bedroom with the
//  sock drawer, and the front yard with the forsythia bush (or a palm tree).
//    A. The Living Room Goes Wobbly: turn each wobbled thing back.
//    B. The Words Come Off the Page: catch the flying words.
//    C. Soup for Breakfast: fish everything out of Shoe-mi's soup.
//  Also the set for many cutscenes (the intro, the night window, Thanksgiving,
//  the Evil Club, and the morning of December 8th).
// ============================================================================
KIT.register("house", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("house"), r = C.rng(55);
  var B0 = W.B0 = K.base({
    fog: "#f0e4d0", fogNear: 70, fogFar: 180,
    sky: { top: "#4a8ae8", mid: "#bcdcff", bot: "#f8e8d0", sunDir: V(0.4, 0.5, -0.6), sun: "#fff3c4", sunSize: 1 },
    env: ["#bcdcff", "#f8e8d0", "#a89070"],
    light: { sky: "#fff4e0", ground: "#a89070", hemi: 0.6, sun: "#fff0d4", sunI: 1.0, sunPos: V(-12, 40, 25), shadowR: 34 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.3, vig: 0.3 };
  // Two stories. Downstairs (y = 0): the living room and the kitchen. Upstairs
  // (y = 3.6, over the left wing): Isla's bedroom and the playroom, reached by
  // the staircase along the living room's left wall.
  var U = 3.6, BX = -18.5, PX = -11.5;
  W.heightAt = function (x, z) {
    if (x < -8 && z < 2.2) return U;                                   // upstairs
    if (x >= -8 && x < -5.6 && z < -5) return U;                       // the landing
    if (x >= -8 && x < -5.6 && z <= 3.4) return C.clamp((3.4 - z) / 8.4, 0, 1) * U;   // the stairs
    return 0;
  };
  W.walkable = function (x, z) {
    if (x < -8 && z < 2.2) return x > -21.4 && z > -7.4 && z < 1.9;
    if (x < -8) return z > 2.6 && z < 15 && x > -21.4;                 // the front yard, in front of the garage
    return x > -8.2 && x < 15.4 && z > -7.4 && z < 15;
  };
  var ground = W.ground = mesh(new T.PlaneGeometry(240, 240), std("#6a9a4a", { r: 1 }), 0, -0.12, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  var upFloor = mesh(new T.PlaneGeometry(14, 10.4), new T.MeshBasicMaterial({ visible: false }), -15, U + 0.01, -2.9); upFloor.rotation.x = -Math.PI / 2; scene.add(upFloor);
  var stairHit = mesh(new T.PlaneGeometry(2.4, 12), new T.MeshBasicMaterial({ visible: false }), -6.8, U / 2, -2); stairHit.rotation.x = -Math.PI / 2 + Math.atan2(U, 8.4); scene.add(stairHit);
  W.floors = [upFloor, stairHit, ground];
  var B = K.Batch({ r: 0.85 });
  // ---- the left wing: two stories. The ground floor is the garage (closed); upstairs is open, like a dollhouse
  B.add(new T.BoxGeometry(14, U, 10.4), V(-15, U / 2 - 0.05, -2.9), null, 1, "#e8d4b0");
  B.add(new T.BoxGeometry(5, 2.6, 0.1), V(-17, 1.3, 2.32), null, 1, "#c8c0b0");   // garage door
  for (var gi = 0; gi < 5; gi++) B.add(new T.BoxGeometry(5, 0.05, 0.12), V(-17, 0.3 + gi * 0.5, 2.36), null, 1, "#b0a898");
  B.add(new T.BoxGeometry(1.2, 2.2, 0.1), V(-11, 1.1, 2.32), null, 1, "#7a4a2a");   // the front door
  B.add(new T.BoxGeometry(14.2, 0.25, 10.6), V(-15, U - 0.125, -2.9), null, 1, "#9a7a5a");
  for (gi = 0; gi < 12; gi++) B.add(new T.BoxGeometry(0.08, 0.7, 0.08), V(-21.6 + gi * 1.2, U + 0.35, 2.05), null, 1, "#f4f0e8");   // railing
  B.add(new T.BoxGeometry(14, 0.08, 0.1), V(-15, U + 0.72, 2.05), null, 1, "#f4f0e8");
  for (var ti = 0; ti < 6; ti++) for (var tj = 0; tj < 9; tj++) { B.add(new T.BoxGeometry(1.15, 0.04, 1.12), V(-21.4 + ti * 1.17, U + 0.01, -7.4 + tj * 1.15), null, 1, (ti + tj) % 2 ? "#c8a8d8" : "#bc9ccc"); B.add(new T.BoxGeometry(1.15, 0.04, 1.12), V(-14.4 + ti * 1.17, U + 0.01, -7.4 + tj * 1.15), null, 1, (ti + tj) % 2 ? "#a8d8c8" : "#9cccbc"); }
  B.add(new T.BoxGeometry(0.3, 3, 6), V(-15, U + 1.5, -5), null, 1, "#e8dcf4");   // wall between bedroom and playroom
  // ---- Isla's bedroom back wall, built around a big window
  B.add(new T.BoxGeometry(7, 1.1, 0.3), V(BX, U + 0.55, -8), null, 1, "#e8dcf4"); B.add(new T.BoxGeometry(7, 0.6, 0.3), V(BX, U + 3.1, -8), null, 1, "#e8dcf4");
  B.add(new T.BoxGeometry(1.6, 1.7, 0.3), V(BX - 2.7, U + 1.95, -8), null, 1, "#e8dcf4"); B.add(new T.BoxGeometry(1.6, 1.7, 0.3), V(BX + 2.7, U + 1.95, -8), null, 1, "#e8dcf4");
  B.add(new T.BoxGeometry(3.8, 0.12, 0.4), V(BX, U + 1.1, -7.9), null, 1, "#ffffff");
  B.add(new T.BoxGeometry(7, 3.4, 0.3), V(PX, U + 1.7, -8), null, 1, "#fff0c8");
  B.add(new T.BoxGeometry(0.3, 3.4, 10.2), V(-22, U + 1.7, -2.9), null, 1, "#e8dcf4");
  K.box(W, -15, -5, 0.6, 6);
  // bedroom: bed, desk, the sock drawer (a dresser), a nightstand
  B.add(new T.BoxGeometry(2, 0.5, 3.2), V(-20.6, U + 0.3, -5.6), null, 1, "#f0e8f8"); B.add(new T.BoxGeometry(2, 0.3, 3.2), V(-20.6, U + 0.65, -5.6), null, 1, "#8ad0a0"); B.add(new T.BoxGeometry(1.4, 0.25, 0.6), V(-20.6, U + 0.9, -6.8), null, 1, "#ffffff");
  K.box(W, -20.6, -5.6, 2, 3.2);
  B.add(new T.BoxGeometry(2, 0.08, 0.9), V(-16.4, U + 0.8, -6.8), null, 1, "#c89a6a"); [[-17.3, -7.2], [-15.5, -7.2], [-17.3, -6.4], [-15.5, -6.4]].forEach(function (p) { B.add(new T.BoxGeometry(0.08, 0.8, 0.08), V(p[0], U + 0.4, p[1]), null, 1, "#c89a6a"); }); K.box(W, -16.4, -6.8, 2, 0.9);
  B.add(new T.BoxGeometry(1.6, 1.2, 0.7), V(BX, U + 0.6, -7.4), null, 1, "#e0b880"); [0.35, 0.75].forEach(function (y) { B.add(new T.BoxGeometry(1.4, 0.32, 0.05), V(BX, U + y, -7.02), null, 1, "#d0a870"); });
  B.add(new T.BoxGeometry(0.6, 0.6, 0.6), V(-21.2, U + 0.3, -7.1), null, 1, "#e0b880");
  // the playroom: a toy tractor, beanbags, a toy castle, stuffed animals, paper butterflies in the window
  [["#ff7a8a", -13.6, -6.4], ["#7ac8ff", -12.2, -6.6], ["#ffd84a", -9.4, -5.8]].forEach(function (b) { B.add(new T.SphereGeometry(0.55, 14, 10), V(b[1], U + 0.35, b[2]), null, [1, 0.6, 1], b[0]); K.round(W, b[1], b[2], 0.55); });
  B.add(new T.BoxGeometry(0.7, 0.35, 0.45), V(-10, U + 0.25, -2.4), null, 1, "#3a9a3a"); [[-10.25, -2.6], [-9.75, -2.6], [-10.25, -2.2], [-9.75, -2.2]].forEach(function (w) { B.add(new T.CylinderGeometry(0.12, 0.12, 0.08, 12), V(w[0], U + 0.12, w[1]), [Math.PI / 2, 0, 0], 1, "#2a2a2a"); });
  B.add(new T.BoxGeometry(1.4, 0.8, 1.0), V(-13.4, U + 0.4, -2), null, 1, "#c8c0e8"); [[-14, -1.6], [-12.8, -1.6], [-14, -2.4], [-12.8, -2.4]].forEach(function (t) { B.add(new T.CylinderGeometry(0.18, 0.18, 1.2, 10), V(t[0], U + 0.6, t[1]), null, 1, "#b8b0e0"); B.add(new T.ConeGeometry(0.24, 0.4, 10), V(t[0], U + 1.4, t[1]), null, 1, "#e85a8a"); }); K.box(W, -13.4, -2, 1.6, 1.2);
  B.add(new T.SphereGeometry(0.3, 12, 10), V(-9.2, U + 0.3, -7.2), null, 1, "#a8784a"); B.add(new T.SphereGeometry(0.2, 12, 10), V(-9.2, U + 0.7, -7.2), null, 1, "#a8784a");
  B.add(new T.BoxGeometry(3, 0.04, 2.4), V(PX, U + 0.03, -3.6), null, 1, "#ffcf6a");   // a sunny rug
  // ---- the staircase up the left wall of the living room, and the landing
  for (gi = 0; gi < 12; gi++) { var sz = 3.4 - gi * 0.7, sy = (gi + 1) * U / 12; B.add(new T.BoxGeometry(2.4, sy, 0.72), V(-6.8, sy / 2, sz - 0.35), null, 1, gi % 2 ? "#b8885a" : "#a87a4e"); }
  B.add(new T.BoxGeometry(2.4, U, 2.4), V(-6.8, U / 2, -6.2), null, 1, "#a87a4e");
  B.add(new T.BoxGeometry(0.08, 0.08, 9), V(-5.55, U * 0.55 + 0.9, -1), [Math.atan2(U, 8.4), 0, 0], 1, "#f4f0e8");   // banister
  // ---- downstairs: the living room and the kitchen
  K.room(B, null, { x: -2, z: -2, w: 12, d: 12, floor: "#a87a4e", floor2: "#9c6e44", wall: "#f2e6d0", left: false, right: false });
  K.room(B, W, { x: 10, z: -2, w: 12, d: 12, floor: "#e8e0d0", floor2: "#d8d0c0", wall: "#f8f0dc", left: false });
  K.box(W, -2, -8, 12, 0.6);
  B.add(new T.BoxGeometry(0.3, 3.4, 7), V(4, 1.7, -4.5), null, 1, "#f2e6d0"); K.box(W, 4, -4.5, 0.6, 7);
  // living room: settee with Grandma's blanket, the credenza, a TV, the rug, holiday lights
  B.add(new T.BoxGeometry(3.4, 0.5, 1.1), V(-1, 0.35, 1.2), null, 1, "#6a8ac8"); B.add(new T.BoxGeometry(3.4, 0.8, 0.3), V(-1, 0.8, 1.7), null, 1, "#5a7ab8");
  B.add(new T.BoxGeometry(0.3, 0.7, 1.1), V(-2.6, 0.5, 1.2), null, 1, "#5a7ab8"); B.add(new T.BoxGeometry(0.3, 0.7, 1.1), V(0.6, 0.5, 1.2), null, 1, "#5a7ab8");
  for (var i = 0; i < 6; i++) B.add(new T.BoxGeometry(0.5, 0.06, 1.2), V(-2.2 + i * 0.5, 0.62, 1.1), null, 1, ["#c83a3a", "#3a9a4a"][i % 2]);   // the crocheted blanket
  K.box(W, -1, 1.3, 3.6, 1.3);
  K.rug(B, -1, -2.5, 5, 3.4, "#c87a4a", "#e0a070");
  B.add(new T.BoxGeometry(3, 0.9, 0.7), V(-3.4, 0.45, -7.4), null, 1, "#7a4a2a"); K.box(W, -3.4, -7.4, 3, 0.8);   // the credenza
  B.add(new T.BoxGeometry(2.4, 0.7, 0.5), V(1.6, 0.35, -7.5), null, 1, "#3a3a40"); B.add(new T.BoxGeometry(2.6, 1.5, 0.12), V(1.6, 1.5, -7.55), null, 1, "#1a1a1e"); K.box(W, 1.6, -7.5, 2.6, 0.7);
  // kitchen: counters, the stove, the fridge, the table
  B.add(new T.BoxGeometry(8, 0.95, 0.9), V(10, 0.47, -7.3), null, 1, "#f4f0e8"); B.add(new T.BoxGeometry(8, 0.08, 1), V(10, 0.98, -7.3), null, 1, "#5a5a60"); K.box(W, 10, -7.3, 8, 1);
  B.add(new T.BoxGeometry(1.2, 2.2, 0.9), V(14.6, 1.1, -7.3), null, 1, "#e8ecf0");
  B.add(new T.BoxGeometry(1.3, 0.04, 0.8), V(8.5, 1.03, -7.3), null, 1, "#1a1a1e");
  K.table(B, W, 10, -1.5, 3, 1.6, 0.8, "#b8885a"); [[8.8, -0.4, Math.PI], [11.2, -0.4, Math.PI], [8.8, -2.6, 0], [11.2, -2.6, 0]].forEach(function (c) { K.chair(B, c[0], c[1], c[2], "#9a6a42"); });
  // the front yard: lawn, path, mailbox, fence, and the street with the neighbors' houses
  B.add(new T.BoxGeometry(46, 0.06, 0.2), V(-3, 0.03, 15.3), null, 1, "#d8d0c0");
  for (i = 0; i < 4; i++) B.add(new T.BoxGeometry(1.2, 0.05, 1.2), V(-4, 0.03, 5.5 + i * 2.4), null, 1, "#d8c8b0");
  B.add(new T.BoxGeometry(60, 0.04, 6), V(-3, 0.02, 19), null, 1, "#4a4a50");
  for (i = 0; i < 18; i++) B.add(new T.BoxGeometry(0.12, 1, 0.12), V(-19 + i * 1.9, 0.5, 4.6), null, 1, "#f4f0e8");
  B.add(new T.BoxGeometry(34, 0.08, 0.06), V(-3, 0.85, 4.6), null, 1, "#f4f0e8");
  B.add(new T.BoxGeometry(0.15, 1.1, 0.15), V(1, 0.55, 14), null, 1, "#5a5a5a"); B.add(new T.BoxGeometry(0.5, 0.35, 0.3), V(1, 1.2, 14), null, 1, "#3a5aa8");
  [[-18, 28, "#e8c8a0", "#8a4a3a"], [-4, 30, "#f0e0c8", "#5a6a8a"], [10, 28, "#d8e0e8", "#7a3a3a"]].forEach(function (h) {
    B.add(new T.BoxGeometry(9, 4, 6), V(h[0], 2, h[1]), null, 1, h[2]);
    B.add(new T.ConeGeometry(7, 3, 4), V(h[0], 5.5, h[1]), [0, Math.PI / 4, 0], [1, 1, 0.7], h[3]);
  });
  K.addPalm(B, -26, 0, 26, 1.2, r); K.addPalm(B, 20, 0, 25, 1.1, r);
  B.add(new T.SphereGeometry(4, 20, 14), V(0, -0.2, -60), null, [14, 4, 4], "#c8a078");   // Camelback mountains, far away
  scene.add(B.build());
  var gr = C.grass({ n: 2600, x0: -20, x1: 14, z0: 5, z1: 15, colors: ["#6aaa4a", "#5a9a3e", "#7ab852"], h: 0.4, seed: 8, inside: function (x, z) { return Math.abs(x + 4) > 0.8; } }); scene.add(gr);
  // the forsythia bush by the mailbox (it becomes a palm tree on the strange Saturday)
  var bush = new T.Group(); bush.position.set(2.6, 0, 13.6); scene.add(bush); K.round(W, 2.6, 13.6, 0.9);
  for (i = 0; i < 9; i++) { var a = i / 9 * 6.28; var st = mesh(new T.CylinderGeometry(0.02, 0.04, 1.6, 4), std("#7a5a3a"), Math.cos(a) * 0.2, 0.7, Math.sin(a) * 0.2); st.rotation.set(Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4); bush.add(st); }
  var palm = new T.Group(); palm.position.copy(bush.position); scene.add(palm); var PB = K.Batch({ r: 0.8 }); K.addPalm(PB, 0, 0, 0, 0.55, r); palm.add(PB.build()); palm.visible = false;
  // the snow patch on the lawn (the very first strange thing)
  var snowPatch = mesh(new T.CircleGeometry(1.4, 28), std("#ffffff", { r: 0.9 }), -9, 0.05, 10); snowPatch.rotation.x = -Math.PI / 2; scene.add(snowPatch); snowPatch.visible = false;
  var flakes = C.field({ n: 60, r: 1.4, y0: 0, y1: 6, size: 0.18, color: "#ffffff", vy: -0.6, wander: 0.15 }); flakes.position.set(-9, 0, 10); scene.add(flakes); K.tickable(W, flakes); flakes.visible = false;
  // the juniper wreath on the front window, brass candlesticks, holiday lights
  var wreath = mesh(new T.TorusGeometry(0.4, 0.12, 8, 20), std("#2a6a3a"), -1, 2.3, -7.8); scene.add(wreath);
  var candle = mesh(new T.CylinderGeometry(0.06, 0.1, 0.4, 10), std("#d8a83a", { m: 0.8, r: 0.25 }), -4.6, 1.1, -7.4); scene.add(candle);
  var angel = mesh(new T.ConeGeometry(0.12, 0.35, 10), std("#f4f0e8", { r: 0.3 }), -3.4, 1.08, -7.4); scene.add(angel);
  var bowl = mesh(new T.SphereGeometry(0.2, 12, 8, 0, 6.28, 0, 1.6), std("#2a6ad8", { r: 0.1, m: 0.3 }), -2.4, 1.0, -7.4); scene.add(bowl);
  var lights = [];
  for (i = 0; i < 14; i++) { var lb = C.glowSprite(["#ff5a5a", "#5aff7a", "#ffd84a", "#5ab8ff"][i % 4], 0.5, 0.9); lb.position.set(-5.5 + i * 0.7, 3.0 + Math.sin(i) * 0.1, -7.7); scene.add(lb); lights.push(lb); }
  // the people of the house (they can't see Kuromi, mostly)
  var mom = TEAM.buildPerson({ hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a", scale: 1.2 });
  var dad = TEAM.buildPerson({ hair: "messy", hairColor: "#4a3020", top: "#3a6a9a", glasses: "#2a2a2a", eyes: "#4a3a2a", scale: 1.25 });
  mom.position.set(9, 0, -5.8); mom.rotation.y = Math.PI; dad.position.set(-1, 0.25, 1.25); dad.rotation.y = Math.PI;
  scene.add(mom); scene.add(dad);
  W.ticks.push(function (t, dt) { CAST.animate(mom, dt); CAST.animate(dad, dt); lights.forEach(function (l, k) { l.material.opacity = 0.6 + Math.sin(t * 3 + k) * 0.35; }); });
  // night: the web of threads in the sky, and the Tangler at its middle
  var web = new T.Group(); web.position.set(-10, 34, -70); scene.add(web); web.visible = false;
  var WC = ["#ffd36b", "#c8d8ff", "#9ad8ff", "#ff9ad0", "#a8ff9a"];
  for (i = 0; i < 16; i++) { var aa = i / 16 * Math.PI * 2; web.add(C.thread([V(0, 0, 0), V(Math.cos(aa) * 30, Math.sin(aa) * 18, 0), V(Math.cos(aa + 0.2) * 70, Math.sin(aa + 0.2) * 40, 5)], WC[i % 5], { r: 0.12, op: 0.6 })); }
  for (var ring = 1; ring <= 5; ring++) { var pts = []; for (i = 0; i <= 32; i++) { var a2 = i / 32 * Math.PI * 2; pts.push(V(Math.cos(a2) * ring * 9, Math.sin(a2) * ring * 5.5, 0)); } web.add(C.thread(pts, WC[ring % 5], { r: 0.08, op: 0.45, closed: true })); }
  var tangler = CAST.buildTangler(); tangler.scale.setScalar(4.5); tangler.position.set(0, -8, 2); web.add(tangler);
  W.ticks.push(function (t, dt) { if (web.visible) { CAST.animate(tangler, dt); web.rotation.z = Math.sin(t * 0.1) * 0.03; } });

  // ---- the times of day
  var TIMES = {
    day: { top: "#4a8ae8", mid: "#bcdcff", bot: "#f8e8d0", stars: 0, hemi: 0.6, sunI: 1.0, sunC: "#fff0d4", fog: "#f0e4d0", sunSize: 1, lamps: 0 },
    morning: { top: "#6a9ae0", mid: "#ffd8b0", bot: "#ffe8c8", stars: 0, hemi: 0.6, sunI: 0.95, sunC: "#ffd8a8", fog: "#f8e0c8", sunSize: 1.2, lamps: 0.3 },
    evening: { top: "#2a2a6a", mid: "#e88a6a", bot: "#ffc890", stars: 0.3, hemi: 0.45, sunI: 0.6, sunC: "#ffa868", fog: "#c88a7a", sunSize: 1.6, lamps: 1.2 },
    night: { top: "#04061a", mid: "#141a44", bot: "#2a2a4a", stars: 1.3, hemi: 0.3, sunI: 0.35, sunC: "#8aa0e8", fog: "#141a3a", sunSize: 0, lamps: 1.6 },
  };
  var lamp1 = new T.PointLight("#ffc880", 0, 14, 2); lamp1.position.set(-1, 2.8, -2); scene.add(lamp1);
  var lamp2 = new T.PointLight("#ffd8a0", 0, 12, 2); lamp2.position.set(-15, U + 2.6, -3); scene.add(lamp2);
  var lamp3 = new T.PointLight("#ffe0b0", 0, 12, 2); lamp3.position.set(10, 2.8, -3); scene.add(lamp3);
  W.lamps = [lamp1, lamp2, lamp3];
  W.vivOverride = 1;
  W.vivid.add(scene);
  function setTime(n) { K.retime(W, TIMES[n]); web.visible = n === "night"; }

  // ======================================================================== A. the living room goes wobbly
  // ten things, each with a strange version and a normal version
  function pair(x, y, z, strange, normal) { var g = new T.Group(); g.position.set(x, y, z); scene.add(g); strange.forEach(function (o) { g.add(o); }); var n = new T.Group(); normal.forEach(function (o) { n.add(o); }); g.add(n); return { g: g, s: strange, n: n }; }
  function tv(draw) { var t = C.canvasTex(256, 160, draw); var m = new T.Mesh(new T.PlaneGeometry(2.3, 1.3), new T.MeshBasicMaterial({ map: t })); return m; }
  var TVJ = tv(function (g, w, h) { g.fillStyle = "#6a9a4a"; g.fillRect(0, 0, w, h); g.fillStyle = "#c8c8d0"; g.fillRect(40, 60, 30, 60); g.fillRect(180, 60, 30, 60); g.strokeStyle = "#8a5a2a"; g.lineWidth = 6; g.beginPath(); g.moveTo(70, 80); g.lineTo(170, 70); g.moveTo(180, 80); g.lineTo(90, 74); g.stroke(); g.fillStyle = "#fff"; g.font = "bold 22px sans-serif"; g.fillText("JOUST! Gloucester 7", 30, 30); });
  var TVF = tv(function (g, w, h) {   // the Great British Bake Off: a white tent, bunting, and a cake
    g.fillStyle = "#bfe4f8"; g.fillRect(0, 0, w, h); g.fillStyle = "#7ac06a"; g.fillRect(0, 118, w, 42);
    g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(30, 118); g.lineTo(128, 50); g.lineTo(226, 118); g.fill();
    var bc = ["#e84a6a", "#4a9ae8", "#f0c040", "#5ac06a"]; for (var b = 0; b < 9; b++) { g.fillStyle = bc[b % 4]; g.beginPath(); g.moveTo(40 + b * 20, 60 + Math.abs(b - 4) * 6); g.lineTo(50 + b * 20, 60 + Math.abs(b - 4) * 6); g.lineTo(45 + b * 20, 72 + Math.abs(b - 4) * 6); g.fill(); }
    g.fillStyle = "#f4d8a8"; g.fillRect(100, 92, 56, 26); g.fillStyle = "#ff8ab8"; g.fillRect(100, 88, 56, 8); g.fillStyle = "#e84a4a"; g.beginPath(); g.arc(128, 84, 6, 0, 7); g.fill();
    g.fillStyle = "#2a2a4a"; g.font = "bold 18px sans-serif"; g.fillText("The Great British Bake Off", 14, 26); });
  var items = [];
  function photo(col, txt) { var m = K.sign(txt, { w: 0.5, tw: 256, th: 320, size: 60, bg: col, color: "#2a1a10" }); return m; }
  items.push(pair(1.6, 1.5, -7.47, [TVJ], [TVF]));
  items.push(pair(10, 0.95, -1.5, [mesh(new T.SphereGeometry(0.35, 14, 10), std("#c88a4a")), C.put(new T.Group(), mesh(new T.CylinderGeometry(0.5, 0.5, 0.04, 20), std("#e8c840", { m: 0.8 })))], [mesh(new T.BoxGeometry(0.8, 0.22, 0.55), std("#d8602a"))]));
  items.push(pair(-4.8, 1.1, -7.4, [mesh(new T.CylinderGeometry(0.1, 0.13, 0.4, 10), std("#8a6a3a", { m: 0.6 })), C.glowSprite("#ffb050", 0.7, 0.9)], [mesh(new T.ConeGeometry(0.22, 0.3, 14, 1, true), std("#f0e0c0")), C.glowSprite("#fff0c0", 0.6, 0.6)]));
  ["#8a6a4a", "#e8f0f8", "#d8b890"].forEach(function (c, k) { items.push(pair(-4.2 + k * 0.9, 1.25, -7.25, [photo(["#a8784a", "#f0f8ff", "#e8c8a0"][k], ["cave\nfamily", "penguins", "Victorian\nfamily"][k])], [photo("#fff8e8", "Isla\n& Mom\n& Dad")])); });
  items.push(pair(-1, 2.3, -7.75, [mesh(new T.TorusGeometry(0.4, 0.12, 8, 20), std("#c83030"))], [mesh(new T.TorusGeometry(0.4, 0.12, 8, 20), std("#2a6a3a"))]));
  items.push(pair(3.4, 2.2, -7.75, [mesh(new T.BoxGeometry(0.5, 0.6, 0.1), std("#8a6a4a"))], [mesh(new T.CylinderGeometry(0.28, 0.28, 0.06, 20), std("#f4f0e8"))]));   // a sundial clock, then the kitchen clock
  items.push(pair(12.5, 1.2, -7.3, [mesh(new T.CylinderGeometry(0.25, 0.3, 0.5, 12), std("#6a4a2a"))], [mesh(new T.BoxGeometry(0.5, 0.35, 0.4), std("#c8c8d0", { m: 0.6 }))]));   // a butter churn, then the toaster
  items.push(pair(-1, 0.05, -3, [], []));   // the tenth: Baku slurps the wobble out of the air
  items[3].n.children[0].rotation.y = 0;
  var WOBNAMES = ["The joust turns back into the Great British Bake Off", "The pheasant turns back into lasagna", "The kerosene lantern is a lamp again", "The cavemen turn back into Isla's family", "The penguins turn back into Isla's family", "The Victorians turn back into Isla's family", "The holly turns back into juniper", "The sundial is a clock again", "The butter churn is a toaster again", "SLURP! Baku eats the wobbly feeling"];
  var wobble = { v: 0 };
  function setItem(it, normal) { it.s.forEach(function (o) { o.visible = !normal; }); it.n.visible = normal; }
  W.ticks.push(function (t) { items.forEach(function (it, k) { if (!it.n.visible || wobble.v > 0.5) it.g.rotation.z = Math.sin(t * 3 + k) * 0.06 * wobble.v; else it.g.rotation.z = 0; }); });
  var ripple = mesh(new T.SphereGeometry(5, 24, 16), new T.MeshBasicMaterial({ color: "#9ad8ff", transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.BackSide }), -1, 1.5, -3); scene.add(ripple);
  var stA = K.stage(W, {
    at: [0, -1.5], face: [-0.5, 1.2, -7.5], cam: [0.4, 5.8, 6.6, -0.6, 0.8, -5.4],
    target: function (i) { return items[i].g.position.clone(); },
    begin: function () { wobble.v = 1; return wait(0.3); },
    hit: function (i) {
      var it = items[i - 1]; AUDIO.sfx(i === 10 ? "slurp" : "pop");
      K.flashLabel(scene, WOBNAMES[i - 1], it.g.position.clone().add(V(0, 1.4, 0.6)), "#fff4c8", 6);
      if (i === 10) { var M = GAME.M; M.baku.userData.mode = "slurp"; ripple.material.opacity = 0.4; return tw(1.4, function (k) { ripple.scale.setScalar(1 - k * 0.95); ripple.material.opacity = 0.4 * (1 - k); wobble.v = 1 - k; }).then(function () { M.baku.userData.mode = "idle"; ripple.scale.setScalar(1); }); }
      setItem(it, true); C.burst(scene, it.g.position, { color: "#9ad8ff", n: 40, speed: 5 });
      return wait(0.5);
    },
    reset: function () { items.forEach(function (it) { setItem(it, false); }); wobble.v = 0; },
    done: function () { items.forEach(function (it) { setItem(it, true); }); wobble.v = 0; },
  });

  // ======================================================================== B. the words come off the page
  var notebook = new T.Group(); notebook.position.set(-16.4, U + 0.86, -6.8); scene.add(notebook);
  notebook.add(mesh(new T.BoxGeometry(0.6, 0.04, 0.45), std("#f8f4ea")));
  notebook.add(mesh(new T.BoxGeometry(0.62, 0.02, 0.47), std("#5a3ab0"), 0, -0.03, 0));
  var nbGlow = C.glowSprite("#e8f0ff", 1.6, 0); nbGlow.position.y = 0.2; notebook.add(nbGlow);
  var tornado = new T.Group(); tornado.position.set(BX, U, -3.5); scene.add(tornado); tornado.visible = false;
  var TW = ["SHOE-MI", "GEORGE", "SOUP", "BEETLE", "DRAGON", "EVIL", "BOUNCED", "A SPOON!", "A SOCK!", "HEART OF GOLD", "TREMBLE", "WHEEE", "arachnid", "sensilla", "chitinous", "cerulean"];
  var flyers = TW.map(function (w, k) { var s = K.label(w, k % 3 ? "#e8f0ff" : "#ffe6a8", 1.8); s.material.depthTest = true; tornado.add(s); s.userData = { a: k * 0.7, y: 0.3 + (k % 8) * 0.35, rr: 0.6 + (k % 5) * 0.25 }; return s; });
  var spiral = []; for (i = 0; i <= 60; i++) { var a3 = i / 60 * Math.PI * 8; spiral.push(V(Math.cos(a3) * (0.4 + i / 60 * 1.5), i / 60 * 3.2, Math.sin(a3) * (0.4 + i / 60 * 1.5))); }
  var swirl = C.thread(spiral, "#c8d8ff", { r: 0.02, op: 0.7 }); tornado.add(swirl);
  var tz = { s: 1 };
  W.ticks.push(function (t) {
    if (!tornado.visible) return;
    swirl.rotation.y = t * 4; tornado.scale.setScalar(tz.s);
    flyers.forEach(function (f) { var u = f.userData; u.a += 0.05; f.position.set(Math.cos(u.a) * u.rr * 1.4, u.y + Math.sin(t * 2 + u.a) * 0.2, Math.sin(u.a) * u.rr * 1.4); });
    nbGlow.material.opacity = 0.5 + Math.sin(t * 4) * 0.3;
  });
  var stB = K.stage(W, {
    at: [-17, -0.6], face: [BX, U + 1.5, -3.5], cam: [-15.6, U + 4.6, 4.4, -18.2, U + 1.2, -4.6],
    target: function () { return tornado.position.clone().add(V(0, 1.6, 0)); },
    begin: function () { tornado.visible = true; tz.s = 1; AUDIO.sfx("whoosh"); return wait(0.4); },
    hit: function (i, word) {
      var from = tornado.position.clone().add(V(0, 1.6, 0)), to = notebook.position.clone().add(V(0, 0.1, 0));
      var w = K.label(GAME_LASTWORD.w || "word", "#ffe6a8", 2.2); w.position.copy(from); scene.add(w);
      AUDIO.sfx("pop");
      return tw(0.9, function (k) { w.position.lerpVectors(from, to, k); w.position.y += Math.sin(k * Math.PI) * 1.2; w.scale.set(2.2 * (1 - k * 0.8), 2.2 * 180 / 1024 * (1 - k * 0.8), 1); }).then(function () {
        scene.remove(w); C.burst(scene, to, { color: "#e8f0ff", n: 30, speed: 3 }); tz.s = 1 - i * 0.06;
        if (i === 10) { AUDIO.sfx("shatter"); C.burst(scene, from, { color: "#ffffff", n: 200, speed: 12 }); tornado.visible = false; }
      });
    },
    miss: function () { AUDIO.sfx("whoosh"); return tw(0.6, function (k) { tz.s += 0.002; }); },
    reset: function () { tornado.visible = false; },
    done: function () { tornado.visible = false; },
  });
  var GAME_LASTWORD = { w: "" };
  var hitB = stB.enc.hit; stB.enc.hit = function (i) { return hitB(i); };

  // ======================================================================== C. soup for breakfast
  var pot = new T.Group(); pot.position.set(8.5, 1.05, -7.2); scene.add(pot);
  pot.add(mesh(new T.CylinderGeometry(0.55, 0.45, 0.6, 20, 1, true), std("#8a8a90", { m: 0.7, r: 0.3, side: T.DoubleSide }), 0, 0.3, 0));
  var soup = mesh(new T.CircleGeometry(0.52, 20), std("#d8502a", { e: "#a02a10", ei: 0.2 }), 0, 0.5, 0); soup.rotation.x = -Math.PI / 2; pot.add(soup);
  var steam = C.field({ n: 20, r: 0.4, y0: 0.5, y1: 2.2, size: 0.6, color: "#ffffff", tex: C.smokeTex, normal: true, op: 0.4, vy: 0.5, wander: 0.2 }); pot.add(steam); K.tickable(W, steam);
  var SOUP = [["Dad's bifocals", function () { var g = new T.Group(); [-1, 1].forEach(function (s) { g.add(mesh(new T.TorusGeometry(0.1, 0.02, 6, 16), std("#2a2a2a"), s * 0.12, 0, 0)); }); return g; }],
    ["Mom's blue-and-white Japanese teapot", function () { var g = new T.Group(); g.add(mesh(new T.SphereGeometry(0.2, 14, 10), std("#3a6ad8"))); C.put(g, mesh(new T.CylinderGeometry(0.03, 0.05, 0.2, 8), std("#ffffff"), 0.22, 0.02, 0)).rotation.z = -1; return g; }],
    ["A pair of puffy winter mittens", function () { var g = new T.Group(); [-1, 1].forEach(function (s) { g.add(mesh(new T.SphereGeometry(0.13, 10, 8), std("#c83a5a"), s * 0.15, 0, 0)); }); return g; }],
    ["A long green strand of kelp", function () { var p = []; for (var k = 0; k < 8; k++) p.push(V(Math.sin(k) * 0.1, k * 0.09, 0)); return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p), 16, 0.03, 6), std("#3a8a3a")); }],
    ["An old printer cartridge", function () { return mesh(new T.BoxGeometry(0.3, 0.12, 0.18), std("#2a2a30")); }],
    ["A bottle of magnesium vitamins", function () { return mesh(new T.CylinderGeometry(0.08, 0.08, 0.25, 10), std("#f4f0e8")); }],
    ["A synthetic feather duster", function () { var g = new T.Group(); g.add(mesh(new T.CylinderGeometry(0.02, 0.02, 0.4, 6), std("#6a4a2a"))); g.add(mesh(new T.SphereGeometry(0.15, 10, 8), std("#ff7ac8"), 0, 0.25, 0)); return g; }],
    ["Three buttons", function () { var g = new T.Group(); for (var k = 0; k < 3; k++) g.add(mesh(new T.CylinderGeometry(0.06, 0.06, 0.02, 12), std(["#e8c840", "#3a8ac8", "#c83a3a"][k]), k * 0.15 - 0.15, 0, 0)); return g; }],
    ["A handful of granola", function () { var g = new T.Group(); for (var k = 0; k < 8; k++) g.add(mesh(new T.DodecahedronGeometry(0.04, 0), std("#c8904a"), Math.random() * 0.2, Math.random() * 0.1, Math.random() * 0.2)); return g; }],
    ["...and the beetle stays. ALL SOUP NEEDS A BEETLE.", function () { var g = new T.Group(); g.add(mesh(new T.SphereGeometry(0.09, 10, 8), std("#2a6a3a", { m: 0.5, r: 0.3 }))); return g; }]];
  var fished = [];
  var stC = K.stage(W, {
    at: [8.6, -4.4], face: [8.5, 1.2, -7.3], cam: [10.6, 4.2, 1.0, 8.6, 1.0, -7.4],
    target: function () { return pot.position.clone().add(V(0, 0.6, 0)); },
    hit: function (i) {
      var d = SOUP[i - 1], o = d[1](); o.traverse(function (x) { if (x.isMesh) x.castShadow = true; }); scene.add(o); fished.push(o);
      var from = pot.position.clone().add(V(0, 0.4, 0)), to = i === 10 ? from.clone() : V(10.6 + (i % 5) * 0.55, 1.1, -7.3 + Math.floor(i / 5) * 0.4);
      AUDIO.sfx(i === 10 ? "boing" : "splash");
      K.flashLabel(scene, d[0], from.clone().add(V(0, 1.6, 0)), "#fff4c8", 7);
      return tw(1.0, function (k) { o.position.lerpVectors(from, to, k); o.position.y += Math.sin(k * Math.PI) * 1.4; o.rotation.y = k * 6; }).then(function () { C.burst(scene, o.position, { color: "#ff9a5a", n: 25, speed: 3 }); if (i === 10) { scene.remove(o); } });
    },
    reset: function () { fished.forEach(function (o) { scene.remove(o); }); fished = []; },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: -1, z: 9, face: Math.PI };
  W.letterSpots = [[-19, 0.4], [-3, -4.5], [12, 2], [-12, 10], [7, 11]];
  W.hatSpot = [-10.6, -4.6];   // the golden headdress, in the playroom
  W.setStage = function (s) {
    setTime(s === 0 ? "evening" : s === 1 ? "night" : "morning");
    bush.visible = s !== 0; palm.visible = s === 0;
    mom.position.set(s === 2 ? 11.6 : 9, 0, s === 2 ? -4.6 : -5.8); dad.position.set(-1, 0.25, 1.25); dad.visible = s !== 1; mom.visible = s !== 1;
  };
  W.reset = function () { snowPatch.visible = false; flakes.visible = false; };
  W.objs = { mom: mom, dad: dad, setTime: setTime, web: web, tangler: tangler, snowPatch: snowPatch, flakes: flakes, bush: bush, palm: palm, notebook: notebook, nbGlow: nbGlow, tornado: tornado, pot: pot, items: items, setItem: setItem, TVJ: TVJ };
  // give stage B the word that was just spelled (for the flying word)
  W.onWord = function (w) { GAME_LASTWORD.w = w.toUpperCase(); };
  return W;
});

// ============================================================================ cutscenes set in Isla's house
// (bedroom upstairs at y = 3.6: bed x -20.6, desk x -16.4, window x -18.5; living room x -1; kitchen x 10)
(function () {
  var C = CORE, T = THREE, V = KIT.V, U = 3.6;
  function H() { return KIT.get("house"); }
  CINE.def("tail", function (h) {
    var E = h.env("house"), M = h.M, O = function () { return H().objs; };
    function pop(at, hat) {
      return function () { var k = M.kuromi; H().scene.add(k); k.position.copy(at); k.visible = true; AUDIO.sfx("pop"); C.burst(H().scene, at.clone().add(V(0, 0.6, 0)), { color: "#ff7ab8", n: 60, speed: 5 }); if (k.userData.hat) { k.userData.parts.head.remove(k.userData.hat); k.userData.hat = null; } if (hat) { var hm = CAST.buildHat(hat); hm.scale.setScalar(0.8); hm.position.y = -0.05; k.userData.parts.head.add(hm); k.userData.hat = hm; } };
    }
    return [
      { env: E, dur: 7, start: function () { O().setTime("morning"); h.actors(H().scene, -18.6, U, -3.2, -0.4, "idle", []); h.put("kuromi", H().scene, -20.6, U + 0.8, -5.4, 0.6, "happy"); },
        update: function (k) { M.kuromi.rotation.y += 0.25; }, cam: h.cm([-16.4, U + 2.6, 1.5], [-17.4, U + 2.2, -0.4], [-20.4, U + 1, -5.5]) },
      { env: E, dur: 6.5, start: function () { h.actors(H().scene, 10.5, 0, -2.6, Math.PI, "idle", []); h.put("kuromi", H().scene, 14.6, 2.2, -7.2, 0, "idle"); },
        update: function (k) { if (k > 0.55 && M.kuromi.visible) { M.kuromi.visible = false; AUDIO.sfx("pop"); C.burst(H().scene, V(14.6, 2.8, -7.2), { color: "#ffe68a", n: 90, speed: 6 }); } }, cam: h.cm([8, 3, 2.5], [9, 2.8, 1.2], [13, 1.8, -6.5]) },
      { env: E, dur: 6, start: pop(V(10, 0.86, -1.5), "egypt"), cam: h.cm([11.6, 2.4, 1.4], [11, 2, 0.6], [10, 1.3, -1.5]) },
      { env: E, dur: 7.5, start: pop(V(-18, U, -3), "goggles"), update: function (k) { if (k > 0.5 && !this._g) { this._g = 1; pop(V(-16.5, U, -4), "laurel")(); } }, cam: h.cm([-15, U + 2.4, 1.2], [-16, U + 2.2, 0.4], [-17.4, U + 0.8, -3.6]) },
      { env: E, dur: 7, start: pop(V(-18.6, U, -2.8), "laurel"), update: function () { M.kuromi.userData.mode = "sulk"; }, cam: h.cm([-17.6, U + 1.6, 0.4], [-18.2, U + 1.4, -0.4], [-18.6, U + 0.9, -2.8]) },
      { env: E, dur: 6.5, start: function () { if (M.kuromi.userData.hat) { M.kuromi.userData.parts.head.remove(M.kuromi.userData.hat); M.kuromi.userData.hat = null; } M.kuromi.visible = false; h.actors(H().scene, -11.5, U, -2.6, Math.PI, "cast", ["manya", "katie"]); }, cam: h.cm([-9.5, U + 3.6, 3], [-11.5, U + 4.6, 2], [-11.5, U + 1, -4]) },
    ];
  }, ["home", "mischief", "mischief", "mischief", "mischief", "tangled"]);

  CINE.def("baku", function (h) {
    var E = h.env("house"), M = h.M, O = function () { return H().objs; };
    return [
      { env: E, dur: 7, start: function () { O().setTime("evening"); O().dad.position.set(10.4, 0, -0.4); O().dad.rotation.y = Math.PI; O().mom.position.set(9.4, 0, -2.6); O().mom.rotation.y = 0; h.actors(H().scene, 11.4, 0, -2.6, 0, "idle", []); h.put("kuromi", H().scene, 10, 0.86, -1.4, 0.4, "draw"); },
        cam: h.cm([14, 3.4, 2], [13, 3, 1], [10, 0.9, -1.5]) },
      { env: E, dur: 6.5, start: function () { M.kuromi.userData.mode = "happy"; O().dad.userData.mode = "cheer"; }, end: function () { O().dad.userData.mode = "idle"; }, cam: h.cm([10.4, 1.8, 0.6], [10.4, 1.6, 0.2], [10.4, 1.3, -0.6]) },
      { env: E, dur: 6, start: function () { O().setTime("night"); h.actors(H().scene, -19.4, U + 0.95, -5.6, Math.PI / 2, "idle", []); GAME.isla.userData.mode = "sit"; h.put("kuromi", H().scene, -21, U + 0.95, -6.4, 0.3, "idle"); M.baku.visible = false; },
        update: function (k) { if (k > 0.7 && !this._s) { this._s = 1; AUDIO.sfx("splat"); h.put("baku", H().scene, -16.4, U - 0.2, -6.8, 0.5, "idle"); M.baku.userData.low = true; C.burst(H().scene, V(-16.4, U + 1, -6.8), { color: "#d81a4a", n: 80, speed: 6 }); } }, cam: h.cm([-17.6, U + 2.6, 1], [-18, U + 2.4, 0], [-18, U + 1.2, -6]) },
      { env: E, dur: 7.5, start: function () { M.kuromi.position.set(-17.2, U + 0.86, -6.4); M.kuromi.userData.mode = "happy"; M.baku.userData.mode = "slurp"; }, cam: h.cm([-15.6, U + 1.7, -4.4], [-16, U + 1.6, -4.8], [-16.8, U + 1.1, -6.6]) },
      { env: E, dur: 7.5, start: function () { M.baku.userData.mode = "idle"; GAME.isla.userData.mode = "idle"; GAME.isla.position.set(-18.5, U, -6.8); GAME.isla.rotation.y = Math.PI; }, cam: h.cm([-18.5, U + 1.6, -4], [-18.5, U + 2.4, -3], [-14, 20, -60]) },
    ];
  }, ["feast", "feast", "home", "mischief", "web"]);

  CINE.def("notebook", function (h) {
    var E = h.env("house"), M = h.M, O = function () { return H().objs; };
    return [
      { env: E, dur: 7.5, start: function () { O().setTime("evening"); h.actors(H().scene, -16.4, U, -5.9, Math.PI, "sit", []); h.put("kuromi", H().scene, -15.8, U + 0.86, -6.8, -0.5, "idle"); h.put("baku", H().scene, -17.2, U, -6.9, 0.3, "idle"); M.baku.userData.low = true; }, cam: h.cm([-14.8, U + 2, -4.2], [-15.2, U + 1.8, -4.8], [-16.4, U + 0.9, -6.8]) },
      { env: E, dur: 7.5, cam: h.cm([-15.8, U + 1.5, -6], [-16, U + 1.4, -6.3], [-16.4, U + 0.86, -6.8]) },
      { env: E, dur: 7.5, cam: h.cm([-17.4, U + 1.8, -4.6], [-17, U + 1.6, -5.2], [-16.4, U + 0.9, -6.8]) },
      { env: E, dur: 7, start: function () { M.kuromi.userData.mode = "happy"; }, cam: h.cm([-15.4, U + 1.4, -5.6], [-15.6, U + 1.3, -6], [-15.8, U + 1.0, -6.8]) },
      { env: E, dur: 6.5, start: function () { O().setTime("night"); }, update: function (k) { O().nbGlow.material.opacity = k; }, cam: h.cm([-16.4, U + 1.6, -5.4], [-16.4, U + 1.3, -6.1], [-16.4, U + 0.86, -6.8]) },
      { env: E, dur: 7, start: function () { O().tornado.visible = true; AUDIO.sfx("whoosh"); M.kuromi.userData.mode = "cheer"; }, cam: h.cm([-16.5, U + 2.4, 0.8], [-17, U + 3.2, 1.4], [-18.5, U + 1.5, -3.5]) },
    ];
  }, ["home", "home", "soup", "soup", "web", "gobbler"]);

  CINE.def("visitors", function (h) {
    var E = h.env("house"), M = h.M, O = function () { return H().objs; };
    function base() { O().setTime("night"); O().tornado.visible = false; h.actors(H().scene, -17.5, U, -0.8, Math.PI, "idle", []); h.put("kuromi", H().scene, -16.1, U, -1.2, Math.PI - 0.4, "idle"); h.put("baku", H().scene, -18.9, U, -1.2, Math.PI + 0.4, "idle"); M.baku.userData.low = true; }
    return [
      { env: E, dur: 7, start: function () { base(); h.put("shoemi", H().scene, -18.9, U, -3.8, 0.3, "idle"); h.put("george", H().scene, -17.1, U, -3.8, -0.2, "idle"); AUDIO.sfx("shatter"); C.burst(H().scene, V(-18, U + 1.4, -3.6), { color: "#ffffff", n: 160, speed: 10 }); }, cam: h.cm([-17.5, U + 1.8, 1.9], [-17.7, U + 1.6, 1.0], [-18, U + 0.6, -3.8]) },
      { env: E, dur: 7.5, start: function () { M.shoemi.userData.mode = "happy"; AUDIO.sfx("boing"); }, update: function (k) { M.shoemi.position.set(-18.9 + Math.sin(k * 9) * 0.8, U, -3.8 + k * 1.6); }, cam: h.cm([-18.5, U + 1.2, -0.4], [-18.5, U + 1.2, -0.7], [-18.5, U + 0.6, -3]) },
      { env: E, dur: 7.5, start: function () { M.shoemi.userData.mode = "idle"; M.george.userData.mode = "roar"; AUDIO.sfx("squeak"); }, cam: h.cm([-16.7, U + 0.9, -2.2], [-16.9, U + 0.8, -2.6], [-17.1, U + 0.7, -3.8]) },
      { env: E, dur: 7, start: function () { M.george.userData.mode = "roar"; C.burst(H().scene, V(-17.1, U + 0.8, -3.3), { color: "#ffb040", n: 30, speed: 3 }); }, update: function (k) { if (k > 0.4) M.george.userData.mode = "idle"; }, cam: h.cm([-15.9, U + 1.2, -2.6], [-16.1, U + 1.1, -3], [-17.1, U + 0.7, -3.8]) },
      { env: E, dur: 7.5, start: function () { M.kuromi.position.set(-16.5, U, -3.4); M.kuromi.rotation.y = -1.6; M.george.rotation.y = 1.6; }, cam: h.cm([-16.8, U + 1.3, -1.6], [-16.8, U + 1.2, -2.2], [-16.8, U + 0.6, -3.6]) },
      { env: E, dur: 7, start: function () { M.shoemi.position.set(-17.9, U, -2.6); M.shoemi.userData.mode = "happy"; M.kuromi.userData.mode = "happy"; }, cam: h.cm([-17.5, U + 2.4, 1.6], [-17.5, U + 2.2, 0.8], [-17.5, U + 0.6, -3]) },
    ];
  }, ["soup", "soup", "soup", "soup", "mischief", "soup"]);

  CINE.def("evilclub", function (h) {
    var E = h.env("house"), M = h.M, O = function () { return H().objs; };
    return [
      { env: E, dur: 7.5, start: function () { O().setTime("day"); h.actors(H().scene, 1, 0, 3.6, Math.PI, "idle", []); h.put("george", H().scene, -1.4, 0.62, 1.1, 0, "roar"); h.put("kuromi", H().scene, 0.2, 0, 2.6, Math.PI - 0.3, "happy"); h.put("baku", H().scene, 2, 0, 2.6, Math.PI, "idle"); O().dad.visible = false; O().mom.position.set(-3.4, 0, 2.4); O().mom.rotation.y = 1; },
        update: function (k) { if (k > 0.6) { M.george.userData.mode = "idle"; O().mom.userData.mode = "cheer"; } }, end: function () { O().mom.userData.mode = "idle"; }, cam: h.cm([1, 2.6, 6.6], [0, 2.4, 5.6], [-1.2, 0.8, 1]) },
      { env: E, dur: 7, start: function () { h.actors(H().scene, -6, 0, 7, -0.6, "idle", []); h.put("george", H().scene, -8, 1.4, 9, 0.8, "roar"); }, update: function (k) { M.george.position.x = -8 + k * 5; }, cam: h.cm([-3, 3, 16], [-4, 2.8, 15], [-7, 0.8, 9]) },
      { env: E, dur: 7.5, start: function () { O().setTime("evening"); h.actors(H().scene, 3, 0, 6, 0.4, "idle", []); h.put("george", H().scene, 3.6, 0, 7.4, Math.PI, "roar"); },
        update: function (k) { if (k > 0.35 && !this._l) { this._l = 1; AUDIO.sfx("ignite"); var g = C.glowSprite("#ffa030", 2.2, 0.9); g.position.set(3.6, 0.5, 8.6); H().scene.add(g); this._g = g; } if (k > 0.6) M.george.userData.mode = "sulk"; }, end: function () { if (this._g) H().scene.remove(this._g); },
        cam: h.cm([5, 1.8, 11.4], [4.6, 1.6, 10.8], [3.6, 0.6, 8]) },
      { env: E, dur: 8, start: function () { O().setTime("evening"); O().dad.visible = true; O().dad.position.set(-1, 0.25, 1.25); O().dad.userData.mode = "sit"; h.actors(H().scene, 1, 0, 4, Math.PI, "idle", []); h.put("kuromi", H().scene, -0.6, 0, 2.4, Math.PI, "draw"); h.put("baku", H().scene, -1.4, 0, 2.2, Math.PI, "idle"); h.put("george", H().scene, 0.2, 0, 2.6, Math.PI, "idle"); },
        update: function (k) { if (k > 0.45) M.baku.userData.mode = "slurp"; if (k > 0.75) { M.baku.userData.mode = "idle"; M.kuromi.userData.mode = "idle"; } }, cam: h.cm([-0.6, 1.9, 4.2], [-0.8, 1.7, 3.6], [-1, 1.0, 1.2]) },
      { env: E, dur: 7, start: function () { M.kuromi.userData.mode = "sulk"; M.george.userData.mode = "idle"; }, cam: h.cm([0, 1.4, 4.4], [-0.2, 1.3, 4.0], [-0.2, 0.7, 2.4]) },
    ];
  }, ["soup", "soup", "soup", "mischief", "soup"]);
})();
