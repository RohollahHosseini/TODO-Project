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

  document.addEventListener('DOMContentLoaded', function () {
    TodoUI.init();
    items = TodoStore.load();
    document.getElementById('add-form').addEventListener('submit', onAdd);
    TodoUI.getInput().addEventListener('input', function () { TodoUI.showHint(''); });
    refresh();
  });
})();
