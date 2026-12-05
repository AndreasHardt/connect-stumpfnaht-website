const DRAFT_KEY = 'connect-inspection-draft-v1';
export const memberHint = () => sessionStorage.getItem('connect-member-hint') === 'true';
export function rememberMember() {
  if (new URLSearchParams(location.search).get('access') === 'ready') {
    sessionStorage.setItem('connect-member-hint','true');
    history.replaceState(null,'',location.pathname);
  }
}
function fieldKey(field) {
  const card = field.closest('[data-criterion]');
  return card ? `${card.dataset.criterion}:${field.dataset.inputId || 'quality'}` : field.id || `${field.name}:${field.value}`;
}
export function preserveInspection() {
  const fields = [...document.querySelectorAll('input,select,textarea')].map(field=>({key:fieldKey(field),value:field.value,checked:field.checked,valueMode:field.dataset.valueMode}));
  sessionStorage.setItem(DRAFT_KEY,JSON.stringify({created:Date.now(),fields}));
}
export function restoreInspection({remove=false}={}) {
  const raw = sessionStorage.getItem(DRAFT_KEY); if (!raw) return;
  try {
    const draft = JSON.parse(raw);
    if (Date.now()-draft.created > 3600000) { sessionStorage.removeItem(DRAFT_KEY); return; }
    const map = new Map(draft.fields.map(x=>[x.key,x]));
    for (const field of document.querySelectorAll('input,select,textarea')) {
      const saved = map.get(fieldKey(field)); if (!saved) continue;
      if (['checkbox','radio'].includes(field.type)) field.checked = saved.checked;
      else field.value = saved.value;
      if (saved.valueMode) field.dataset.valueMode=saved.valueMode;
    }
    if (remove) sessionStorage.removeItem(DRAFT_KEY);
  } catch { sessionStorage.removeItem(DRAFT_KEY); }
}
export function startMemberLogin() {
  preserveInspection(); sessionStorage.removeItem('connect-member-hint');
  location.assign('/api/member/start');
}
export function memberError(error) {
  const messages = {
    USAGE_LIMIT:'Dein kostenloses Nutzungskontingent ist erreicht. Für häufigere oder betriebliche Nutzung wende dich bitte an connect@hardt-wiehl.de.',
    ACCOUNT_BLOCKED:'Dieser Zugang ist gesperrt. Bitte wende dich an connect@hardt-wiehl.de.',
    REQUEST_FAILED:'Die Anfrage konnte nicht ausgeführt werden. Bitte prüfe deine Eingaben und versuche es erneut.',
  };
  return messages[error.message] || error.message;
}
export function setupMemberAccess(service, showDetails) {
  document.querySelector('.site-header-inner')?.addEventListener('click', event => {
    if (!event.defaultPrevented && event.target.closest('.assistant-language-switcher a')) preserveInspection();
  });
  if (service.accessMode !== 'self-service') return;
  rememberMember();
  const panel = document.createElement('div'); panel.className='member-tools';
  panel.innerHTML='<a href="/api/member/account">Mein Zugang</a> · <a href="/api/privacy" target="_blank" rel="noopener">Datenschutzhinweise</a>';
  document.querySelector('#evaluation-result')?.append(panel);
  panel.querySelector('a')?.addEventListener('click',preserveInspection);
  document.querySelector('#results-list')?.addEventListener('click',event=>{
    if (!event.target.closest('[data-unlock-details]')) return;
    if (memberHint()) showDetails(); else startMemberLogin();
  });
}
export function renderPublicAccess(data) {
  if (data.access_level !== 'public') return false;
  const list = document.querySelector('#results-list');
  list.innerHTML='<div class="panel member-gate"><h3>Einzelkriterien und PDF-Bericht</h3><p>Mit einem kostenlosen persönlichen Zugang erhältst du die ausführliche Auswertung und den Prüfbericht. Die Freischaltung erfolgt automatisch. Der Newsletter ist freiwillig.</p><button type="button" data-unlock-details>Einzelkriterien und PDF freischalten</button></div>';
  const button = list.querySelector('button'); if (memberHint()) button.textContent='Einzelkriterien anzeigen';
  return true;
}
