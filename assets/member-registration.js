const message = document.querySelector('#member-message');
const say = text => { if(message) message.textContent=text; };
const escape = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(path,body) {
  const response = await fetch(path,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
  if (!response.headers.get('Content-Type')?.includes('application/json')) throw new Error('Die Anmeldung ist abgelaufen. Bitte öffne den Zugang erneut.');
  const data = await response.json();
  if (!response.ok) throw new Error(({BOT_CHECK_FAILED:'Die Sicherheitsprüfung konnte nicht bestätigt werden. Bitte versuche es erneut.',BOT_CHECK_REQUIRED:'Bitte schließe die Sicherheitsprüfung ab.',USAGE_LIMIT:'Zu viele Anfragen. Bitte versuche es später erneut.',NAME_REQUIRED:'Bitte gib deinen Namen an.',ACCESS_NOT_CONFIGURED:'Der Zugang wird gerade eingerichtet.'})[data.error] || 'Die Anfrage konnte nicht ausgeführt werden.');
  return data;
}
const newsletterMessage = status => ({pending:'Bitte bestätige den Newsletter über die gesonderte E-Mail.',active:'Dein Newsletter ist bereits bestätigt.',mail_unavailable:'Der Toolzugang ist freigeschaltet. Die Newsletter-Bestätigung konnte gerade nicht versendet werden. Du kannst sie später unter „Mein Zugang“ erneut anfordern.',unavailable:'Der Newsletter ist derzeit noch nicht verfügbar.'})[status] || '';
const form = document.querySelector('#member-form');
if (form) {
  let challengeToken='';
  const holder = document.querySelector('#registration-challenge');
  const script=document.createElement('script'); script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.onload=()=>window.turnstile.render(holder,{sitekey:holder.dataset.sitekey,action:'registration',callback:token=>{challengeToken=token;},'expired-callback':()=>{challengeToken='';}});
  document.head.append(script);
  form.addEventListener('submit',async event=>{
    event.preventDefault(); const button=form.querySelector('button'); button.disabled=true;
    try {
      const data=await api('/api/member/register',{...Object.fromEntries(new FormData(form)),newsletter:form.elements.newsletter.checked,turnstile:challengeToken});
      const note=newsletterMessage(data.newsletter);
      if (note) {
        form.innerHTML=`<p>Dein Toolzugang ist freigeschaltet.</p><p>${escape(note)}</p><a href="/?access=ready">Zurück zur Auswertung</a>`;
      } else location.assign('/?access=ready');
    } catch(error) {say(error.message);window.turnstile?.reset();challengeToken='';button.disabled=false;}
  });
}
const account=document.querySelector('#member-account');
async function loadAccount() {
  const data=await api('/api/member/session');
  account.innerHTML=`<p>Angemeldet als <strong>${escape(data.name)}</strong>${data.organization?` · ${escape(data.organization)}`:''}</p><p>Detailauswertungen: ${data.details_count} · Berichtsabrufe: ${data.reports_count}</p><p>Newsletter: ${escape(data.newsletter)}</p><button id="newsletter-action">${data.newsletter==='active'?'Newsletter abbestellen':'Newsletter-Bestätigung anfordern'}</button><p><a href="/?access=ready">Zur Anwendung</a>${data.admin?' · <a href="/api/member/admin">Benutzerübersicht öffnen</a>':''}</p><details><summary>Konto löschen</summary><p>Kontaktdaten und Newsletter-Anmeldung werden entfernt.</p><button id="delete-account">Konto und Kontaktdaten löschen</button></details>`;
  document.querySelector('#newsletter-action').onclick=async()=>{
    try{const result=await api(data.newsletter==='active'?'/api/member/newsletter/unsubscribe':'/api/member/newsletter',{});await loadAccount();say(result.newsletter==='unsubscribed'?'Newsletter abbestellt. Dein Toolzugang bleibt erhalten.':newsletterMessage(result.newsletter));}catch(error){say(error.message);}
  };
  document.querySelector('#delete-account').onclick=async()=>{
    if (!window.confirm('Konto, Kontaktdaten und Newsletter-Anmeldung löschen?')) return;
    try{await api('/api/member/account/delete',{confirm:true});sessionStorage.removeItem('connect-member-hint');account.textContent='Dein Konto wurde gelöscht.';}catch(error){say(error.message);}
  };
}
if (account) loadAccount().catch(error=>say(error.message));
const admin=document.querySelector('#member-admin');
if (admin) {
  let offset=0;
  const render=async()=>{
    const data=await api(`/api/member/admin/users?offset=${offset}`);
    admin.innerHTML=`<p>Kontaktdaten sind Selbstauskünfte. Zähler beziehen sich auf Abrufe, nicht auf gespeicherte Prüfungen. Der letzte Zugriff erfasst Konto-, Detail- und Berichtsabrufe.</p><div class="member-table"><table><thead><tr>${['Name / E-Mail','Organisation / Funktion','Registriert / letzter Zugriff','Details / Berichte','Newsletter','Zugang'].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${data.users.map(x=>`<tr><td>${escape(x.name)}<br>${escape(x.email)}</td><td>${escape(x.organization)}<br>${escape(x.role)}</td><td>${escape(x.created_at)}<br>${escape(x.last_seen_at)}</td><td>${x.details_count} / ${x.reports_count}</td><td>${escape(x.newsletter)}</td><td><button data-block-email="${escape(x.email)}" data-block="${x.blocked?'false':'true'}">${x.blocked?'Entsperren':'Sperren'}</button></td></tr>`).join('')}</tbody></table></div><button id="previous" ${offset?'':'disabled'}>Zurück</button><button id="next" ${data.next_offset===null?'disabled':''}>Weiter</button><button id="export-newsletter">Bestätigte Newsletter-Kontakte exportieren</button>`;
    for (const button of admin.querySelectorAll('[data-block-email]')) button.onclick=async()=>{
      try{await api('/api/member/admin/block',{email:button.dataset.blockEmail,blocked:button.dataset.block==='true'});await render();}catch(error){say(error.message);}
    };
    document.querySelector('#previous').onclick=()=>{offset=Math.max(0,offset-50);render().catch(e=>say(e.message));};
    document.querySelector('#next').onclick=()=>{offset=data.next_offset;render().catch(e=>say(e.message));};
    document.querySelector('#export-newsletter').onclick=async()=>{
      try {
        const {subscribers}=await api('/api/member/admin/newsletter');
        const fields=['email','name','organization','consent_version','requested_at','confirmed_at','consent_text','unsubscribe_url'];
        const cell=x=>'"'+String(x??'').replace(/^[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"';
        const csv='\uFEFF'+[fields.join(';'),...subscribers.map(row=>fields.map(k=>cell(row[k])).join(';'))].join('\r\n');
        const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
        const link=document.createElement('a');link.href=url;link.download='connect-newsletter-bestaetigt.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
      }catch(error){say(error.message);}
    };
  };render().catch(error=>say(error.message));
}
