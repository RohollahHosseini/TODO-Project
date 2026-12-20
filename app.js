/* Wiring: state, events, persistence. */
(function () {
  'use strict';

  var items = [];
  var state = { filter: 'all' };

  function visibleItems() {
    return items;
  }

  function refresh() {
    TodoUI.render(visibleItems(), state);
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

  document.addEventListener('DOMContentLoaded', function () {
    TodoUI.init();
    items = TodoStore.load();
    document.getElementById('add-form').addEventListener('submit', onAdd);
    var list = document.getElementById('todo-list');
    list.addEventListener('change', onListChange);
    list.addEventListener('click', onListClick);
    TodoUI.getInput().addEventListener('input', function () { TodoUI.showHint(''); });
    refresh();
  });
})();
