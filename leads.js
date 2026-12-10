const SHEET_URL =   'https://script.google.com/macros/s/AKfycbzp2eOR1x_cIs_Vp5tqOB7J0ADZ7r-mIViRPl9vqCCU2amywjo1bhtkTlwNyix5spYEkQ/exec';
const SHEET_TAB = 'Forex';
const UTM_KEYS = ['utm_source','utm_medium','utm_campaign','utm_adgroup','utm_content','utm_term','adsetName','adName'];

(function captureUtm(){
  try {
    const p = new URLSearchParams(location.search);
    const saved = JSON.parse(sessionStorage.getItem('lead_utm') || '{}');
    UTM_KEYS.forEach(k => { const v = p.get(k); if (v) saved[k] = v; });
    if (!saved.page) saved.page = location.href;
    sessionStorage.setItem('lead_utm', JSON.stringify(saved));
  } catch (e) {}
})();

async function sendToSheet(data) {
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('lead_utm') || '{}'); } catch (e) {}

  const params = new URLSearchParams({
    sheet: SHEET_TAB,
    name: data.name,
    email: data.email,
    phone: data.phone,
    page: saved.page || location.href,
    terms: 'Accepted'
  });
  UTM_KEYS.forEach(k => params.append(k, saved[k] || ''));

  // Apps Script CORS nahi deta, isliye no-cors (response read nahi hota, par data chala jata hai)
  await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body: params });
}