/* Hydrogenix v1 — наземный носитель капсул и модуль сброса под дрон (GLB, метры, Y вверх, нос в +X).
   Узлы в файле называются «<id>-<номер>», здесь они собираются в группы по id. */
(function () {
  'use strict';

  // ex — смещение при разборе, метры (x вперёд, y вверх, z влево)
  const PARTS = [
    { id: 'shell', name: 'Корпус', d: 'Печатается на 3D-принтере из PLA, 170 × 128 × 70 мм. В середине дна — окно 38 × 38 мм под заслонку.', ex: [0, 0, 0] },
    { id: 'lid', name: 'Крышка с горловиной', d: 'Зелёная крышка с рамкой горловины 74 × 74 мм: через неё капсулы засыпают в бункер.', ex: [0, 0.11, 0] },
    { id: 'hopper', name: 'Бункер-воронка', d: 'Прозрачная воронка от 72 до 34 мм, около 14 капсул Ø16 мм. Стенки под углом, чтобы капсулы сами скатывались к заслонке.', ex: [0, 0.07, 0] },
    { id: 'caps', name: 'Капсулы Hydrogenix', d: 'Высушенный гидрогель: агар-агар, глицерин и волокна листьев кукурузы. В почве набирает воду и отдаёт её корням.', ex: [0, 0.16, 0] },
    { id: 'flap', name: 'Заслонка', d: 'Пластина 38 × 38 мм на оси. Открывается вниз и выпускает капсулы прямо под роботом.', ex: [0, -0.04, 0] },
    { id: 'servo', name: 'Сервопривод SG90', d: 'Через тягу поворачивает заслонку: 0° — закрыто, 90° — открыто. Сигнал с ESP32 (GPIO 13).', ex: [-0.03, 0.04, 0.05] },
    { id: 'esp', name: 'ESP32', d: 'Создаёт свою сеть Wi-Fi и веб-пульт на телефоне. Без интернета и приложений. Если команды не приходят дольше 0,5 с — робот останавливается.', ex: [-0.05, 0.09, -0.04] },
    { id: 'drv', name: 'Драйвер TB6612FNG', d: 'Управляет двумя моторами: направление и скорость через ШИМ.', ex: [-0.05, 0.08, 0.05] },
    { id: 'bat', name: 'Батарея 2 × 18650', d: '7,4 В в держателе. Питает моторы через драйвер, ESP32 и серво — через понижающий преобразователь.', ex: [0.08, 0.06, 0] },
    { id: 'motL', name: 'Мотор TT левый', d: 'Мотор-редуктор 1:48, 3–6 В.', ex: [0, 0, 0.05] },
    { id: 'motR', name: 'Мотор TT правый', d: 'Такой же мотор справа. Поворот — разной скоростью колёс.', ex: [0, 0, -0.05] },
    { id: 'whL', name: 'Колесо левое', d: 'Колесо Ø65 × 26 мм с резиновой шиной.', ex: [0, 0, 0.09] },
    { id: 'whR', name: 'Колесо правое', d: 'Колесо Ø65 × 26 мм с резиновой шиной.', ex: [0, 0, -0.09] },
    { id: 'caster', name: 'Шаровая опора', d: 'Третья точка опоры спереди.', ex: [0.04, -0.03, 0] },
    { id: 'sw', name: 'Выключатель', d: 'Включает питание всего робота.', ex: [-0.04, 0, 0] },
    { id: 'led', name: 'Светодиоды статуса', d: 'Зелёный — связь есть, жёлтый — заслонка открыта.', ex: [0, 0.12, 0] },
    { id: 'drone', name: 'Дрон с модулем сброса', d: 'Тот же бункер, заслонка и SG90 в кассете под дроном — для больших участков. Концепт, его ещё не собирали.', ex: [0, 0, 0] }
  ];
  const BY_ID = Object.fromEntries(PARTS.map(p => [p.id, p]));

  function load(THREE, url) {
    return loadOne(THREE, url).catch(err => /\.glb$/.test(url) ? loadOne(THREE, url.replace(/\.glb$/, '.gltf.json')) : Promise.reject(err));
  }
  function loadOne(THREE, url) {
    return new Promise((resolve, reject) => {
      if (!THREE.GLTFLoader) return reject(new Error('GLTFLoader не загружен'));
      new THREE.GLTFLoader().load(url, gltf => {
        const root = new THREE.Group(); root.name = 'Hydrogenix';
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
        resolve({ root, parts, wheels, drone: parts.drone || null });
      }, undefined, reject);
    });
  }

  // 0 — собран, 1 — разобран
  function setExplode(model, f) {
    Object.values(model.parts).forEach(g => { g.position.copy(g.userData.base).addScaledVector(g.userData.ex, f); });
  }

  window.HydrogenixModel = { load, setExplode, PARTS, BY_ID };
})();
