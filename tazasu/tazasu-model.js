/* TazaSu v1.2 — загрузка модели из Blender (GLB) для игры и страницы робота.
   Оси GLB: X вдоль корпуса (нос около 0, корма около 0,9 м), Y вверх, Z поперёк. Единицы — метры.
   Модель сдвигается так, чтобы центр корпуса был в начале координат; нос смотрит в −X. */
(function () {
  'use strict';

  // описание узлов (как в блюпринте); ex — смещение при разборе, мм в осях Blender (x, y, z)
  const PARTS = [
    { id: 'pL', name: 'Понтон левый', d: 'Труба ПВХ ⌀110 × 800 мм с двумя заглушками. Даёт около 7,6 л плавучести.', ex: [0, 170, 0] },
    { id: 'pR', name: 'Понтон правый', d: 'Такой же понтон с другой стороны. Оси понтонов на расстоянии 390 мм.', ex: [0, -170, 0] },
    { id: 'frame', name: 'Рама', d: 'Алюминиевый уголок 20 × 20: 2 продольные балки по 800 мм и 3 поперечины по 410 мм.', ex: [0, 0, 0] },
    { id: 'bridge', name: 'Мостик и стойки панели', d: 'Четыре стойки по 270 мм: на средних перекладинах стоит блок электроники, на верхних — солнечная панель.', ex: [0, 0, 90] },
    { id: 'ebox', name: 'Блок электроники', d: 'Коробка IP65 200 × 120 × 75 мм: ESP32, 3 драйвера BTS7960, реле, АЦП ADS1115, LM2596, CN3791, аккумулятор 3S и GPS. OLED смотрит в окно на корме, тумблер аварийного стопа — на крышке.', ex: [0, 0, 200] },
    { id: 'ant', name: 'Антенна 2,4 ГГц', d: 'Внешняя антенна 5 dBi для Wi-Fi и Bluetooth, стоит сбоку от панели, чтобы металл не глушил сигнал.', ex: [0, 60, 200] },
    { id: 'sol', name: 'Солнечная панель', d: '20 Вт, 18 В, около 440 × 350 мм. Через CN3791 подзаряжает аккумулятор на воде и закрывает электронику от солнца и брызг.', ex: [0, 0, 360] },
    { id: 'bea', name: 'Маячок с зуммером', d: 'Лампа 12 В на реле. Горит, когда впереди препятствие, бункер полон или садится батарея.', ex: [0, 0, 380] },
    { id: 'led', name: 'Светодиоды статуса', d: '8 × WS2812B под передней кромкой панели: зелёный — вода в норме, жёлтый — отклонение, красный — тревога.', ex: [-90, 0, 300] },
    { id: 'conv', name: 'Конвейер', d: 'Лента из пластиковой сетки 200 мм с гребешками через 50 мм, 2 вала ⌀32 на подшипниках 608. Длина 480 мм, угол 35°.', ex: [-140, 0, 70] },
    { id: 'bin', name: 'Бункер', d: 'Перфорированная корзина около 15 л, примерно 360 × 250 × 165 мм. Снимается для выгрузки.', ex: [90, 0, 160] },
    { id: 'tof', name: 'Датчик заполнения', d: 'VL53L0X на кронштейне над бункером смотрит вниз и меряет высоту мусора.', ex: [0, 0, 170] },
    { id: 'mL', name: 'Гребное колесо левое', d: 'Колесо ⌀180 мм с 8 лопастями из PETG на моторе JGA25-370 (130 об/мин). Мотор над водой, пакеты не наматываются.', ex: [0, 130, 0] },
    { id: 'mR', name: 'Гребное колесо правое', d: 'Такое же колесо справа. Поворот — разной скоростью колёс.', ex: [0, -130, 0] },
    { id: 'son', name: 'Сонары', d: '2 × JSN-SR04T на носу понтонов. Стоп, если препятствие ближе 60 см.', ex: [-150, 0, 0] },
    { id: 'cell', name: 'Камера датчиков воды', d: 'Корпус из PETG на корме: щупы pH и солёности (EC K=10), датчик мутности и DS18B20. Вода входит спереди снизу и выходит сзади.', ex: [170, 0, -40] }
  ];
  const BY_ID = Object.fromEntries(PARTS.map(p => [p.id, p]));

  // имя узла Blender → id узла
  function partOf(name, z) {
    const side = z < 0 ? 'pL' : 'pR';
    const R = [
      [/^Плавающая бутылка|^Стаканчик|^Бутылка \d|^Крышка \d/, 'trash'],
      [/^Вода|^Пол$/, 'env'],
      [/^Мусор в бункере/, 'bintrash'],
      [/^Понтон|^Заглушка|^Хомут/, side],
      [/ mL$/, 'mL'], [/ mR$/, 'mR'],
      [/^Стойка датчика|^Кронштейн датчика|^VL53L0X/, 'tof'],
      [/^Продольная балка|^Поперечина/, 'frame'],
      [/^Стойка|^Перекладина/, 'bridge'],
      [/^Блок электроники|^Крышка коробки|^Тумблер|^OLED|^Кабельный ввод/, 'ebox'],
      [/^Антенна|^Основание антенны/, 'ant'],
      [/^Солнечная панель|^Элемент /, 'sol'],
      [/^Маячок/, 'bea'],
      [/^Лента WS2812B|^Светодиод/, 'led'],
      [/^Конвейер/, 'conv'],
      [/^Бункер/, 'bin'],
      [/^Сонар|^Излучатель сонара/, 'son'],
      [/^Кронштейн камеры|^Проточная камера|^Вход воды|^Щуп|^Сальник|^Датчик мутности|^Кабель DS18B20/, 'cell']
    ];
    for (const [re, id] of R) if (re.test(name)) return id;
    return 'frame';
  }

  // смещение «разобрать»: Blender (x, y, z) мм → three (x, z, −y) м
  const exVec = (THREE, ex) => new THREE.Vector3(ex[0], ex[2], -ex[1]).multiplyScalar(0.001);

  // если хостинг не отдаёт .glb, пробуем ту же модель в виде glTF-JSON (.gltf.json)
  function load(THREE, url) {
    return loadOne(THREE, url).catch(err => /\.glb$/.test(url) ? loadOne(THREE, url.replace(/\.glb$/, '.gltf.json')) : Promise.reject(err));
  }
  function loadOne(THREE, url) {
    return new Promise((resolve, reject) => {
      if (!THREE.GLTFLoader) return reject(new Error('GLTFLoader не загружен'));
      new THREE.GLTFLoader().load(url, gltf => {
        const src = gltf.scene;
        src.traverse(o => { o.name = o.name.replace(/_/g, ' '); }); // GLTFLoader меняет пробелы на «_»
        const root = new THREE.Group(); root.name = 'TazaSu';
        const parts = {}; const extra = { trash: [], bintrash: [] };
        const group = id => { if (!parts[id]) { const g = new THREE.Group(); g.name = id; g.userData.pid = id; root.add(g); parts[id] = g; } return parts[id]; };
        [...src.children].forEach(n => {
          const id = partOf(n.name, n.position.z);
          if (id === 'env') return;
          if (id === 'trash' || id === 'bintrash') { extra[id].push(n); group(id === 'trash' ? 'trash' : 'bin').add(n); return; }
          group(id).add(n);
        });
        // ступица, лопасти и обод колеса — вокруг оси, чтобы крутить
        const wheels = {};
        root.updateMatrixWorld(true);
        ['mL', 'mR'].forEach(id => {
          const g = parts[id]; if (!g) return;
          const pivot = new THREE.Group();
          const hub = g.children.find(c => /^Ступица/.test(c.name));
          pivot.position.set(0.6, 0.06, hub ? hub.position.z : 0);
          g.add(pivot); g.updateMatrixWorld(true);
          [...g.children].filter(c => /^Лопасть|^Ступица|^Обод/.test(c.name)).forEach(c => pivot.attach(c));
          wheels[id] = pivot;
        });
        // центр корпуса в начало координат
        const box = new THREE.Box3().setFromObject(root);
        const cx = (box.min.x + box.max.x) / 2;
        root.children.forEach(g => { g.position.x -= cx; });
        root.traverse(o => {
          if (o.isMesh) {
            o.castShadow = true; o.receiveShadow = true;
            let p = o; while (p && !p.userData.pid) p = p.parent; o.userData.pid = p ? p.userData.pid : null;
          }
        });
        Object.values(parts).forEach(g => { g.userData.base = g.position.clone(); const d = BY_ID[g.userData.pid]; g.userData.ex = d ? exVec(THREE, d.ex) : new THREE.Vector3(); });
        resolve({ root, parts, wheels, trash: extra.trash, binTrash: extra.bintrash, size: new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3()), conveyor: parts.conv });
      }, undefined, reject);
    });
  }

  // 0 — собран, 1 — разобран
  function setExplode(model, f) {
    Object.values(model.parts).forEach(g => { g.position.copy(g.userData.base).addScaledVector(g.userData.ex, f); });
  }

  window.TazaSuModel = { load, setExplode, PARTS, BY_ID };
})();
