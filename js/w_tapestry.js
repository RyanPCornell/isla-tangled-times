// ============================================================================
//  LEVEL 7 — INTO THE TAPESTRY (Parts 8 and 9)
//  Ottoline's cottage in the space between, then through the thimble-hole
//  into the Tangler's tapestry: every moment that ever happened, woven
//  together like squares on a giant quilt, and frozen. Mammoths mid-step,
//  Viking ships mid-wave, a moon with a little flag, a turkey parade, a cozy
//  round room with a green door, and NASA Langley, where Katie is being
//  woven into her old office. Far behind it all, the loom.
//    A. Stuck in the Parade: unwind Kuromi and Miffy.
//    B. The Gray Guards Attack: every friend does what they do best.
//    C. Katie in the Picture: last in, first out.
// ============================================================================
KIT.register("tapestry", function () {
  var C = CORE, T = THREE, K = KIT, V = K.V, std = C.std, mesh = C.mesh, tw = K.tw, wait = K.wait;
  var W = K.World("tapestry"), r = C.rng(777);
  var B0 = W.B0 = K.base({
    fog: "#7a8ad8", fogNear: 40, fogFar: 160,
    sky: { top: "#2a3a9a", mid: "#6a8ae0", bot: "#c8d0f8", stars: 0.4, sunDir: V(0, 0.6, -1), sun: "#fff0d0", sunSize: 0.6 },
    env: ["#6a8ae0", "#c8d0f8", "#4a4a8a"],
    light: { sky: "#e0e8ff", ground: "#6a5a8a", hemi: 0.8, sun: "#fff0e0", sunI: 1.0, sunPos: V(-10, 40, 20), shadowR: 50 },
  });
  var scene = W.scene = B0.scene; K.tickable(W, B0.sky); W.look = { bloom: 0.55, vig: 0.38, warm: 0.02 };
  W.heightAt = function (x, z) { return z > 26 ? 0.4 : 0; };
  W.walkable = function (x, z) { return Math.abs(x) < 24 && z > -24 && z < 40; };
  // woven materials: a stitch texture tinted any colour
  var stitch = C.canvasTex(64, 64, function (g, w) { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, w); g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4; for (var y = 0; y < w; y += 16) for (var x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x + 2, y + 2); g.lineTo(x + 8, y + 14); g.lineTo(x + 14, y + 2); g.stroke(); } });
  stitch.wrapS = stitch.wrapT = T.RepeatWrapping;
  var yarnCache = {};
  function yarn(col, rep) { var k = col + (rep || 2); if (yarnCache[k]) return yarnCache[k]; var t = stitch.clone(); t.needsUpdate = true; t.repeat.set(rep || 2, rep || 2); return (yarnCache[k] = new T.MeshStandardMaterial({ color: col, map: t, roughness: 1 })); }
  var ground = W.ground = mesh(new T.PlaneGeometry(160, 160), yarn("#8a7ac8", 60), 0, 0, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  // the quilt: squares of different colours under everything
  var QC = ["#c8a878", "#7ab8d8", "#d89a8a", "#9ac888", "#c8b8e8", "#e8d088"];
  for (var qi = -3; qi <= 3; qi++) for (var qj = -3; qj <= 2; qj++) { var q = mesh(new T.PlaneGeometry(9.8, 9.8), yarn(QC[(qi * 3 + qj + 30) % 6], 6), qi * 10, 0.02, qj * 10 - 4); q.rotation.x = -Math.PI / 2; q.receiveShadow = true; scene.add(q); }
  // the woven sky: a great curved backdrop that ripples
  var dome = mesh(new T.CylinderGeometry(60, 60, 50, 60, 6, true), yarn("#4a7ae8", 30), 0, 20, 0); dome.material = dome.material.clone(); dome.material.side = T.BackSide; scene.add(dome);
  var dp = dome.geometry.attributes.position, dbase = dp.array.slice();
  W.ticks.push(function (t) { for (var k = 0; k < dp.count; k++) { var x = dbase[k * 3], y = dbase[k * 3 + 1], z = dbase[k * 3 + 2], s = 1 + Math.sin(y * 0.2 + t * 0.8 + Math.atan2(z, x) * 4) * 0.02; dp.setX(k, x * s); dp.setZ(k, z * s); } dp.needsUpdate = true; });
  // ---- Ottoline's cottage, on its little island in the space between (where we come in)
  var cot = new T.Group(); cot.position.set(-8, 0, 33); scene.add(cot); K.box(W, -8, 33, 6, 5);
  var CB = K.Batch({ r: 0.9 });
  CB.add(new T.CylinderGeometry(9, 8, 0.8, 24), V(8, 0, 0), null, 1, "#6a8a5a");
  CB.add(new T.BoxGeometry(5, 3, 4), V(0, 1.9, 0), null, 1, "#9a9488"); CB.add(new T.ConeGeometry(4, 2.4, 4), V(0, 4.6, 0), [0, Math.PI / 4, 0], [1, 1, 0.8], "#5a3a2a");
  CB.add(new T.BoxGeometry(0.8, 2, 0.8), V(1.4, 5, -0.6), [0, 0, 0.15], 1, "#7a6a5a");
  CB.add(new T.CylinderGeometry(0.7, 0.7, 0.1, 20), V(0, 1.4, 2.02), [Math.PI / 2, 0, 0], 1, "#4a6a3a");
  CB.add(new T.BoxGeometry(2.4, 0.08, 1.2), V(0, 2.9, 2.5), [0.3, 0, 0], 1, "#5a8ad8");
  cot.add(CB.build());
  var chimney = C.field({ n: 24, r: 0.5, y0: 5, y1: 9, size: 1.2, color: "#e8e8f0", tex: C.smokeTex, normal: true, op: 0.4, vy: 0.6, wander: 0.2 }); chimney.position.set(1.4, 0, -0.6); cot.add(chimney); K.tickable(W, chimney);
  var ott = TEAM.buildStranger(); TEAM.unhood(ott, true); ott.position.set(-5.4, 0.4, 35.4); ott.rotation.y = 0.8; scene.add(ott);
  W.ticks.push(function (t, dt) { CAST.animate(ott, dt); });
  var floatNums = []; for (var fi = 0; fi < 26; fi++) { var fs = C.letterSprite(String(fi % 10), ["#ffe68a", "#c8d8ff", "#c8a8ff"][fi % 3], 0.9); fs.position.set(C.rand(-30, 30), C.rand(4, 18), C.rand(24, 50)); fs.userData.y = fs.position.y; scene.add(fs); floatNums.push(fs); }
  W.ticks.push(function (t) { floatNums.forEach(function (s, k) { s.position.y = s.userData.y + Math.sin(t * 0.5 + k) * 0.8; }); });
  // the edge of the tapestry, with the thimble-hole we came through
  var edge = mesh(new T.PlaneGeometry(60, 18), yarn("#c8a8ff", 20), 0, 9, 26.4); edge.material = edge.material.clone(); edge.material.transparent = true; edge.material.opacity = 0.5; edge.material.side = T.DoubleSide; scene.add(edge);
  var holeRing = mesh(new T.TorusGeometry(1.6, 0.12, 10, 40), std("#e8eef8", { m: 0.9, r: 0.2, e: "#c8d8ff", ei: 0.4 }), 0, 1.8, 26.4); scene.add(holeRing);
  // ---- the frozen squares (little woven dioramas)
  var B = K.Batch({ r: 1 });
  function mammoth(x, z) { B.add(new T.SphereGeometry(1.2, 12, 10), V(x, 1.6, z), null, [1, 0.9, 1.4], "#7a5030"); B.add(new T.SphereGeometry(0.7, 10, 8), V(x, 2, z + 1.4), null, 1, "#7a5030"); [[-0.5, 0.6], [0.5, 0.6], [-0.5, -0.7], [0.5, -0.7]].forEach(function (l) { B.add(new T.CylinderGeometry(0.28, 0.28, 1.1, 8), V(x + l[0], 0.55, z + l[1]), null, 1, "#6a4428"); }); }
  mammoth(-16, 12); mammoth(-12, 15); mammoth(-18, 17); K.box(W, -15, 14.5, 9, 8);
  [[14, 12], [18, 16]].forEach(function (s) { B.add(new T.CylinderGeometry(0.8, 0.4, 5, 10, 1, false, 0, Math.PI), V(s[0], 0.8, s[1]), [0, 0, Math.PI / 2], 1, "#7a5030"); B.add(new T.BoxGeometry(0.1, 3, 0.1), V(s[0], 2.4, s[1]), null, 1, "#5a3a20"); B.add(new T.BoxGeometry(1.8, 1.6, 0.05), V(s[0], 2.6, s[1] + 0.1), null, 1, "#c83a3a"); });
  B.add(new T.BoxGeometry(9, 0.3, 9), V(16, 0.15, 14), null, 1, "#4a7ab8"); K.box(W, 16, 14, 9, 8);
  // the moon square, with a little flag
  B.add(new T.SphereGeometry(4, 20, 14, 0, 6.3, 0, 1.2), V(16, -1.6, -2), null, 1, "#b8b8c0"); B.add(new T.BoxGeometry(0.06, 1.4, 0.06), V(16, 2.4, -2), null, 1, "#dddddd"); B.add(new T.BoxGeometry(0.7, 0.45, 0.04), V(16.35, 2.9, -2), null, 1, "#c83a3a"); K.box(W, 16, -2, 8, 8);
  // the Roman market, with a statue of Julius Caesar
  B.add(new T.BoxGeometry(1.2, 1, 1.2), V(-16, 0.5, -2), null, 1, "#e8e4dc"); B.add(new T.CylinderGeometry(0.3, 0.4, 1.4, 10), V(-16, 1.7, -2), null, 1, "#f4f0e8"); B.add(new T.SphereGeometry(0.3, 10, 8), V(-16, 2.6, -2), null, 1, "#f4f0e8");
  [[-19, -4, "#c8483a"], [-13, -4, "#e8b03a"], [-19, 1, "#3a8ac8"]].forEach(function (st) { B.add(new T.BoxGeometry(2, 0.9, 1.2), V(st[0], 0.45, st[1]), null, 1, "#8a6a4a"); B.add(new T.BoxGeometry(2.2, 0.08, 1.4), V(st[0], 2, st[1]), null, 1, st[2]); });
  K.box(W, -16, -2, 9, 8);
  // the cozy round room (Bilbo's), with a green door
  B.add(new T.CylinderGeometry(3.6, 3.6, 3, 20, 1, true, Math.PI * 0.2, Math.PI * 1.6), V(-15, 1.5, -16), null, 1, "#c8a878");
  B.add(new T.CylinderGeometry(0.9, 0.9, 0.1, 20), V(-15, 1.2, -19.5), [Math.PI / 2, 0, 0], 1, "#3a8a3a");
  B.add(new T.BoxGeometry(1.4, 1, 1), V(-14, 0.5, -16.6), null, 1, "#8a3a3a"); K.box(W, -15, -16, 8, 8);
  scene.add(B.build());
  var rf = new T.PointLight("#ffb070", 1.2, 10, 2); rf.position.set(-15, 1.4, -16); scene.add(rf);
  // ---- NASA Langley: metal desks, chalkboards, a big clock, and Katie's chair
  var ofc = new T.Group(); ofc.position.set(15, 0, -16); scene.add(ofc); K.box(W, 15, -19, 9, 2);
  var OB = K.Batch({ r: 0.8 });
  OB.add(new T.BoxGeometry(9, 3.4, 0.3), V(0, 1.7, -3.5), null, 1, "#d8dcc8");
  OB.add(new T.BoxGeometry(6, 2.2, 0.1), V(0, 2, -3.3), null, 1, "#2a3a2e");
  [[-2.6, -1.4], [2.6, -1.4], [-2.6, 1.4], [2.6, 1.4]].forEach(function (d) { OB.add(new T.BoxGeometry(1.8, 0.08, 1), V(d[0], 0.8, d[1]), null, 1, "#7a8a8a"); OB.add(new T.BoxGeometry(1.7, 0.75, 0.9), V(d[0], 0.38, d[1]), null, 1, "#6a7a7a"); OB.add(new T.BoxGeometry(0.3, 0.12, 0.2), V(d[0] + 0.5, 0.9, d[1]), null, 1, "#1a1a1a"); });
  OB.add(new T.BoxGeometry(0.6, 0.5, 0.6), V(0, 0.45, 0.6), null, 1, "#3a3a40"); OB.add(new T.BoxGeometry(0.6, 0.6, 0.08), V(0, 0.9, 0.9), null, 1, "#3a3a40");
  ofc.add(OB.build());
  var chalkT = C.textTex("4,099    r = 6,571 km    T = 88.3 min", { w: 1024, h: 128, size: 50, color: "#e8f0e8" });
  var ch = mesh(new T.PlaneGeometry(5.6, 0.7), new T.MeshBasicMaterial({ map: chalkT, transparent: true }), 0, 2.4, -3.24); ofc.add(ch);
  var orb = C.thread((function () { var p = []; for (var k = 0; k <= 40; k++) { var a = k / 40 * Math.PI * 2; p.push(V(Math.cos(a) * 1.6, 1.6 + Math.sin(a) * 0.5, -3.23)); } return p; })(), "#e8f0e8", { r: 0.02, op: 0.9 }); ofc.add(orb);
  var sign = K.sign("NASA LANGLEY RESEARCH CENTER", { w: 5, tw: 1024, th: 128, size: 64, bg: "#e8e8e0", color: "#1a3a8a" }); sign.position.set(0, 3.6, -3.3); ofc.add(sign);
  var knotK = K.makeKnot(scene, V(15, 2.2, -14.2), { r: 1.5 });
  // ---- the parade (and the woven piñata)
  var par = new T.Group(); par.position.set(0, 0, 6); scene.add(par);
  var PB = K.Batch({ r: 1 });
  PB.add(new T.BoxGeometry(4, 1, 2.4), V(-4, 0.5, -2), null, 1, "#e8a040"); PB.add(new T.SphereGeometry(1, 12, 10), V(-4, 1.8, -2), null, [1.2, 1, 1], "#a8683a");
  for (var b = 0; b < 6; b++) PB.add(new T.SphereGeometry(0.5, 10, 8), V(-9 + (b % 3) * 1.3, 4 + Math.floor(b / 3), -1), null, 1, ["#ff5a5a", "#5ab8ff", "#ffd84a"][b % 3]);
  PB.add(new T.BoxGeometry(0.08, 4, 0.08), V(1.5, 2, -1), null, 1, "#6a4a2a"); PB.add(new T.BoxGeometry(3, 0.08, 0.08), V(0.3, 4, -1), null, 1, "#6a4a2a");
  par.add(PB.build());
  var donkey = new T.Group(); donkey.position.set(0, 2.8, -1); par.add(donkey);
  donkey.add(mesh(new T.BoxGeometry(1, 0.6, 0.4), yarn("#ff7ab8"))); donkey.add(mesh(new T.BoxGeometry(0.35, 0.5, 0.3), yarn("#7ad8ff"), 0.6, 0.35, 0));
  // coils of thread wrapped around Kuromi and Miffy
  var coils = new T.Group(); coils.position.set(0, 0, 4.8); scene.add(coils);
  for (var c = 0; c < 10; c++) { var pts = []; for (var k = 0; k <= 24; k++) { var a = k / 24 * Math.PI * 2; pts.push(V(Math.cos(a) * (1.0 + (c % 2) * 0.1), 0.15 + c * 0.11 + Math.sin(a * 2) * 0.05, Math.sin(a) * 0.7)); } var th = C.thread(pts, ["#ffd36b", "#ff9ad0", "#9ad8ff", "#c8a8ff"][c % 4], { r: 0.04, op: 0.9, closed: true }); coils.add(th); }
  // ---- the battalion
  var bat = [];
  for (var gI = 0; gI < 10; gI++) { var gd = CAST.buildGuard(); gd.userData.home = V(-6 + (gI % 5) * 3, 0, -6 - Math.floor(gI / 5) * 2.6); gd.position.copy(gd.userData.home); scene.add(gd); bat.push(gd); }
  W.ticks.push(function (t, dt) { bat.forEach(function (g) { if (g.visible) CAST.animate(g, dt); }); });
  // ---- the loom, far behind the curtains of scenes
  var loom = new T.Group(); loom.position.set(0, 0, -44); scene.add(loom); loom.visible = false;
  var LB = K.Batch({ r: 0.7 });
  LB.add(new T.BoxGeometry(1.2, 18, 1.2), V(-12, 9, 0), null, 1, "#2a1e18"); LB.add(new T.BoxGeometry(1.2, 18, 1.2), V(12, 9, 0), null, 1, "#2a1e18");
  LB.add(new T.BoxGeometry(26, 1.2, 1.2), V(0, 17.4, 0), null, 1, "#2a1e18"); LB.add(new T.BoxGeometry(26, 1, 1.4), V(0, 3, 0.4), null, 1, "#2a1e18");
  loom.add(LB.build());
  for (var lw = 0; lw < 40; lw++) loom.add(C.thread([V(-11 + lw * 0.56, 17, 0), V(-11 + lw * 0.56, 3.4, 0.4)], ["#ffd36b", "#9ad8ff", "#ff9ad0", "#a8ff9a", "#c8a8ff"][lw % 5], { r: 0.04, op: 0.7 }));
  var tanglerL = CAST.buildTangler(); tanglerL.scale.setScalar(2.6); tanglerL.position.set(0, 0, 4); tanglerL.rotation.y = Math.PI; loom.add(tanglerL);
  W.ticks.push(function (t, dt) { if (loom.visible) CAST.animate(tanglerL, dt); });
  W.vivid.add(scene);

  // ======================================================================== A. stuck in the parade
  var stA = K.stage(W, {
    at: [0, 10], face: [0, 0.8, 4.8], cam: [3, 3.6, 15, 0, 0.8, 4.2],
    begin: function () { var Ku = GAME.M.kuromi, Mi = GAME.M.miffy; Ku.position.set(-0.4, 0, 4.8); Mi.position.set(0.5, 0, 4.9); Ku.rotation.y = Mi.rotation.y = 0; Ku.userData.mode = "sulk"; coils.visible = true; return wait(0.3); },
    target: function (i) { return coils.position.clone().add(V(0, 0.2 + i * 0.11, 0)); },
    hit: function (i) {
      var th = coils.children[10 - i]; AUDIO.sfx("untie");
      return tw(0.7, function (k) { th.scale.setScalar(1 + k * 1.4); th.position.y = k * 1.5; th.userData.setOp(0.9 * (1 - k)); }).then(function () { th.visible = false; if (i === 10) { GAME.M.kuromi.userData.mode = "happy"; AUDIO.sfx("fanfare"); } });
    },
    miss: function () { AUDIO.sfx("tighten"); return tw(0.6, function (k) { coils.scale.setScalar(1 - Math.sin(k * Math.PI) * 0.1); }); },
    reset: function () { coils.visible = false; coils.children.forEach(function (th) { th.visible = true; th.scale.setScalar(1); th.position.y = 0; th.userData.setOp(0.9); }); },
    done: function () { coils.visible = false; },
  });

  // ======================================================================== B. the gray guards attack
  var stB = K.stage(W, {
    at: [0, 0], face: [0, 1.5, -8], cam: [6, 7, 7, 0, 1, -7],
    begin: function () { AUDIO.sfx("rumble"); bat.forEach(function (g) { g.visible = true; g.scale.setScalar(1); g.userData.mode = "walk"; g.rotation.y = 0; }); return tw(2.2, function (k) { bat.forEach(function (g) { g.position.copy(g.userData.home).add(V(0, 0, k * 2.2)); }); }).then(function () { bat.forEach(function (g) { g.userData.mode = "reach"; }); }); },
    target: function (i) { return bat[i].position.clone().add(V(0, 2.2, 0)); },
    hit: function (i) {
      var g = bat[i - 1], move = i - 1;
      if (move === 4 || move === 9 || move === 7) { g.userData.mode = "calm"; AUDIO.sfx(move === 7 ? "bell" : "squeak"); return tw(0.8, function (k) { g.rotation.y = k * 0.6; }); }   // distracted, calm, or just wants to go home
      if (move === 6) { CAST.guardFace(g, "mustache"); g.userData.mode = "confused"; AUDIO.sfx("scribble"); return wait(0.6); }
      AUDIO.sfx(move === 3 ? "slurp" : "hit"); var s0 = g.scale.x;
      return tw(0.8, function (k) { g.scale.set(s0 * (1 - k), s0 * (1 + k * (move === 3 ? 2 : 0.2)), s0 * (1 - k)); g.rotation.y += 0.1; }).then(function () { g.visible = false; C.burst(scene, g.position.clone().add(V(0, 1.6, 0)), { color: "#c8c8d8", n: 40, speed: 5 }); });
    },
    miss: function () { AUDIO.sfx("tighten"); bat.forEach(function (g) { if (g.visible && g.userData.mode === "reach") g.position.z += 0.15; }); return wait(0.5); },
    reset: function () { bat.forEach(function (g) { g.visible = true; g.scale.setScalar(1); g.position.copy(g.userData.home); g.userData.mode = "idle"; CAST.guardFace(g, null); }); },
    done: function () { bat.forEach(function (g) { g.visible = false; }); },
  });

  // ======================================================================== C. Katie in the picture
  var weave = new T.Group(); weave.position.set(15, 0, -15.4); scene.add(weave);
  for (c = 0; c < 8; c++) { var wp2 = []; for (k = 0; k <= 20; k++) { var aa = k / 20 * Math.PI * 2; wp2.push(V(Math.cos(aa) * 0.45, 0.1 + c * 0.13, Math.sin(aa) * 0.45)); } weave.add(C.thread(wp2, "#c8a8ff", { r: 0.03, op: 0.85, closed: true })); }
  var stC = K.stage(W, {
    at: [15, -8.5], face: [15, 1.5, -15.5], cam: [16.4, 3.6, -5.6, 15, 1.8, -14.6],
    begin: function () { var Ka = GAME.M.katie; scene.add(Ka); Ka.visible = true; Ka.position.set(15, 0.15, -15.4); Ka.rotation.y = 0; Ka.userData.mode = "sit"; weave.visible = true; return wait(0.3); },
    choose: K.knotChoose(knotK, 2),
    target: function () { var L = knotK.next(); return L ? K.worldPos(L.g) : V(15, 2, -14); },
    hit: function (i) {
      var L = knotK.next(); var p = L ? knotK.untie(L) : wait(0.4);
      weave.children.forEach(function (th, k) { th.visible = k < 8 - Math.floor(i * 0.8); });
      return p;
    },
    reset: function () { knotK.reset(); weave.visible = false; weave.children.forEach(function (th) { th.visible = true; }); },
    done: function () { knotK.finish(); weave.visible = false; },
  });
  W.stages = [stA, stB, stC];
  W.spawn = { x: 0, z: 36, face: Math.PI };
  W.letterSpots = [[-8, 22], [9, 20], [-6, -12], [8, -6], [-20, 4]];
  W.hatSpot = [-20, -6];   // the Roman leaf crown, in the Roman market
  W.setStage = function (s) { knotK.g.visible = s === 2; };
  W.reset = function () { loom.visible = false; };
  W.objs = { loom: loom, tangler: tanglerL, ott: ott, cot: cot, holeRing: holeRing, ofc: ofc, par: par, bat: bat };
  return W;
});

