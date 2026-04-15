// ============================================================
// Utils - COBOL Article Project
// Namespace: window.Utils
// ============================================================

window.Utils = (function () {

  // ---- Session ID ----
  function generateSessionId() {
    return 'sess_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now();
  }

  // ---- Máscara de telefone brasileiro ----
  function applyPhoneMask(input) {
    input.addEventListener('input', function () {
      var v = this.value.replace(/\D/g, '').slice(0, 11);
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
      } else if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
      } else {
        v = v.replace(/^(\d{0,2})$/, '($1');
      }
      this.value = v;
    });
  }

  // ---- Validação de telefone ----
  function isValidPhone(phone) {
    var digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 11;
  }

  // ---- LocalStorage helpers ----
  function saveState(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function loadState(key) {
    try {
      var item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) { return null; }
  }

  function clearState(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }

  // ---- Gerenciamento de tema ----
  var Theme = {
    KEY: 'cobol_theme',

    get: function () {
      return localStorage.getItem(this.KEY) || 'dark';
    },

    set: function (theme) {
      localStorage.setItem(this.KEY, theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },

    toggle: function () {
      var next = this.get() === 'dark' ? 'light' : 'dark';
      this.set(next);
      return next;
    },

    init: function (defaultTheme) {
      var saved = localStorage.getItem(this.KEY);
      this.set(saved || defaultTheme || 'dark');
    }
  };

  return {
    generateSessionId: generateSessionId,
    applyPhoneMask: applyPhoneMask,
    isValidPhone: isValidPhone,
    saveState: saveState,
    loadState: loadState,
    clearState: clearState,
    Theme: Theme
  };

})();
