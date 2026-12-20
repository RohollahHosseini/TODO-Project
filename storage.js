/* Data layer. No DOM code here. Exposes the global `TodoStore`. */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'todo-items-v1';
  var MAX_TITLE = 200;

  function makeId() {
    if (global.crypto && typeof global.crypto.randomUUID === 'function') {
      return global.crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function isValidItem(x) {
    return x && typeof x === 'object' &&
      typeof x.id === 'string' &&
      typeof x.title === 'string' &&
      typeof x.done === 'boolean';
  }

  /** Returns saved items, or [] when data is missing, corrupt or storage is unavailable. */
  function load() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isValidItem).map(function (x) {
        return {
          id: x.id,
          title: x.title,
          done: x.done,
          createdAt: typeof x.createdAt === 'string' ? x.createdAt : new Date().toISOString()
        };
      });
    } catch (e) {
      return [];
    }
  }

  /** Saves items. Returns true on success, false if storage failed. */
  function save(items) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch (e) {
      return false;
    }
  }

  /** Trims and checks a title. Returns {ok:true, value} or {ok:false, error}. */
  function validateTitle(raw) {
    var value = String(raw == null ? '' : raw).trim();
    if (value.length === 0) return { ok: false, error: 'عنوان کار نمی‌تواند خالی باشد.' };
    if (value.length > MAX_TITLE) return { ok: false, error: 'عنوان کار حداکثر ۲۰۰ کاراکتر است.' };
    return { ok: true, value: value };
  }

  /** Adds an item at the end. Invalid titles leave the list unchanged. */
  function add(items, title) {
    var v = validateTitle(title);
    if (!v.ok) return items;
    return items.concat([{
      id: makeId(),
      title: v.value,
      done: false,
      createdAt: new Date().toISOString()
    }]);
  }

  function toggle(items, id) {
    return items.map(function (it) {
      return it.id === id ? { id: it.id, title: it.title, done: !it.done, createdAt: it.createdAt } : it;
    });
  }

  function remove(items, id) {
    return items.filter(function (it) { return it.id !== id; });
  }

  /** Changes a title. Invalid titles leave the list unchanged. */
  function update(items, id, title) {
    var v = validateTitle(title);
    if (!v.ok) return items;
    return items.map(function (it) {
      return it.id === id ? { id: it.id, title: v.value, done: it.done, createdAt: it.createdAt } : it;
    });
  }

  function clearDone(items) {
    return items.filter(function (it) { return !it.done; });
  }

  function countActive(items) {
    return items.filter(function (it) { return !it.done; }).length;
  }

  global.TodoStore = {
    STORAGE_KEY: STORAGE_KEY,
    MAX_TITLE: MAX_TITLE,
    load: load,
    save: save,
    validateTitle: validateTitle,
    add: add,
    toggle: toggle,
    remove: remove,
    update: update,
    clearDone: clearDone,
    countActive: countActive
  };
})(typeof window !== 'undefined' ? window : globalThis);
