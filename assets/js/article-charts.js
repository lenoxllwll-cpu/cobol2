// ============================================================
// Article Charts - COBOL Article Project
// Depende de: ApexCharts CDN
// ============================================================

(function () {

  function isDark() {
    return document.documentElement.classList.contains('dark');
  }

  function textColor()    { return isDark() ? '#e5e5e5' : '#1a1a1a'; }
  function subTextColor() { return isDark() ? '#888'    : '#6b7280'; }
  function gridColor()    { return isDark() ? '#1f1f1f' : '#e5e7eb'; }
  function bgColor()      { return isDark() ? '#111111' : '#ffffff'; }

  var charts = [];

  // ---- Chart 1: Idade do COBOL ----
  function renderCobolAge() {
    var el = document.getElementById('chart-cobol-age');
    if (!el) return;
    var age = new Date().getFullYear() - 1959;
    var pct = Math.min(Math.round((age / 70) * 100), 100);

    var opt = {
      chart: {
        type: 'radialBar',
        height: 240,
        background: bgColor(),
        toolbar: { show: false },
        animations: { enabled: true, easing: 'easeinout', speed: 900 },
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      series: [pct],
      plotOptions: {
        radialBar: {
          hollow: { size: '52%' },
          track: { background: gridColor(), strokeWidth: '100%' },
          dataLabels: {
            name: {
              show: true, fontSize: '12px',
              color: subTextColor(), offsetY: -12
            },
            value: {
              show: true, fontSize: '26px', fontWeight: 800,
              color: isDark() ? '#EFCE00' : '#005CA5',
              offsetY: 8,
              formatter: function () { return age + ' anos'; }
            }
          }
        }
      },
      colors: ['#005CA5'],
      labels: ['Criado em 1959'],
      fill: {
        type: 'gradient',
        gradient: { shade: 'light', gradientToColors: ['#0080D6'], stops: [0, 100] }
      },
      theme: { mode: isDark() ? 'dark' : 'light' }
    };

    var c = new ApexCharts(el, opt);
    c.render();
    charts.push({ el: 'chart-cobol-age', instance: c, fn: renderCobolAge });
  }

  // ---- Chart 2: Linguagens de programação ----
  function renderLanguages() {
    var el = document.getElementById('chart-languages');
    if (!el) return;

    var opt = {
      chart: {
        type: 'donut',
        height: 280,
        background: bgColor(),
        toolbar: { show: false },
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      series: [50, 1250],
      labels: ['Amplamente usadas', 'Raramente relevantes'],
      colors: ['#005CA5', isDark() ? '#2a2a2a' : '#e5e7eb'],
      dataLabels: {
        enabled: true,
        formatter: function (val, opts) {
          return opts.w.config.series[opts.seriesIndex].toLocaleString('pt-BR');
        },
        style: { fontSize: '13px', fontWeight: 700, colors: [isDark() ? '#fff' : '#111'] },
        dropShadow: { enabled: false }
      },
      legend: {
        position: 'bottom',
        fontSize: '13px',
        labels: { colors: textColor() }
      },
      plotOptions: {
        pie: {
          donut: {
            size: '62%',
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Total',
                color: subTextColor(),
                fontSize: '12px',
                formatter: function () { return '1.300'; }
              },
              value: {
                color: isDark() ? '#EFCE00' : '#005CA5',
                fontSize: '22px',
                fontWeight: 800
              }
            }
          }
        }
      },
      tooltip: { y: { formatter: function (v) { return v.toLocaleString('pt-BR') + ' linguagens'; } } },
      theme: { mode: isDark() ? 'dark' : 'light' }
    };

    var c = new ApexCharts(el, opt);
    c.render();
    charts.push({ instance: c, fn: renderLanguages });
  }

  // ---- Chart 3: Verbosidade Python vs COBOL ----
  function renderVerbosity() {
    var el = document.getElementById('chart-verbosity');
    if (!el) return;

    var opt = {
      chart: {
        type: 'bar',
        height: 210,
        background: bgColor(),
        toolbar: { show: false },
        fontFamily: 'Inter, system-ui, sans-serif',
        animations: { enabled: true, speed: 700 }
      },
      series: [{ name: 'Linhas de codigo', data: [1, 6] }],
      xaxis: {
        categories: ['Python', 'COBOL'],
        labels: { style: { colors: textColor(), fontSize: '14px', fontWeight: 600 } }
      },
      yaxis: {
        min: 0, max: 8, tickAmount: 4,
        labels: {
          style: { colors: subTextColor() },
          formatter: function (v) { return v + (v === 1 ? ' linha' : ' linhas'); }
        }
      },
      colors: ['#22c55e', '#EFCE00'],
      plotOptions: {
        bar: {
          borderRadius: 6,
          columnWidth: '40%',
          distributed: true,
          dataLabels: { position: 'top' }
        }
      },
      dataLabels: {
        enabled: true,
        formatter: function (v) { return v + (v === 1 ? ' linha' : ' linhas'); },
        style: { fontSize: '12px', fontWeight: 700, colors: [textColor()] },
        offsetY: -22
      },
      legend: { show: false },
      grid: { borderColor: gridColor() },
      theme: { mode: isDark() ? 'dark' : 'light' }
    };

    var c = new ApexCharts(el, opt);
    c.render();
    charts.push({ instance: c, fn: renderVerbosity });
  }

  // ---- Chart 4: Ganhos do dev COBOL (Pix 2020) ----
  function renderEarnings() {
    var el = document.getElementById('chart-earnings');
    if (!el) return;

    var opt = {
      chart: {
        type: 'bar',
        height: 240,
        background: bgColor(),
        toolbar: { show: false },
        fontFamily: 'Inter, system-ui, sans-serif',
        animations: { enabled: true, speed: 800 }
      },
      series: [{ name: 'Valor (R$)', data: [250, 2000, 44000, 256000] }],
      xaxis: {
        categories: ['Por hora', 'Por dia', 'Por mes', 'Total (128 dias)'],
        labels: { style: { colors: textColor(), fontSize: '11px', fontWeight: 500 } }
      },
      yaxis: {
        labels: {
          style: { colors: subTextColor() },
          formatter: function (v) {
            if (v >= 1000) return 'R$' + (v / 1000).toFixed(0) + 'k';
            return 'R$' + v;
          }
        }
      },
      colors: ['#005CA5'],
      plotOptions: {
        bar: {
          borderRadius: 6,
          columnWidth: '50%',
          dataLabels: { position: 'top' }
        }
      },
      dataLabels: {
        enabled: true,
        formatter: function (v) {
          if (v >= 1000) return 'R$ ' + v.toLocaleString('pt-BR');
          return 'R$ ' + v;
        },
        style: { fontSize: '10px', fontWeight: 700, colors: [textColor()] },
        offsetY: -20
      },
      legend: { show: false },
      grid: { borderColor: gridColor() },
      tooltip: { y: { formatter: function (v) { return 'R$ ' + v.toLocaleString('pt-BR'); } } },
      theme: { mode: isDark() ? 'dark' : 'light' }
    };

    var c = new ApexCharts(el, opt);
    c.render();
    charts.push({ instance: c, fn: renderEarnings });
  }

  // ---- Reinicializa todos os gráficos ao trocar de tema ----
  function reinitCharts() {
    charts.forEach(function (item) {
      try { item.instance.destroy(); } catch (e) {}
    });
    charts = [];

    var ids = ['chart-cobol-age', 'chart-languages', 'chart-verbosity', 'chart-earnings'];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = '';
    });

    renderCobolAge();
    renderLanguages();
    renderVerbosity();
    renderEarnings();
  }

  // ---- Init ----
  function init() {
    renderCobolAge();
    renderLanguages();
    renderVerbosity();
    renderEarnings();

    // Observa mudança de tema para re-renderizar gráficos
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        if (m.attributeName === 'class') {
          setTimeout(reinitCharts, 50);
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });
  }

  document.addEventListener('DOMContentLoaded', init);

})();
