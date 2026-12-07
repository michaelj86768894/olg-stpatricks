'use strict';
const roleKeys=['massCoordinator','reader','usher','eucharistic','rosary','choir'];
const massKeys=['pat-en','pat-es','olg-en','olg-es','varies'];
const el=id=>document.getElementById(id);
let lang=ParishStore.language();
let openFamily=null;
let families=[];
let storageFailed=false;
const tr=k=>labels[lang][k]??k;
// Normalize accents for searches (e.g. "Maria" matches "María").
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const opt=(v,label)=>{const o=document.createElement('option');o.value=v;o.textContent=label;return o;};
function choices(select,items){const old=select.value;select.replaceChildren(...items.map(([v,l])=>opt(v,l)));select.value=items.some(([v])=>v===old)?old:'all';}
function translate(){document.documentElement.lang=lang;ParishStore.linkLanguage();document.querySelectorAll('[data-i18n]').forEach(node=>node.textContent=tr(node.dataset.i18n));el('switch-language').textContent=lang==='en'?'Español':'English';el('search').placeholder=tr('searchPlaceholder');el('close-dialog').setAttribute('aria-label',tr('close'));
 choices(el('parish'),[['all',tr('allParishes')],['patrick',tr('patrick')],['olg',tr('olg')],['both',tr('both')]]);
 choices(el('mass'),[['all',tr('allMass')],...massKeys.map(x=>[x,tr(x)])]);
 choices(el('ministry'),[['all',tr('allMinistries')],...roleKeys.map(x=>[x,tr(x)])]);
 choices(el('photo-filter'),[['all',tr('allPhotos')],['yes',tr('withPhoto')],['no',tr('withoutPhoto')]]);
 render();if(openFamily)renderProfile(openFamily);}
