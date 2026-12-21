/* No network calls, storage, form submission or analytics. */
(function () {
  'use strict';
  document.querySelectorAll('[data-reflection]').forEach(function (box) {
    var fields = Array.from(box.querySelectorAll('textarea'));
    var progress = box.querySelector('[data-reflection-progress]');
    var clear = box.querySelector('[data-reflection-clear]');
    if (!progress || !clear) return;
    function update() {
      var count = fields.filter(function (field) { return field.value.trim().length > 0; }).length;
      progress.textContent = box.dataset.progress.replace('{count}', String(count));
    }
    progress.hidden = false;
    clear.hidden = false;
    fields.forEach(function (field) { field.addEventListener('input', update); });
    clear.addEventListener('click', function () {
      fields.forEach(function (field) { field.value = ''; });
      update();
      progress.textContent = box.dataset.cleared + ' ' + progress.textContent;
      if (fields.length) fields[0].focus();
    });
    window.addEventListener('pageshow', update);
    update();
  });
}());
