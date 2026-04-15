// ============================================================
// Supabase Client - COBOL Article Project
// Namespace: window.SupabaseClient
// ============================================================
// IMPORTANTE: Substitua os valores abaixo com os do seu projeto.
// Acesse: https://supabase.com/dashboard/project/SEU_PROJETO/settings/api
// ============================================================

var SUPABASE_URL      = 'https://shgdfcgxdjiwoqwfgcyu.supabase.co';
var SUPABASE_ANON_KEY = 'sb_publishable_XgjOLtAPZCLNXbU5hTmMdQ_O4mm-1qY';

window.SupabaseClient = (function () {

  var client = null;

  function getClient() {
    if (!client) {
      if (typeof supabase === 'undefined') {
        console.error('Supabase SDK nao carregado.');
        return null;
      }
      client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    return client;
  }

  async function saveLead(data) {
    var sb = getClient();
    if (!sb) return { success: false, error: 'SDK nao disponivel' };

    try {
      var result = await sb
        .from('leads_article_cobol')
        .insert([data]);

      if (result.error) throw result.error;
      return { success: true };
    } catch (err) {
      console.error('Erro ao salvar lead:', err);
      return { success: false, error: err };
    }
  }

  return { saveLead: saveLead };

})();
