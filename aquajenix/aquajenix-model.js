/* Aquajenix — робот, который доставляет порцию гидрогеля Hydrogenix к стеблю растения (GLB, метры, Y вверх, нос в +X).
   Узлы в файле называются «<id>-<номер>», здесь они собираются в группы по id. */
(function () {
  'use strict';

  // ex — смещение при разборе, метры (x вперёд, y вверх, z влево)
  const PARTS = [
    { id: 'shell', name: 'Корпус', d: 'Печатается на 3D-принтере, около 170 × 128 × 70 мм. Внутри — контейнер для таблеток и дозатор, в дне — выходное окно.', ex: [0, 0, 0] },
    { id: 'lid', name: 'Крышка', d: 'Крышка с горловиной: через неё в контейнер засыпают сухие таблетки гидрогеля.', ex: [0, 0.11, 0] },
    { id: 'hopper', name: 'Контейнер', d: 'Воронка: таблетки под своим весом скатываются вниз, к ячейке дозатора.', ex: [0, 0.07, 0] },
    { id: 'caps', name: 'Таблетки Hydrogenix', d: 'Высушенные таблетки одного размера из геля Hydrogenix (агар-агар, глицерин, волокна листьев кукурузы). Одна таблетка — одна порция.', ex: [0, 0.16, 0] },
    { id: 'slider', name: 'Сырғытпа-дозатор', d: 'Пластина с одной ячейкой ровно под одну таблетку. Под контейнером ячейка наполняется, по команде сдвигается к выходному окну, таблетка падает, ячейка возвращается.', ex: [0, 0.02, 0.14] },
    { id: 'servo', name: 'Сервопривод SG90', d: 'Двигает дозатор через тягу. Сигнал — с ESP32.', ex: [-0.04, 0.03, 0.04] },
    { id: 'chute', name: 'Науа (жёлоб)', d: 'Наклонный жёлоб под выходным окном: направляет таблетку к почве у стебля растения.', ex: [0.12, 0, 0] },
    { id: 'esp', name: 'ESP32', d: 'Открывает свою сеть Wi-Fi, пульт работает в браузере телефона. Интернет не нужен.', ex: [-0.05, 0.09, -0.04] },
    { id: 'drv', name: 'Драйвер TB6612FNG', d: 'Управляет двумя моторами TT: вперёд, назад, повороты.', ex: [-0.05, 0.08, 0.05] },
    { id: 'bat', name: 'Батарея', d: 'Питание моторов, ESP32 и сервопривода.', ex: [0.08, 0.06, 0] },
    { id: 'motL', name: 'Мотор TT левый', d: 'Мотор-редуктор, крутит левое колесо.', ex: [0, 0, 0.05] },
    { id: 'motR', name: 'Мотор TT правый', d: 'Мотор-редуктор, крутит правое колесо.', ex: [0, 0, -0.05] },
    { id: 'whL', name: 'Колесо левое', d: 'Колесо платформы.', ex: [0, 0, 0.09] },
    { id: 'whR', name: 'Колесо правое', d: 'Колесо платформы.', ex: [0, 0, -0.09] },
    { id: 'caster', name: 'Опоры', d: 'Две шаровые опоры спереди.', ex: [0.04, -0.03, 0] },
    { id: 'sw', name: 'Выключатель', d: 'Включает питание робота.', ex: [-0.04, 0, 0] },
    { id: 'led', name: 'Светодиоды статуса', d: 'Показывают связь и выдачу порции.', ex: [0, 0.12, 0] }
  ];
  const BY_ID = Object.fromEntries(PARTS.map(p => [p.id, p]));

  function load(THREE, url) {
    return loadOne(THREE, url).catch(err => /\.glb$/.test(url) ? loadOne(THREE, url.replace(/\.glb$/, '.gltf.json')) : Promise.reject(err));
  }
  function loadOne(THREE, url) {
    return new Promise((resolve, reject) => {
      if (!THREE.GLTFLoader) return reject(new Error('GLTFLoader не загружен'));
      new THREE.GLTFLoader().load(url, gltf => {
        const root = new THREE.Group(); root.name = 'Aquajenix';
        const parts = {};
        const group = id => { if (!parts[id]) { const g = new THREE.Group(); g.name = id; g.userData.pid = id; root.add(g); parts[id] = g; } return parts[id]; };
        const nodes = [];
        gltf.scene.traverse(o => { if (o.isMesh) nodes.push(o); });
        nodes.forEach(o => {
          let n = o; while (n.parent && n.parent !== gltf.scene) n = n.parent;
          const id = (n.name || o.name).split('-')[0];
          group(BY_ID[id] ? id : 'shell').attach(o);
        });
        root.traverse(o => {
          if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.userData.pid = o.parent.userData.pid; }
        });
        // оси колёс — чтобы крутить колёса в игре
        const wheels = {};
        ['whL', 'whR'].forEach(id => {
          const g = parts[id]; if (!g) return;
          const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3());
          const pivot = new THREE.Group(); pivot.position.copy(c); g.add(pivot);
          [...g.children].filter(ch => ch !== pivot).forEach(ch => pivot.attach(ch));
          wheels[id] = pivot;
        });
        Object.values(parts).forEach(g => { g.userData.base = g.position.clone(); const d = BY_ID[g.userData.pid]; g.userData.ex = d ? new THREE.Vector3(...d.ex) : new THREE.Vector3(); });
        resolve({ root, parts, wheels });
      }, undefined, reject);
    });
  }

  // 0 — собран, 1 — разобран
  function setExplode(model, f) {
    Object.values(model.parts).forEach(g => { g.position.copy(g.userData.base).addScaledVector(g.userData.ex, f); });
  }

  window.AquajenixModel = { load, setExplode, PARTS, BY_ID };
})();
