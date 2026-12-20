/* Wiring: state, events, persistence. */
(function () {
  'use strict';

  var items = [];
  var state = { filter: 'all' };

  // --- T06: filter ---
  function visibleItems() {
    if (state.filter === 'active') return items.filter(function (it) { return !it.done; });
    if (state.filter === 'done') return items.filter(function (it) { return it.done; });
    return items;
  }

  function refresh() {
    TodoUI.render(visibleItems(), state);
    TodoUI.renderFooter(TodoStore.countActive(items), state.filter);
    document.getElementById('clear-done').disabled = items.every(function (it) { return !it.done; }); // T07
  }

  function onFilterClick(event) {
    var btn = event.target.closest('.filter');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    refresh();
  }

  function commit(next) {
    items = next;
    TodoStore.save(items);
    refresh();
  }

  // --- T03: add ---
  function onAdd(event) {
    event.preventDefault();
    var input = TodoUI.getInput();
    var v = TodoStore.validateTitle(input.value);
    if (!v.ok) {
      TodoUI.showHint(v.error);
      input.focus();
      return;
    }
    TodoUI.showHint('');
    commit(TodoStore.add(items, v.value));
    input.value = '';
    input.focus();
  }

  // --- T07: clear completed ---
  function onClearDone() {
    commit(TodoStore.clearDone(items));
  }

  // --- T04: toggle + delete (event delegation on the list) ---
  function itemIdFrom(target) {
    var li = target.closest('.todo-item');
    return li ? li.dataset.id : null;
  }

  function onListChange(event) {
    if (!event.target.classList.contains('todo-item__check')) return;
    var id = itemIdFrom(event.target);
    if (id) commit(TodoStore.toggle(items, id));
  }

  function onListClick(event) {
    if (!event.target.classList.contains('todo-item__delete')) return;
    var id = itemIdFrom(event.target);
    if (id) commit(TodoStore.remove(items, id));
  }

  // --- T05: edit title (double-click) ---
  function onListDblClick(event) {
    if (!event.target.classList.contains('todo-item__title')) return;
    var li = event.target.closest('.todo-item');
    var item = items.filter(function (it) { return it.id === li.dataset.id; })[0];
    if (!item) return;
    TodoUI.startEdit(li, item.title, function (value) {
      var v = TodoStore.validateTitle(value);
      if (!v.ok) { TodoUI.showHint(v.error); return false; } // keep editor open
      TodoUI.showHint('');
      commit(TodoStore.update(items, item.id, v.value));
      return true;
    }, function () {
      TodoUI.showHint('');
      refresh(); // restore the old title
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    TodoUI.init();
    items = TodoStore.load();
    document.getElementById('add-form').addEventListener('submit', onAdd);
    var list = document.getElementById('todo-list');
    list.addEventListener('change', onListChange);
    list.addEventListener('click', onListClick);
    list.addEventListener('dblclick', onListDblClick);
    document.querySelector('.filters').addEventListener('click', onFilterClick);
    document.getElementById('clear-done').addEventListener('click', onClearDone);
    TodoUI.getInput().addEventListener('input', function () { TodoUI.showHint(''); });
    refresh();
  });
})();
