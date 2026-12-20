/* Rendering. No storage logic here. Exposes the global `TodoUI`. */
(function (global) {
  'use strict';

  var els = {};

  function init() {
    els.list = document.getElementById('todo-list');
    els.empty = document.getElementById('empty-state');
    els.hint = document.getElementById('form-hint');
    els.input = document.getElementById('new-title');
    els.counter = document.getElementById('counter');
  }

  // --- T03: render list ---
  function createItemNode(item) {
    var li = document.createElement('li');
    li.className = 'todo-item' + (item.done ? ' is-done' : '');
    li.dataset.id = item.id;

    // --- T04: checkbox ---
    var check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'todo-item__check';
    check.checked = item.done;
    check.setAttribute('aria-label', 'انجام شد');
    li.appendChild(check);

    var title = document.createElement('span');
    title.className = 'todo-item__title';
    title.textContent = item.title; // textContent: never inject user text as HTML
    li.appendChild(title);

    // --- T04: delete button ---
    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'todo-item__delete';
    del.textContent = '×';
    del.setAttribute('aria-label', 'حذف کار');
    li.appendChild(del);

    return li;
  }

  /** state: { filter } — items are the already-filtered items to display. */
  function render(items, state) {
    els.list.textContent = '';
    items.forEach(function (item) { els.list.appendChild(createItemNode(item)); });
    els.empty.hidden = items.length > 0;
  }

  // --- T06: filter buttons + remaining counter ---
  function renderFooter(activeCount, filter) {
    els.counter.textContent = activeCount.toLocaleString('fa-IR') + ' کار باقی مانده';
    var buttons = document.querySelectorAll('.filter');
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].dataset.filter === filter;
      buttons[i].classList.toggle('is-active', on);
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  // --- T05: inline edit ---
  /**
   * Replaces the title of `li` with an input.
   * onSave(value) must return true to close the editor (false keeps it open).
   * onCancel() is called on Esc. Blur saves like Enter.
   */
  function startEdit(li, currentTitle, onSave, onCancel) {
    var titleEl = li.querySelector('.todo-item__title');
    if (!titleEl || li.querySelector('.todo-item__edit')) return;

    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'todo-item__edit';
    input.maxLength = 200;
    input.value = currentTitle;
    input.setAttribute('aria-label', 'ویرایش عنوان');
    li.replaceChild(input, titleEl);
    input.focus();
    input.select();

    var finished = false;
    function save() {
      if (finished) return;
      finished = true; // guard: removing the input below fires blur again
      if (!onSave(input.value)) finished = false; // invalid title: stay in edit mode
    }
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); save(); }
      else if (e.key === 'Escape') { e.preventDefault(); finished = true; onCancel(); }
    });
    input.addEventListener('blur', save);
  }

  function showHint(message) {
    els.hint.textContent = message || '';
    els.hint.hidden = !message;
  }

  global.TodoUI = {
    init: init,
    render: render,
    renderFooter: renderFooter,
    startEdit: startEdit,
    showHint: showHint,
    getInput: function () { return els.input; }
  };
})(window);