function parishLabel(p){return tr(p);}
function html(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function portrait(f) {
 if (f.photo) return `<div class="family-portrait"><img src="${html(f.photo)}" alt="${html(tr('photo'))}"></div>`;
 return `<div class="family-portrait photo-b" aria-hidden="true"><div class="portrait-icon">${html(f.initials)}</div></div>`;
}
function name(f){if (/\bfamily$/i.test(f.family) || /^familia\b/i.test(f.family)) return f.family; return lang==='en'?`${f.family} ${tr('familySuffix')}`:`${tr('familySuffix')} ${f.family}`;}
function tagList(f){const unique=[...new Set(f.adults.flatMap(a=>a.roles))];return unique.map(r=>`<span class="tag">${html(tr(r))}</span>`).join('');}
function match(f){const q=norm(el('search').value.trim());const p=el('parish').value,m=el('mass').value,r=el('ministry').value,photo=el('photo-filter').value;
 if(p!=='all'&&f.parish!==p&&f.parish!=='both')return false;
 if(m!=='all'&&f.mass!==m)return false;
 if(r!=='all'&&!f.adults.some(a=>a.roles.includes(r)))return false;
 if(photo==='yes'&&!f.photo||photo==='no'&&f.photo)return false;
 const visibleText=[name(f),f.family,f.adults.map(a=>a.name).join(' '),parishLabel(f.parish),tr(f.mass),...f.adults.flatMap(a=>a.roles.map(x=>tr(x))),f.share.email?f.email:'',f.share.phone?f.phone:'',f.share.address?f.address:''].join(' ');
 return !q||norm(visibleText).includes(q);
}
function render(){const matches=families.filter(match);el('results-count').textContent=tr('familiesCount')(matches.length);el('no-results').hidden=matches.length!==0;
 const empty = el('no-results');
 empty.querySelector('strong').textContent = storageFailed ? tr('storageError') : tr(families.length ? 'emptyTitle' : 'emptyDirectory');
 empty.querySelector('p').textContent = storageFailed ? '' : tr(families.length ? 'emptyDesc' : 'emptyDirectoryHelp');el('family-grid').innerHTML=matches.map(f=>`<article class="family-card">${portrait(f)}<div class="family-card-body"><h3>${html(name(f))}</h3><p class="adults">${html(f.adults.map(a=>a.name).join(' & '))}</p><p class="parish-label">${html(parishLabel(f.parish))}</p><p class="parish-label">${html(tr(f.mass))}</p><div class="tag-row">${tagList(f)}</div><button class="view-profile" type="button" data-id="${f.id}">${html(tr('view'))} →</button></div></article>`).join('');}
function renderProfile(f){const adults=f.adults.map(a=>`<div class="profile-adult"><strong>${html(a.name)}</strong><p>${html(a.roles.length?a.roles.map(tr).join(' · '):tr('notListed'))}</p></div>`).join('');
 const contacts=[f.email?`<p class="contact-line"><strong>${html(tr('email'))}:</strong> ${html(f.email)}</p>`:'',f.phone?`<p class="contact-line"><strong>${html(tr('phoneLabel'))}:</strong> ${html(f.phone)}</p>`:'',f.address?`<p class="contact-line"><strong>${html(tr('address'))}:</strong> ${html(f.address)}</p>`:''].filter(Boolean);
 el('profile-content').innerHTML=`<div class="profile-head">${portrait(f)}<div><h2 id="profile-name">${html(name(f))}</h2><p>${html(parishLabel(f.parish))}</p>${f.mass ? `<p>${html(tr('massLabel'))}: ${html(tr(f.mass))}</p>` : ''}</div></div><section class="profile-section"><h3>${html(tr('adults'))}</h3>${adults}</section><section class="profile-section"><h3>${html(tr('contact'))}</h3>${contacts.length?contacts.join(''):`<p class="private-msg">${html(tr('noContact'))}</p>`}</section>`;
}
function openProfile(id){const f=families.find(x=>x.id===id);if(!f)return;openFamily=f;renderProfile(f);el('profile-dialog').showModal();el('close-dialog').focus();}
function closeProfile(){el('profile-dialog').close();openFamily=null;}
['search','parish','mass','ministry','photo-filter'].forEach(id=>el(id).addEventListener(id==='search'?'input':'change',render));
el('reset').addEventListener('click',()=>{el('search').value='';['parish','mass','ministry','photo-filter'].forEach(id=>el(id).value='all');render();el('search').focus();});
el('switch-language').addEventListener('click',()=>{lang=lang==='en'?'es':'en';translate();});
el('family-grid').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)openProfile(Number(b.dataset.id));});
el('close-dialog').addEventListener('click',closeProfile);
el('profile-dialog').addEventListener('click',e=>{if(e.target===el('profile-dialog'))closeProfile();});
el('profile-dialog').addEventListener('close',()=>{openFamily=null;});
function refresh() {
 try {
  families = ParishStore.read().filter(record => record.status === 'approved').map(record => ({
   ...record,
   photo: record.share.photo ? record.photo : null,
   email: record.share.email ? record.email : '',
   phone: record.share.phone ? record.phone : '',
   address: record.share.address ? record.address : ''
  }));
  storageFailed = false;
 } catch {
  families = [];
  storageFailed = true;
 }
 if (openFamily) {
  openFamily = families.find(record => record.id === openFamily.id);
  if (!openFamily) closeProfile();
 }
 translate();
}

Object.assign(labels.en, {
 emptyDirectory: 'No approved families yet',
 emptyDirectoryHelp: 'Approved registrations will appear here.',
 storageError: 'Directory records could not be loaded from this browser.'
});
Object.assign(labels.es, {
 emptyDirectory: 'Aún no hay familias aprobadas',
 emptyDirectoryHelp: 'Las inscripciones aprobadas aparecerán aquí.',
 storageError: 'No se pudieron cargar los registros del directorio de este navegador.'
});
ParishStore.subscribe(refresh);
refresh();
