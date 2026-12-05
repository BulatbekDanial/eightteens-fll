/* Встроенные 3D-окна (игра, Route Studio, модель робота) останавливают отрисовку, когда их не видно
   на странице сайта: requestAnimationFrame откладывается до момента, когда окно снова появится в кадре.
   Без этого три WebGL-сцены рисуются всё время, и прокрутка главной страницы подтормаживает. */
(function () {
  'use strict';
  var fe = null;
  try { fe = window.frameElement; } catch (e) { return; }
  if (!fe || !window.parent || !window.parent.IntersectionObserver) return;
  var raf = window.requestAnimationFrame.bind(window);
  var visible = true, queue = [], id = 1e9;
  new window.parent.IntersectionObserver(function (es) {
    visible = es[es.length - 1].isIntersecting;
    if (visible && queue.length) { var q = queue; queue = []; q.forEach(function (cb) { raf(cb); }); }
  }, { rootMargin: '150px' }).observe(fe);
  window.requestAnimationFrame = function (cb) {
    if (visible) return raf(cb);
    queue.push(cb);
    return ++id;
  };
})();
