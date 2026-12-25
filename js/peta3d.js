/* Peta 3D ZAPIN — memakai Three.js dan GLB yang diekspor dari Blender. */
(function () {
  'use strict';

  const POS_MAP = [
    { id: 1, names: ['Peta_Gerbang'], fallback: [-13, 0, -12] },
    { id: 2, names: ['Peta_Bangunan_Sekolah'], fallback: [-5, 0, -1] },
    { id: 3, names: ['Peta_Pojok_Baca'], fallback: [-13, 0, -9] },
    { id: 4, names: ['Peta_Pojok_Kreasi'], fallback: [13, 0, -9] },
    { id: 5, names: ['Peta_Panggung'], fallback: [0, 0, 10] },
    { id: 6, names: ['Peta_Rumah_G'], fallback: [13, 0, -4] }
  ];

  const ROOMS = [
    { title: 'Planning Pembelajaran', door: 'Door_Peta_Rumah_C_Hinge', spawn: 'Interior_Rumah_Planning_Pembelajaran_Spawn', exit: 'Interior_Rumah_Planning_Pembelajaran_ExitPortal' },
    { title: 'Kegiatan Pendahuluan', door: 'Door_Peta_Rumah_D_Hinge', spawn: 'Interior_Rumah_Kegiatan_Pendahuluan_Spawn', exit: 'Interior_Rumah_Kegiatan_Pendahuluan_ExitPortal' },
    { title: 'Kegiatan Inti', door: 'Door_Peta_Rumah_B_Hinge', spawn: 'Interior_Rumah_Kegiatan_Inti_Spawn', exit: 'Interior_Rumah_Kegiatan_Inti_ExitPortal' },
    { title: 'Kegiatan Penutup', door: 'Door_Peta_Rumah_A_Hinge', spawn: 'Interior_Rumah_Kegiatan_Penutup_Spawn', exit: 'Interior_Rumah_Kegiatan_Penutup_ExitPortal' },
    { title: 'Rumah Game Jelajah Dunia', door: 'Door_Peta_Rumah_F_Hinge', spawn: 'Interior_Rumah_Game_Jelajah_Dunia_Spawn', exit: 'Interior_Rumah_Game_Jelajah_Dunia_ExitPortal' },
    { title: 'Rumah Game Jelajah Dunia 2', door: 'Door_Peta_Rumah_G_Hinge', spawn: 'Interior_Rumah_Game_Jelajah_Dunia_2_Spawn', exit: 'Interior_Rumah_Game_Jelajah_Dunia_2_ExitPortal' },
    { title: 'Pojok Baca', door: 'Door_Peta_Pojok_Baca_Hinge', spawn: 'Interior_Pojok_Baca_Spawn', exit: 'Interior_Pojok_Baca_ExitPortal' },
    { title: 'Pojok Kreasi', door: 'Door_Peta_Pojok_Kreasi_Hinge', spawn: 'Interior_Pojok_Kreasi_Spawn', exit: 'Interior_Pojok_Kreasi_ExitPortal' }
  ];

  function ensureStyle() {
    if (document.getElementById('p3d-style')) return;
    const style = document.createElement('style');
    style.id = 'p3d-style';
    style.textContent = `
      .p3d-wrap{position:relative;width:100%;height:min(72vh,760px);min-height:420px;border-radius:18px;overflow:hidden;background:#9ed8ff;box-shadow:0 10px 30px rgba(0,0,0,.15)}
      .p3d-wrap canvas{display:block;width:100%;height:100%}
      .p3d-hud{position:absolute;inset:0;pointer-events:none;font-family:inherit}
      .p3d-hud-top{position:absolute;left:12px;top:12px;right:12px;display:flex;gap:10px;align-items:flex-start;justify-content:space-between}
      .p3d-title,.p3d-help{background:rgba(255,255,255,.9);padding:8px 12px;border-radius:12px;color:#5a3a12;box-shadow:0 4px 12px rgba(0,0,0,.12)}
      .p3d-title{font-weight:800}.p3d-help{font-size:13px;max-width:520px}
      .p3d-hud-bottom{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:10px;align-items:end;justify-content:space-between}
      .p3d-near{background:rgba(0,0,0,.62);color:#fff;padding:10px 12px;border-radius:12px;font-size:14px;max-width:70%}
      .p3d-actions{display:flex;gap:8px;pointer-events:auto}.p3d-actions .btn{pointer-events:auto}
      .p3d-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(#bfe9ff,#dff6ff);color:#4a3212;font-weight:700;font-size:18px}
      .p3d-touch{position:absolute;right:12px;bottom:72px;display:none;gap:6px;pointer-events:auto}
      .p3d-touch button{width:52px;height:52px;border-radius:14px;border:0;background:rgba(255,255,255,.9);font-size:20px;box-shadow:0 4px 10px rgba(0,0,0,.15);touch-action:none}
      .p3d-touch-row{display:flex;gap:6px;justify-content:center}
      .p3d-touch .p3d-run{width:100%;height:42px;font-size:13px;font-weight:800;background:#ffc84a;color:#5a3a12}
      @media(max-width:800px){.p3d-touch{display:flex;flex-direction:column;align-items:center}.p3d-help{display:none}.p3d-wrap{height:min(68vh,640px);min-height:360px}}
    `;
    document.head.appendChild(style);
  }

  async function loadThree() {
    const [THREE, controls, gltf] = await Promise.all([
      import('https://unpkg.com/three@0.160.0/build/three.module.js'),
      import('https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js'),
      import('https://unpkg.com/three@0.160.0/examples/jsm/loaders/GLTFLoader.js')
    ]);
    return { THREE, OrbitControls: controls.OrbitControls, GLTFLoader: gltf.GLTFLoader };
  }

  function findObject(root, name) {
    return root.getObjectByName(name) || null;
  }

  function worldPosition(object, THREE) {
    return object ? object.getWorldPosition(new THREE.Vector3()) : null;
  }

  function stablePhase(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
    return hash / 4294967296;
  }

  function animationGroup(name) {
    return name.replace(/\.\d+$/, '').replace(/_(Jalan_Idle|Kepala_Toleh|Kepala_Makan|MataBuka_Kedip|MataTutup_Kedip|Lompat)$/, '');
  }

  window.Peta3D = {
    async mount(container, options) {
      options = options || {};
      ensureStyle();
      container.innerHTML = '<div class="p3d-wrap"><div class="p3d-loading" id="p3dLoading">Memuat dunia 3D...</div></div>';
      const wrap = container.querySelector('.p3d-wrap');
      const loading = container.querySelector('#p3dLoading');
      let THREE, OrbitControls, GLTFLoader;
      try {
        const libs = await loadThree();
        THREE = libs.THREE; OrbitControls = libs.OrbitControls; GLTFLoader = libs.GLTFLoader;
      } catch (error) {
        loading.textContent = 'Three.js gagal dimuat. Periksa koneksi internet.';
        console.error(error);
        return { destroy() {} };
      }

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(wrap.clientWidth, wrap.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      wrap.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x9ed8ff);
      const camera = new THREE.PerspectiveCamera(50, wrap.clientWidth / wrap.clientHeight, 0.1, 700);
      camera.position.set(0, 8, 12);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.maxPolarAngle = Math.PI * 0.49;
      controls.target.set(0, 0, 0);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x7aa85a, 1.15));
      const sun = new THREE.DirectionalLight(0xfff2d8, 1.25);
      sun.position.set(10, 20, 10);
      scene.add(sun);

      const state = {
        player: null, root: null, mixer: null, characterActions: Object.create(null), activeCharacterAction: null,
        keys: Object.create(null), touch: Object.create(null), entityColliders: [], obstacleMeshes: [], boundaryObjects: [], mapBounds: null,
        raycaster: new THREE.Raycaster(), positions: [], doors: [], exitPos: null, room: null,
        roomReturn: null, roomSpawn: null, roomMoved: false, near: null, disposed: false,
        raf: 0, clock: new THREE.Clock()
      };

      const hud = document.createElement('div');
      hud.className = 'p3d-hud';
      hud.innerHTML = `
        <div class="p3d-hud-top"><div class="p3d-title">Jelajah Dunia 3D</div><div class="p3d-help">W/A/S/D atau tombol panah untuk bergerak, tahan Shift untuk berlari. Dekati bangunan lalu tekan Enter.</div></div>
        <div class="p3d-hud-bottom"><div id="p3dNear" class="p3d-near">Jelajahi peta...</div><div class="p3d-actions">
          <button class="btn green sm" id="p3dEnter" style="display:none">Masuk</button><button class="btn sm" id="p3dReset">Reset Kamera</button></div></div>
        <div class="p3d-touch"><button data-m="up">▲</button><div class="p3d-touch-row"><button data-m="left">◀</button><button data-m="down">▼</button><button data-m="right">▶</button></div><button class="p3d-run" data-run="1">LARI</button></div>`;
      wrap.appendChild(hud);
      const nearLabel = hud.querySelector('#p3dNear');
      const enterButton = hud.querySelector('#p3dEnter');

      function focusCamera(smooth) {
        if (!state.player) return;
        const p = state.player.getWorldPosition(new THREE.Vector3());
        const offset = state.room ? new THREE.Vector3(0, 2.2, 3.4) : new THREE.Vector3(0, 7.5, 10);
        camera.position.copy(p).add(offset);
        controls.target.copy(p).add(new THREE.Vector3(0, state.room ? 0.8 : 1, 0));
        controls.update();
      }

      function setNear(target) {
        if ((target && state.near && target.kind === state.near.kind && target.id === state.near.id) || (!target && !state.near)) return;
        state.near = target;
        if (!target) {
          nearLabel.textContent = state.room ? `Di dalam: ${state.room.title}. Cari portal keluar.` : 'Jelajahi peta; dekati pos atau pintu rumah.';
          enterButton.style.display = 'none';
          return;
        }
        nearLabel.textContent = target.kind === 'room'
          ? `Pintu ${target.title}. Tekan Enter untuk masuk.`
          : target.kind === 'exit'
            ? 'Portal keluar. Tekan Enter untuk kembali ke peta.'
            : `${target.label}. Tekan Enter untuk membuka misi.`;
        enterButton.textContent = target.kind === 'room' ? 'Masuk Rumah' : target.kind === 'exit' ? 'Kembali ke Peta' : 'Buka Misi';
        enterButton.style.display = 'inline-block';
      }

      function playCharacterAction(name) {
        const next = state.characterActions[name] || state.characterActions.Idle;
        if (!next || state.activeCharacterAction === name) return;
        const current = state.characterActions[state.activeCharacterAction];
        if (current && current !== next) current.fadeOut(0.14);
        next.reset().fadeIn(0.14).play();
        state.activeCharacterAction = name;
      }

      function enterRoom(room) {
        const spawn = findObject(state.root, room.spawn);
        if (!spawn) {
          nearLabel.textContent = `Interior ${room.title} tidak ditemukan di model.`;
          return;
        }
        state.roomReturn = state.player.position.clone();
        state.room = room;
        state.roomSpawn = worldPosition(spawn, THREE);
        state.player.position.copy(state.roomSpawn);
        state.roomMoved = false;
        state.exitPos = worldPosition(findObject(state.root, room.exit), THREE);
        setNear(null);
        focusCamera(false);
      }

      function leaveRoom() {
        if (!state.room || !state.roomReturn) return;
        state.player.position.copy(state.roomReturn);
        state.room = null;
        state.exitPos = null;
        state.roomReturn = null;
        state.roomSpawn = null;
        state.roomMoved = false;
        setNear(null);
        focusCamera(false);
      }

      function activateNear() {
        if (!state.near) return;
        const target = state.near;
        if (target.kind === 'room') enterRoom(target.room);
        else if (target.kind === 'exit') leaveRoom();
        else if (target.kind === 'pos' && options.onEnterPos) options.onEnterPos(target.id);
      }
      enterButton.addEventListener('click', activateNear);
      hud.querySelector('#p3dReset').addEventListener('click', () => focusCamera(false));
      hud.querySelectorAll('[data-m]').forEach(button => {
        const direction = button.dataset.m;
        const release = event => { if (event) event.preventDefault(); state.touch[direction] = false; };
        button.addEventListener('pointerdown', event => { event.preventDefault(); state.touch[direction] = true; });
        button.addEventListener('pointerup', release);
        button.addEventListener('pointerleave', release);
        button.addEventListener('pointercancel', release);
      });
      const runButton = hud.querySelector('[data-run]');
      if (runButton) {
        const runOff = event => { if (event) event.preventDefault(); state.touch.run = false; };
        runButton.addEventListener('pointerdown', event => { event.preventDefault(); state.touch.run = true; });
        runButton.addEventListener('pointerup', runOff);
        runButton.addEventListener('pointerleave', runOff);
        runButton.addEventListener('pointercancel', runOff);
      }

      function onKeyDown(event) {
        const key = event.key.toLowerCase();
        if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key)) state.keys[key] = true;
        if ((key === 'enter' || key === 'e') && !event.repeat) activateNear();
      }
      function onKeyUp(event) { state.keys[event.key.toLowerCase()] = false; }
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      function collectHotspots(root) {
        state.positions = POS_MAP.map(item => {
          const object = item.names.map(name => findObject(root, name)).find(Boolean);
          return { kind: 'pos', id: item.id, label: `Pos ${item.id}`, pos: worldPosition(object, THREE) || new THREE.Vector3(...item.fallback) };
        });
        state.doors = ROOMS.map((room, index) => {
          const object = findObject(root, room.door);
          return object ? { kind: 'room', id: `room-${index}`, title: room.title, room, pos: worldPosition(object, THREE) } : null;
        }).filter(Boolean);
      }

      function collectColliders(root) {
        state.entityColliders = [];
        state.obstacleMeshes = [];
        const staticObstacle = /^(Peta_(Gerbang|Bangunan_Sekolah|Rumah_|Pojok_|Pagar|Kolam|Panggung|Kebun|Pohon|Tumbuhan|Properti|Ikon|Papan)|Door_Peta_|Interior_)/;
        root.traverse(object => {
          if (object.isObject3D && object.name.endsWith('_Jalan') && (object.name.startsWith('NPC_') || object.name.startsWith('Hewan_'))) {
            let radius = object.name.startsWith('NPC_') ? 0.34 : /Sapi/.test(object.name) ? 0.48 : /Domba/.test(object.name) ? 0.40 : /Ayam/.test(object.name) ? 0.24 : 0.34;
            const scale = object.getWorldScale(new THREE.Vector3());
            radius *= Math.max(scale.x, scale.z);
            state.entityColliders.push({ object, radius });
          }
          if (!object.isMesh || !staticObstacle.test(object.name) || /_(Floor|Rug|Bubble|BubbleTxt|Title|Txt|BG)$/.test(object.name)) return;
          for (let parent = object; parent; parent = parent.parent) if (parent === state.player) return;
          state.obstacleMeshes.push(object);
        });
      }

      function addMapBoundary(root) {
        const ground = findObject(root, 'Peta_Tanah');
        if (!ground) return;
        const box = new THREE.Box3().setFromObject(ground);
        // Expand visual/play boundary a bit beyond the ground so the enlarged map feels roomy.
        const pad = 2.2;
        box.min.x -= pad; box.max.x += pad; box.min.z -= pad; box.max.z += pad;
        const inset = 0.55;
        const minX = box.min.x + inset, maxX = box.max.x - inset;
        const minZ = box.min.z + inset, maxZ = box.max.z - inset;
        state.mapBounds = { minX, maxX, minZ, maxZ };

        // Low-poly green ridge around the island makes the edge visible and impassable.
        const geometry = new THREE.IcosahedronGeometry(1, 1);
        const materials = [0x53793a, 0x668745, 0x587c3d, 0x73934d].map(color =>
          new THREE.MeshStandardMaterial({ color, roughness: 0.95 })
        );
        const addHill = (x, z, index, sx, sz) => {
          const hill = new THREE.Mesh(geometry, materials[index % materials.length]);
          hill.name = 'P3D_MapBoundaryHill';
          hill.scale.set(sx, 1.35, sz);
          hill.position.set(x, box.max.y + 0.05, z);
          scene.add(hill);
          state.boundaryObjects.push(hill);
          state.obstacleMeshes.push(hill);
        };
        let i = 0;
        for (let z = box.min.z + 1.0; z <= box.max.z - 1.0; z += 2.6) {
          addHill(minX - 0.45, z, i++, 2.1, 2.0);
          addHill(maxX + 0.45, z, i++, 2.1, 2.0);
        }
        for (let x = box.min.x + 1.0; x <= box.max.x - 1.0; x += 2.6) {
          addHill(x, minZ - 0.45, i++, 2.0, 2.1);
          addHill(x, maxZ + 0.45, i++, 2.0, 2.1);
        }
      }

      function isBlockedByWorld(delta) {
        if (!delta.lengthSq()) return false;
        const current = state.player.getWorldPosition(new THREE.Vector3());
        const candidate = current.clone().add(delta);
        if (!state.room && state.mapBounds && (
          candidate.x < state.mapBounds.minX || candidate.x > state.mapBounds.maxX ||
          candidate.z < state.mapBounds.minZ || candidate.z > state.mapBounds.maxZ
        )) return true;
        const playerRadius = 0.30;
        for (const collider of state.entityColliders) {
          const other = collider.object.getWorldPosition(new THREE.Vector3());
          const before = Math.hypot(current.x - other.x, current.z - other.z);
          const after = Math.hypot(candidate.x - other.x, candidate.z - other.z);
          const minGap = playerRadius + collider.radius;
          // If already overlapping, allow movement that separates the characters.
          if (after < minGap && after < before - 0.001) return true;
        }
        const distance = delta.length();
        const direction = delta.clone().normalize();
        for (const height of [0.35, 0.85, 1.35]) {
          const origin = current.clone().add(new THREE.Vector3(0, height, 0));
          state.raycaster.set(origin, direction);
          state.raycaster.near = 0.015;
          state.raycaster.far = distance + playerRadius;
          const hit = state.raycaster.intersectObjects(state.obstacleMeshes, false)[0];
          if (hit && hit.distance < distance + playerRadius) return true;
        }
        return false;
      }

      function nearestTarget(position) {
        if (state.room) {
          if (!state.exitPos || !state.roomMoved) return null;
          const distance = position.distanceTo(state.exitPos);
          return distance < 1.8 ? { kind: 'exit', id: 'exit', pos: state.exitPos } : null;
        }
        let nearest = null, distance = 1e9;
        for (const door of state.doors) {
          const d = position.distanceTo(door.pos);
          if (d < 2.4 && d < distance) { nearest = door; distance = d; }
        }
        if (nearest) return nearest;
        for (const point of state.positions) {
          const d = position.distanceTo(point.pos);
          if (d < 3.2 && d < distance) { nearest = point; distance = d; }
        }
        return nearest;
      }

      const loader = new GLTFLoader();
      loader.load(options.glbUrl || 'assets/3d/Peta_ZAPIN.glb', gltf => {
        if (state.disposed) return;
        state.root = gltf.scene;
        scene.add(state.root);
        state.player = findObject(state.root, 'Bocil_Rig') || findObject(state.root, 'Bocil_Character_Mesh') || findObject(state.root, 'Bocil_Character') || null;
        if (!state.player) {
          state.player = new THREE.Object3D();
          state.root.add(state.player);
          nearLabel.textContent = 'Model Bocil tidak ditemukan; karakter sementara digunakan.';
        }
        collectHotspots(state.root);
        if (gltf.animations && gltf.animations.length) {
          state.mixer = new THREE.AnimationMixer(state.root);
          gltf.animations.forEach(clip => {
            if (['Idle', 'Walk', 'Run'].includes(clip.name)) {
              state.characterActions[clip.name] = state.mixer.clipAction(clip);
            } else if (/^Anim_(NPC|Hewan|Ikan|Burung|Peta)_/.test(clip.name)) {
              // Offset every character's action group so NPCs/herds don't move in sync.
              const action = state.mixer.clipAction(clip);
              action.time = stablePhase(animationGroup(clip.name)) * clip.duration;
              action.play();
            }
          });
          playCharacterAction('Idle');
        }
        state.root.updateMatrixWorld(true);
        collectColliders(state.root);
        addMapBoundary(state.root);
        focusCamera(false);
        loading.style.display = 'none';
      }, progress => {
        loading.textContent = progress.total
          ? `Memuat dunia 3D... ${Math.round(progress.loaded / progress.total * 100)}%`
          : `Memuat dunia 3D... ${(progress.loaded / 1024 / 1024).toFixed(1)} MB`;
      }, error => {
        console.error(error);
        loading.textContent = 'Gagal memuat GLB. Pastikan assets/3d/Peta_ZAPIN.glb tersedia.';
      });

      function move(dt) {
        if (!state.player) return;
        const running = !!(state.keys.shift || state.touch.run);
        const step = (running ? 4.8 : 1.8) * dt;
        let forward = 0, side = 0;
        if (state.keys.w || state.keys.arrowup || state.touch.up) forward += step;
        if (state.keys.s || state.keys.arrowdown || state.touch.down) forward -= step;
        if (state.keys.a || state.keys.arrowleft || state.touch.left) side -= step;
        if (state.keys.d || state.keys.arrowright || state.touch.right) side += step;
        const requestedMove = !!(forward || side);
        playCharacterAction(requestedMove ? (running ? 'Run' : 'Walk') : 'Idle');
        if (requestedMove) {
          const direction = new THREE.Vector3();
          camera.getWorldDirection(direction); direction.y = 0; direction.normalize();
          const right = new THREE.Vector3().crossVectors(direction, new THREE.Vector3(0, 1, 0)).normalize();
          const delta = direction.multiplyScalar(forward).add(right.multiplyScalar(side));
          if (delta.lengthSq()) {
            delta.normalize().multiplyScalar(step);
            const moves = [delta, new THREE.Vector3(delta.x, 0, 0), new THREE.Vector3(0, 0, delta.z)];
            let applied = null;
            for (const candidate of moves) {
              if (candidate.lengthSq() > 1e-8 && !isBlockedByWorld(candidate)) {
                state.player.position.add(candidate);
                applied = candidate;
                if (candidate === delta) break; // unobstructed; no need to test slide directions
              }
            }
            if (applied) state.player.rotation.y = Math.atan2(applied.x, applied.z);
            if (state.room && state.roomSpawn) state.roomMoved = state.roomMoved || state.player.getWorldPosition(new THREE.Vector3()).distanceTo(state.roomSpawn) > 1.1;
          }
        }
        if (state.root) state.root.updateMatrixWorld(true);
        const playerPosition = state.player.getWorldPosition(new THREE.Vector3());
        if (state.room && state.roomMoved && state.exitPos && playerPosition.distanceTo(state.exitPos) < 1.8) {
          setNear({ kind: 'exit', id: 'exit', pos: state.exitPos });
        } else {
          setNear(nearestTarget(playerPosition));
        }
        const offset = state.room ? new THREE.Vector3(0, 2.2, 3.4) : new THREE.Vector3(0, 7.5, 10);
        const desired = playerPosition.clone().add(offset);
        camera.position.lerp(desired, 0.08);
        controls.target.lerp(playerPosition.clone().add(new THREE.Vector3(0, state.room ? 0.8 : 1, 0)), 0.12);
        controls.update();
      }

      function resize() {
        const width = wrap.clientWidth, height = wrap.clientHeight;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
      window.addEventListener('resize', resize);

      function tick() {
        if (state.disposed) return;
        state.raf = requestAnimationFrame(tick);
        const delta = Math.min(state.clock.getDelta(), 0.05);
        if (state.mixer) state.mixer.update(delta);
        move(delta);
        renderer.render(scene, camera);
      }
      tick();

      return {
        destroy() {
          if (state.disposed) return;
          state.disposed = true;
          cancelAnimationFrame(state.raf);
          window.removeEventListener('resize', resize);
          window.removeEventListener('keydown', onKeyDown);
          window.removeEventListener('keyup', onKeyUp);
          renderer.dispose();
          wrap.innerHTML = '';
        }
      };
    }
  };
})();
