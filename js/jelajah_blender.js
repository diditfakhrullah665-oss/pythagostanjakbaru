/* Ganti layar Jelajah Dunia (yang sebelumnya kanvas pixel 2D) dengan dunia Blender 3D. */
(function () {
  'use strict';
  if (!window.PP || !PP.screens) return;

  PP.screens.jelajah = function () {
    let viewer = null, disposed = false;
    return {
      html: `<div class="wrap wide">
        <div class="panel pad-s" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">
          <div><b>Jelajah Dunia 3D</b><div class="small muted">Dunia Blender ZAPIN</div></div>
          <button class="btn sm" id="p3dBack">Kembali ke Menu</button>
        </div>
        <div class="panel pad-s"><div id="p3dJelajah"></div></div>
      </div>`,
      mount(root) {
        const host = root.querySelector('#p3dJelajah');
        const back = root.querySelector('#p3dBack');
        if (back) back.addEventListener('click', () => PP.go('menu'));
        if (!window.Peta3D || !host) {
          if (host) host.innerHTML = '<div class="panel pad">Viewer 3D belum tersedia. Muat ulang halaman.</div>';
          return;
        }
        Promise.resolve(window.Peta3D.mount(host, {
          glbUrl: 'assets/3d/Peta_ZAPIN.glb',
          onEnterPos(id) {
            const element = { dataset: { id: String(id) } };
            if (PP.acts && PP.acts['pos-open']) PP.acts['pos-open'](element);
          }
        })).then(instance => {
          if (disposed) instance && instance.destroy && instance.destroy();
          else viewer = instance;
        }).catch(error => {
          console.error(error);
          if (host) host.innerHTML = '<div class="panel pad">Dunia Blender gagal dimuat. Periksa koneksi internet dan assets/3d/Peta_ZAPIN.glb.</div>';
        });
      },
      unmount() {
        disposed = true;
        if (viewer && typeof viewer.destroy === 'function') viewer.destroy();
      }
    };
  };
})();