// ============================================================================ Bilbo in a frame, and the weaver at the loom
(function () {
  var C = CORE, V = KIT.V;
  function Tp() { return KIT.get("tapestry"); }
  CINE.def("bilbo", function (h) {
    var M = h.M, E = h.env("tapestry");
    function frozen(on) { M.bilbo.traverse(function (x) { if (x.isMesh && x.material.color) { if (!x.userData.c0) x.userData.c0 = x.material.color.clone(); x.material.color.copy(x.userData.c0); if (on) x.material.color.lerp(new THREE.Color("#c8a8ff"), 0.55); } }); }
    return [
      { env: E, dur: 8, start: function () { h.actors(Tp().scene, -14, 0, -11, Math.PI, "idle", ["manya", "kuromi", "shoemi", "zero"]); h.put("bilbo", Tp().scene, -15, 0, -16.2, 0.2, "sit"); M.bilbo.position.y = 0.45; frozen(true); },
        cam: h.cm([-12, 2.6, -9], [-12.6, 2.2, -10], [-15, 1, -16]) },
      { env: E, dur: 8, start: function () { M.zero.position.set(-14.4, 1.3, -14.6); }, update: function (k) { if (k > 0.5 && !this._f) { this._f = 1; frozen(false); AUDIO.sfx("untie"); C.burst(Tp().scene, V(-15, 1, -16), { color: "#c8a8ff", n: 80, speed: 4 }); M.bilbo.userData.mode = "idle"; M.bilbo.position.y = 0; } }, cam: h.cm([-13.4, 1.6, -13.2], [-13.6, 1.5, -13.6], [-15, 1, -16]) },
      { env: E, dur: 8.5, start: function () { h.put("shoemi", Tp().scene, -14.2, 0, -15, -1.4, "happy"); M.bilbo.rotation.y = 0.8; }, update: function (k) { M.shoemi.userData.mode = k < 0.5 ? "happy" : "idle"; }, cam: h.cm([-13, 1.4, -14], [-13.2, 1.3, -14.4], [-14.6, 0.9, -15.6]) },
      { env: E, dur: 8.5, start: function () { M.bilbo.userData.mode = "idle"; M.bilbo.rotation.y = 0; }, cam: h.cm([-14.6, 1.6, -13.4], [-14.8, 1.5, -13.8], [-15, 1.3, -16]) },
    ];
  }, ["woven", "woven", "soup", "web"]);

  CINE.def("loom", function (h) {
    var M = h.M, E = h.env("tapestry");
    return [
      { env: E, dur: 8.5, start: function () { var O = Tp().objs; O.loom.visible = true; h.actors(Tp().scene, 15, 0, -10, Math.PI, "idle", ["manya", "katie", "kuromi", "miffy", "zero", "bilbo"]); }, update: function (k) { Tp().objs.tangler.userData.mode = "frantic"; },
        cam: h.cm([15, 3, -4], [10, 6, -6], [10, 4, -30], [0, 8, -44]) },
      { env: E, dur: 8.5, start: function () { var I = GAME.isla; I.position.set(0, 0, -30); I.rotation.y = Math.PI; GAME.members().forEach(function (id, n) { var f = M[id]; f.position.set((n % 2 ? 1 : -1) * (1.4 + Math.floor(n / 2) * 1.1), id === "zero" ? 1.25 : 0, -29 + Math.floor(n / 2) * 0.6); f.rotation.y = Math.PI; }); Tp().objs.tangler.userData.mode = "sad"; },
        cam: h.cm([3, 2, -26], [2, 2.4, -27], [0, 6, -40]) },
      { env: E, dur: 8.5, cam: h.cm([0, 9, -36], [0, 10, -35], [0, 8, -44]) },
      { env: E, dur: 8.5, update: function (k) { var tg = Tp().objs.tangler; tg.traverse(function (x) { if (x.isMesh && x.material) { x.material.transparent = true; x.material.opacity = 1 - k; } }); }, end: function () { var O = Tp().objs; O.loom.visible = false; O.tangler.traverse(function (x) { if (x.isMesh && x.material) { x.material.opacity = x === O.tangler.userData.parts.rainbow ? 0 : 1; } }); }, cam: h.cm([0, 3, -27], [0, 2.4, -28], [0, 2, -40]) },
      { env: E, dur: 8.5, start: function () { var O = Tp().objs; h.actors(Tp().scene, -6, 0.4, 37, 0.6, "sit", ["manya", "katie"]); M.manya.position.set(-6.6, 0.4, 38.4); M.katie.position.set(-7.6, 0.4, 37); M.katie.userData.mode = "sit"; M.manya.rotation.y = 2.6; },
        cam: h.cm([-3, 2, 41], [-3.4, 1.8, 40.4], [-6.6, 1.2, 37.6]) },
      { env: E, dur: 8.5, cam: h.cm([-5.4, 1.5, 39.6], [-5.6, 1.4, 39.2], [-6.6, 1.2, 38.2]) },
      { env: E, dur: 8.5, start: function () { var O = Tp().objs; O.ott.position.set(-5.2, 0.4, 36.4); O.ott.rotation.y = 0.4; }, cam: h.cm([-3.6, 2.4, 33.6], [-3.8, 2.2, 34], [-5.6, 1.4, 36.8]) },
      { env: h.env("house"), dur: 9, start: function () { var Hs = KIT.get("house"); Hs.objs.setTime("morning"); Hs.objs.mom.visible = true; Hs.objs.mom.position.set(11.6, 0, -4.6); h.actors(Hs.scene, 8.6, 0, -0.4, Math.PI, "idle", ["kuromi", "baku", "miffy", "george", "shoemi"]); M.kuromi.position.set(9, 0.86, -1.4); M.george.position.set(10.4, 0.86, -1.6); M.shoemi.position.set(11, 0.86, -1.2); M.miffy.position.set(9.6, 0.86, -1.8); M.baku.position.set(10.2, 0, -2.2); M.kuromi.userData.mode = "happy"; },
        cam: h.cm([10, 3.2, 3.4], [10, 2.6, 2.4], [10, 0.9, -1.5]) },
    ];
  }, ["web", "web", "goodbye", "web", "goodbye", "goodbye", "goodbye", "bee"]);
})();
