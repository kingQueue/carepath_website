// Shows each bar's details in a tooltip on hover or tap. Without JavaScript, the browser's own
// tooltip (the <title> element) and the table under the chart carry the same numbers.
(function () {
  var tip = document.createElement('div');
  tip.className = 'chart-tip';
  tip.hidden = true;
  document.body.appendChild(tip);

  document.querySelectorAll('.chart .col').forEach(function (bar) {
    var title = bar.querySelector('title');
    if (!title) return;
    var text = title.textContent;
    title.remove();
    function show() {
      var box = bar.getBoundingClientRect();
      tip.textContent = text;
      tip.hidden = false;
      var left = box.left + box.width / 2 - tip.offsetWidth / 2;
      tip.style.left = Math.max(8, Math.min(left, window.innerWidth - tip.offsetWidth - 8)) + 'px';
      tip.style.top = Math.max(8, box.top - tip.offsetHeight - 4) + 'px';
    }
    bar.addEventListener('pointerenter', show);
    bar.addEventListener('pointerleave', function () { tip.hidden = true; });
  });
  window.addEventListener('scroll', function () { tip.hidden = true; }, { passive: true });
})();
