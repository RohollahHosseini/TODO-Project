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

  function showHint(message) {
    els.hint.textContent = message || '';
    els.hint.hidden = !message;
  }

  global.TodoUI = {
    init: init,
    render: render,
    showHint: showHint,
    getInput: function () { return els.input; }
  };
})(window);
