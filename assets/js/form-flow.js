// ============================================================
// Form Flow - COBOL Article Project
// Depende de: utils.js, supabase-client.js
// ============================================================

(function () {

  var STORAGE_KEY  = 'cobol_form_state';
  var ARTICLE_URL  = 'article.html';
  var TOTAL_STEPS  = 5;

  // ---- Altere para true se quiser tornar o WhatsApp obrigatório ----
  var WHATSAPP_REQUIRED = false;

  var state = {
    step: 1,
    name: '',
    reading_intent: '',
    internet_income_stage: '',
    whatsapp: '',
    session_id: window.Utils.generateSessionId()
  };

  // ---- Inicialização ----
  function init() {
    window.Utils.Theme.init('light');
    updateThemeIcon(window.Utils.Theme.get());

    var saved = window.Utils.loadState(STORAGE_KEY);
    if (saved && saved.step < TOTAL_STEPS) {
      state = Object.assign(state, saved);
      // Regenera session_id se não existir
      if (!state.session_id) state.session_id = window.Utils.generateSessionId();
    }

    renderStep(state.step);
    bindThemeToggle();
    bindStep1();
    bindStep2();
    bindStep3();
    bindStep4();
  }

  // ---- Tema ----
  function bindThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = window.Utils.Theme.toggle();
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    var sun  = document.getElementById('icon-sun');
    var moon = document.getElementById('icon-moon');
    if (!sun || !moon) return;
    if (theme === 'dark') {
      sun.classList.remove('hidden');
      moon.classList.add('hidden');
    } else {
      sun.classList.add('hidden');
      moon.classList.remove('hidden');
    }
  }

  // ---- Navegação entre etapas ----
  function goToStep(step) {
    state.step = step;
    window.Utils.saveState(STORAGE_KEY, state);
    renderStep(step);
  }

  function renderStep(step) {
    document.querySelectorAll('[data-step]').forEach(function (el) {
      el.classList.add('hidden');
      el.classList.remove('step-enter');
    });

    var current = document.querySelector('[data-step="' + step + '"]');
    if (current) {
      current.classList.remove('hidden');
      // Força reflow para disparar a animação
      void current.offsetWidth;
      current.classList.add('step-enter');
    }

    updateProgress(step);
    injectName(step);

    // Restaura opções selecionadas
    if (step === 2 && state.reading_intent) {
      var opts = document.querySelectorAll('[data-step="2"] .option-card');
      opts.forEach(function (o) {
        if (o.dataset.value === state.reading_intent) o.classList.add('selected');
      });
    }
    if (step === 3 && state.internet_income_stage) {
      var opts3 = document.querySelectorAll('[data-step="3"] .option-card');
      opts3.forEach(function (o) {
        if (o.dataset.value === state.internet_income_stage) o.classList.add('selected');
      });
    }
    if (step === 4 && state.whatsapp) {
      var wp = document.getElementById('input-whatsapp');
      if (wp) wp.value = state.whatsapp;
    }
    if (step === 1 && state.name) {
      var nameInput = document.getElementById('input-name');
      if (nameInput) nameInput.value = state.name;
    }
  }

  function updateProgress(step) {
    var percent = Math.round(((step - 1) / (TOTAL_STEPS - 1)) * 100);
    var bar  = document.getElementById('progress-bar');
    var text = document.getElementById('progress-text');
    if (bar)  bar.style.width = percent + '%';
    if (text) text.textContent = 'Etapa ' + step + ' de ' + TOTAL_STEPS;
  }

  function injectName(step) {
    var targets = document.querySelectorAll('[data-step="' + step + '"] [data-user-name]');
    targets.forEach(function (el) {
      el.textContent = state.name || 'voce';
    });
  }

  // ---- Etapa 1: Nome ----
  function bindStep1() {
    var btn   = document.getElementById('btn-step1');
    var input = document.getElementById('input-name');
    var error = document.getElementById('error-name');
    if (!btn || !input) return;

    function proceed() {
      var name = input.value.trim();
      if (!name) {
        error.classList.remove('hidden');
        input.focus();
        return;
      }
      error.classList.add('hidden');
      state.name = name;
      goToStep(2);
    }

    btn.addEventListener('click', proceed);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') proceed();
    });
  }

  // ---- Etapa 2: Intenção de leitura ----
  function bindStep2() {
    var options = document.querySelectorAll('[data-step="2"] .option-card');
    var btn     = document.getElementById('btn-step2');
    var error   = document.getElementById('error-step2');

    options.forEach(function (opt) {
      opt.addEventListener('click', function () {
        options.forEach(function (o) { o.classList.remove('selected'); });
        opt.classList.add('selected');
        state.reading_intent = opt.dataset.value;
        if (error) error.classList.add('hidden');
      });
    });

    if (btn) {
      btn.addEventListener('click', function () {
        if (!state.reading_intent) {
          if (error) error.classList.remove('hidden');
          return;
        }
        goToStep(3);
      });
    }
  }

  // ---- Etapa 3: Situação no digital ----
  function bindStep3() {
    var options = document.querySelectorAll('[data-step="3"] .option-card');
    var btn     = document.getElementById('btn-step3');
    var error   = document.getElementById('error-step3');

    options.forEach(function (opt) {
      opt.addEventListener('click', function () {
        options.forEach(function (o) { o.classList.remove('selected'); });
        opt.classList.add('selected');
        state.internet_income_stage = opt.dataset.value;
        if (error) error.classList.add('hidden');
      });
    });

    if (btn) {
      btn.addEventListener('click', function () {
        if (!state.internet_income_stage) {
          if (error) error.classList.remove('hidden');
          return;
        }
        goToStep(4);
      });
    }
  }

  // ---- Etapa 4: WhatsApp ----
  function bindStep4() {
    var input = document.getElementById('input-whatsapp');
    var btn   = document.getElementById('btn-step4');
    var skip  = document.getElementById('btn-skip-whatsapp');
    var error = document.getElementById('error-whatsapp');

    if (input) window.Utils.applyPhoneMask(input);

    function validateAndProceed() {
      var phone = input ? input.value : '';

      if (WHATSAPP_REQUIRED && !window.Utils.isValidPhone(phone)) {
        if (error) error.classList.remove('hidden');
        return;
      }
      if (phone && !window.Utils.isValidPhone(phone)) {
        if (error) error.classList.remove('hidden');
        return;
      }

      if (error) error.classList.add('hidden');
      state.whatsapp = phone;
      submitAndContinue();
    }

    if (btn)  btn.addEventListener('click', validateAndProceed);
    if (skip) skip.addEventListener('click', function () {
      state.whatsapp = '';
      submitAndContinue();
    });
  }

  // ---- Envio para Supabase + Etapa 5 ----
  async function submitAndContinue() {
    goToStep(5);

    var payload = {
      name:                  state.name,
      reading_intent:        state.reading_intent,
      internet_income_stage: state.internet_income_stage,
      whatsapp:              state.whatsapp || null,
      session_id:            state.session_id,
      source:                'cobol-article-form',
      metadata: {
        user_agent: navigator.userAgent,
        referrer:   document.referrer || null,
        timestamp:  new Date().toISOString()
      }
    };

    await window.SupabaseClient.saveLead(payload);
    window.Utils.clearState(STORAGE_KEY);
    startCountdown();
  }

  // ---- Countdown ----
  function startCountdown() {
    var numberEl   = document.getElementById('countdown-number');
    var circleEl   = document.getElementById('countdown-circle');
    var totalSecs  = 6;
    var circumference = 2 * Math.PI * 36; // r=36

    if (circleEl) {
      circleEl.style.strokeDasharray  = circumference;
      circleEl.style.strokeDashoffset = 0;
    }

    var timeLeft = totalSecs;

    var interval = setInterval(function () {
      timeLeft--;
      if (numberEl) numberEl.textContent = timeLeft;

      if (circleEl) {
        var offset = circumference * (timeLeft / totalSecs);
        circleEl.style.strokeDashoffset = circumference - offset;
      }

      if (timeLeft <= 0) {
        clearInterval(interval);
        window.location.href = ARTICLE_URL;
      }
    }, 1000);
  }

  // ---- Boot ----
  document.addEventListener('DOMContentLoaded', init);

})();
