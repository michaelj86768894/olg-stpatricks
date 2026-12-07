'use strict';
const translations = {
en:{parishes:'The Jesuit Parishes of Milwaukee',eyebrow:'PARISH FAMILY DIRECTORY',heading:'A parish where everyone belongs.',tagline:'Help our parish family recognize and connect with one another.',stepOneKicker:'01 / HOUSEHOLD',stepOneTitle:'Tell us about your family',stepOneDesc:"Register one household, including individuals living on their own.",familyName:'Family name *',familyPlaceholder:"Family surname",firstName:"Primary adult's first name *",lastName:"Primary adult's last name *",additionalAdults:'Additional adults (optional)',addAdult:'Add another adult',email:'Account email *',phone:'Phone number (optional)',accountInfo:"Use a fictional address, such as name@example.com.",stepTwoKicker:'02 / COMMUNITY',stepTwoTitle:'Your parish community',stepTwoDesc:'Help people find you at Mass and through the ministries you love.',parishQuestion:'Which parish do you attend? *',patrick:"St. Patrick's",guadalupe:'Our Lady of Guadalupe',both:'Both parishes',massQuestion:'Usual Mass time (optional)',massSelect:'Select a Mass time',massSat:'Saturday Vigil (placeholder)',massSun:'Sunday morning (placeholder)',massVaries:'Varies / Other',massNote:"These are placeholders until we confirm each parish's actual schedule.",ministriesQuestion:'Ministry involvement (optional)',usher:'Usher',lector:'Lector',choir:'Choir',rosary:'Rosary',other:'Other',rides:'Our household is willing to help provide rides to Mass or parish events.',stepThreeKicker:'03 / PHOTO & PRIVACY',stepThreeTitle:'Put a face to your name',stepThreeDesc:"A photo helps neighbors recognize each other at church. It's optional, but we'd love to see you!",photoPlaceholder:'Your photo here',photoTitle:'Add a family photo',photoNote:"Choose a JPG, PNG, or WebP image, up to 5 MB.",choosePhoto:'Choose photo',removePhoto:'Remove photo',privacyTitle:"What should appear in the directory?",privacyNote:"Family and adult names, parish, Mass time and ministries appear in your listing. Choose which additional details to show.",sharePhoto:'Show our family photo, if uploaded',shareEmail:'Show our email address',sharePhone:'Show our phone number',newsletter:"I’m interested in receiving the parish newsletter.",newsletterNote:"Your preference is recorded with your registration.",stepFourKicker:'04 / REVIEW',stepFourTitle:'Review your registration',stepFourDesc:'Please check everything before sending a registration to parish staff.',reviewFamily:'FAMILY PROFILE',consent:"I understand that staff must approve the registration before my selected information appears in the directory.",approvalTitle:'Staff approval required',approvalDescription:"New profiles won't appear in the directory until parish staff approves them.",back:'← Back',continue:'Continue →',previewFinish:"Submit registration",completeTitle:"Registration saved",completeDescription:"Your registration is pending review in the staff dashboard on this browser.",restart:"Register another household",disclaimer:"Use fictional names, contact details and photos. Entries stay in this browser.",footer:'A community of faith in Milwaukee',stepLabel:(n)=>`Step ${n} of 4`,required:'Please fill in the family name, primary adult name, and a valid email.',parishRequired:'Please select your parish.',consentRequired:'Please check the consent box to finish this demo.',photoError:'Please choose a JPG, PNG, or WebP image under 5 MB.',removeAdult:'Remove adult',adultPlaceholder:'Adult name',yes:'Yes',no:'No',none:'None selected',labelParish:'Parish',labelMass:'Usual Mass',labelMinistries:'Ministries',labelRides:'Offers rides',labelEmail:'Account email',labelPhone:'Phone',labelPhoto:'Photo visible',labelEmailVisible:'Email visible',labelPhoneVisible:'Phone visible',labelNewsletter:"Newsletter interest"},
es:{parishes:'Las parroquias jesuitas de Milwaukee',eyebrow:'DIRECTORIO DE FAMILIAS PARROQUIALES',heading:'Una parroquia donde todos pertenecen.',tagline:'Ayude a nuestra comunidad parroquial a conocerse y mantenerse en contacto.',stepOneKicker:'01 / FAMILIA',stepOneTitle:'Cuéntenos sobre su familia',stepOneDesc:"Inscriba un hogar, incluidas las personas que viven solas.",familyName:'Nombre de la familia *',familyPlaceholder:"Apellido de la familia",firstName:'Nombre del adulto principal *',lastName:'Apellido del adulto principal *',additionalAdults:'Otros adultos (opcional)',addAdult:'Agregar otro adulto',email:'Correo electrónico de la cuenta *',phone:'Número de teléfono (opcional)',accountInfo:"Use un correo ficticio, como nombre@example.com.",stepTwoKicker:'02 / COMUNIDAD',stepTwoTitle:'Su comunidad parroquial',stepTwoDesc:'Ayude a otros a encontrarle en misa y a través de sus ministerios.',parishQuestion:'¿A qué parroquia asiste? *',patrick:'San Patricio',guadalupe:'Nuestra Señora de Guadalupe',both:'Ambas parroquias',massQuestion:'Horario habitual de misa (opcional)',massSelect:'Seleccione un horario de misa',massSat:'Misa de vigilia del sábado (provisional)',massSun:'Misa del domingo por la mañana (provisional)',massVaries:'Varía / Otro',massNote:'Estos horarios son provisionales hasta confirmar los de cada parroquia.',ministriesQuestion:'Participación en ministerios (opcional)',usher:'Acomodador',lector:'Lector',choir:'Coro',rosary:'Rosario',other:'Otro',rides:'Nuestra familia está dispuesta a ofrecer transporte a misa o eventos parroquiales.',stepThreeKicker:'03 / FOTO Y PRIVACIDAD',stepThreeTitle:'Póngale un rostro a su nombre',stepThreeDesc:'Una foto ayuda a reconocernos en la iglesia. Es opcional, ¡pero nos encantaría verle!',photoPlaceholder:'Su foto aquí',photoTitle:'Agregar una foto familiar',photoNote:"Elija una imagen JPG, PNG o WebP de hasta 5 MB.",choosePhoto:'Seleccionar foto',removePhoto:'Quitar foto',privacyTitle:"¿Qué debe aparecer en el directorio?",privacyNote:"El apellido, los nombres de los adultos, la parroquia, el horario de misa y los ministerios aparecen en la ficha. Elija qué datos adicionales mostrar.",sharePhoto:'Mostrar nuestra foto familiar, si se ha cargado',shareEmail:'Mostrar nuestro correo electrónico',sharePhone:'Mostrar nuestro teléfono',newsletter:"Me interesa recibir el boletín parroquial.",newsletterNote:"Su preferencia se guarda con la inscripción.",stepFourKicker:'04 / REVISIÓN',stepFourTitle:'Revise su inscripción',stepFourDesc:'Verifique toda la información antes de enviar su inscripción al personal parroquial.',reviewFamily:'PERFIL FAMILIAR',consent:"Entiendo que el personal debe aprobar la inscripción antes de que los datos seleccionados aparezcan en el directorio.",approvalTitle:'Se requiere aprobación del personal',approvalDescription:'Los perfiles nuevos no aparecerán en el directorio hasta que el personal parroquial los apruebe.',back:'← Atrás',continue:'Continuar →',previewFinish:"Enviar inscripción",completeTitle:"Inscripción guardada",completeDescription:"Su inscripción está pendiente de revisión en el panel del personal de este navegador.",restart:"Inscribir otro hogar",disclaimer:"Use nombres, datos de contacto y fotos ficticios. Los datos quedan en este navegador.",footer:'Una comunidad de fe en Milwaukee',stepLabel:(n)=>`Paso ${n} de 4`,required:'Ingrese el nombre de la familia, el nombre del adulto principal y un correo válido.',parishRequired:'Seleccione su parroquia.',consentRequired:'Marque la casilla de consentimiento para finalizar la demostración.',photoError:'Seleccione una imagen JPG, PNG o WebP de menos de 5 MB.',removeAdult:'Quitar adulto',adultPlaceholder:'Nombre del adulto',yes:'Sí',no:'No',none:'Ninguno',labelParish:'Parroquia',labelMass:'Misa habitual',labelMinistries:'Ministerios',labelRides:'Ofrece transporte',labelEmail:'Correo de la cuenta',labelPhone:'Teléfono',labelPhoto:'Foto visible',labelEmailVisible:'Correo visible',labelPhoneVisible:'Teléfono visible',labelNewsletter:"Interés en el boletín"}
};
const updates = {
 en:{emailRequired:"Contact email *",accountInfo:"Use a fictional address, such as name@example.com.",addressSummary:'Mailing address (optional)',addressHelp:"Choose whether the full address appears in your directory listing.",street:'Street address',unit:'Apartment / Unit',city:'City',state:'State',zip:'ZIP code',massNote:'Choose your usual Sunday Mass or Varies if your schedule changes.',massVaries:'Varies / No regular Mass time',massQuestion:'Usual Sunday Mass (optional)',ministriesQuestion:'Ministry involvement by adult (optional)',ministriesNote:'Select each adult’s current Mass-related roles.',massCoordinator:'Mass Coordinator',reader:'Reader',usher:'Usher',eucharistic:'Eucharistic Minister',rosary:'Rosary',choir:'Choir',volunteer:'Our household is willing to volunteer at parish events.',privateTitle:"Directory visibility",privateText:"The staff dashboard shows the full registration. The directory shows the details selected below after approval.",privacyTitle:"What should appear in the directory?",privacyNote:"Family and adult names, parish, Mass time and ministries appear in your listing. Choose which additional details to show.",sharePhoto:'Share our family photo, if uploaded',shareEmail:'Share our email address',sharePhone:'Share our phone number',shareAddress:'Share our complete mailing address',addressAllOrNothing:'Your entire mailing address is shared or none of it is shared—not individual parts.',stepFourDesc:'Review your information and sharing choices before requesting staff approval.',consent:"I understand that staff must approve the registration before my selected information appears in the directory.",approvalDescription:'Your registration will not appear in the directory until parish staff approves it.',editFamily:'Edit family',editParish:'Edit parish',editPrivacy:'Edit photo & privacy',labelAddress:'Mailing address',labelAddressVisible:'Address shared',labelVolunteer:'Willing to volunteer',labelMinistries:'Ministries by adult',labelShare:"Directory visibility",labelPhoto:'Photo shared',massPatrickEnglish:"St. Patrick’s — 8:30 AM (English)",massPatrickSpanish:"St. Patrick’s — 10:30 AM (Spanish)",massOlgEnglish:'Our Lady of Guadalupe — 10:00 AM (English)',massOlgSpanish:'Our Lady of Guadalupe — 12:30 PM (Spanish)',labelMass:'Usual Sunday Mass',noAddress:'Not provided',staffOnly:"Hidden from directory",shared:'Shared',photoNotAdded:'No photo uploaded',completeDescription:"Your registration is pending review in the staff dashboard on this browser.",stepTwoDesc:'Share your parish, usual Sunday Mass, and current ministry roles (if any).'},
 es:{emailRequired:"Correo electrónico de contacto *",accountInfo:"Use un correo ficticio, como nombre@example.com.",addressSummary:'Dirección postal (opcional)',addressHelp:"Elija si la dirección completa aparece en su ficha del directorio.",street:'Calle y número',unit:'Apartamento / Unidad',city:'Ciudad',state:'Estado',zip:'Código postal',massNote:'Seleccione su misa dominical habitual o «Varía» si cambia de horario.',massVaries:'Varía / Sin horario habitual',massQuestion:'Misa dominical habitual (opcional)',ministriesQuestion:'Ministerios de cada adulto (opcional)',ministriesNote:'Seleccione los ministerios actuales de cada adulto durante la misa.',massCoordinator:'Coordinador de misa',reader:'Lector',usher:'Acomodador',eucharistic:'Ministro extraordinario de la Comunión',rosary:'Rosario',choir:'Coro',volunteer:'Nuestra familia está dispuesta a colaborar como voluntaria en eventos parroquiales.',privateTitle:"Visibilidad en el directorio",privateText:"El panel del personal muestra la inscripción completa. El directorio muestra los datos seleccionados abajo después de la aprobación.",privacyTitle:"¿Qué debe aparecer en el directorio?",privacyNote:"El apellido, los nombres de los adultos, la parroquia, el horario de misa y los ministerios aparecen en la ficha. Elija qué datos adicionales mostrar.",sharePhoto:'Compartir nuestra foto familiar, si se ha cargado',shareEmail:'Compartir nuestro correo electrónico',sharePhone:'Compartir nuestro número de teléfono',shareAddress:'Compartir nuestra dirección postal completa',addressAllOrNothing:'Se comparte la dirección completa o no se comparte ninguna parte de ella.',stepFourDesc:'Revise sus datos y preferencias antes de solicitar la aprobación del personal.',consent:"Entiendo que el personal debe aprobar la inscripción antes de que los datos seleccionados aparezcan en el directorio.",approvalDescription:'Su perfil no aparecerá en el directorio hasta que el personal parroquial lo apruebe.',editFamily:'Editar familia',editParish:'Editar parroquia',editPrivacy:'Editar foto y privacidad',labelAddress:'Dirección postal',labelAddressVisible:'Dirección compartida',labelVolunteer:'Disponible para voluntariado',labelMinistries:'Ministerios por adulto',labelShare:"Visibilidad en el directorio",labelPhoto:'Foto compartida',massPatrickEnglish:'San Patricio — 8:30 a. m. (inglés)',massPatrickSpanish:'San Patricio — 10:30 a. m. (español)',massOlgEnglish:'Nuestra Señora de Guadalupe — 10:00 a. m. (inglés)',massOlgSpanish:'Nuestra Señora de Guadalupe — 12:30 p. m. (español)',labelMass:'Misa dominical habitual',noAddress:'No proporcionada',staffOnly:"Oculto en el directorio",shared:'Compartido',photoNotAdded:'No se agregó una foto',completeDescription:"Su inscripción está pendiente de revisión en el panel del personal de este navegador.",stepTwoDesc:'Indique su parroquia, misa habitual y los ministerios en los que participa actualmente.'}
};
Object.assign(translations.en,updates.en);
Object.assign(translations.es,updates.es);
Object.assign(translations.en, { browseDirectory: 'Photo directory', staff: 'Staff dashboard',
 saveError: 'Could not save in this browser. Try a smaller photo or remove it and try again.' });
Object.assign(translations.es, { browseDirectory: 'Directorio fotográfico', staff: 'Panel del personal',
 saveError: 'No se pudo guardar en este navegador. Pruebe con una foto más pequeña o quítela y vuelva a intentarlo.' });

const $=id=>document.getElementById(id);
let lang='en',step=0,photoUrl=null;
const t=k=>translations[lang][k]??k;
const roles=['massCoordinator','reader','usher','eucharistic','rosary','choir'];
const massKeys=['massPatrickEnglish','massPatrickSpanish','massOlgEnglish','massOlgSpanish'];
const roleMap=new Map(); // keyed by stable adult identifier
let nextAdultId=0;
function adultRecords(){return [
 {id:'primary',name:[$('first-name').value.trim(),$('last-name').value.trim()].filter(Boolean).join(' ')},
 ...Array.from(document.querySelectorAll('.adult-row')).map(row=>({id:row.dataset.id,name:row.querySelector('input').value.trim()})).filter(a=>a.name)
];}
function switchLanguage(code){
 lang=code;document.documentElement.lang=code;ParishStore.linkLanguage();
 document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
 document.querySelectorAll('[data-placeholder]').forEach(el=>el.placeholder=t(el.dataset.placeholder));
 $('language-toggle').textContent=code==='en'?'Español':'English';
 document.querySelectorAll('.adult-row input').forEach(el=>el.placeholder=t('adultPlaceholder'));
 document.querySelectorAll('.remove-adult').forEach(el=>el.setAttribute('aria-label',t('removeAdult')));
 renderMass();renderMinistries();render();
}
function render(){
 document.querySelectorAll('.step').forEach(el=>el.hidden=Number(el.dataset.step)!==step);
 $('step-label').textContent=t('stepLabel')(step+1);
 Array.from($('progress-track').children).forEach((el,i)=>el.classList.toggle('active',i<=step));
 $('back').hidden=step===0;$('next').hidden=step===3;$('finish').hidden=step!==3;
 $('form-error').hidden=true;
 if(step===1){renderMass();renderMinistries();}
 if(step===3)review();
}
function addAdult(value=''){
 const div=document.createElement('div');div.className='adult-row';div.dataset.id='adult-'+(++nextAdultId);
 const input=document.createElement('input');input.type='text';input.maxLength=100;input.placeholder=t('adultPlaceholder');input.setAttribute('aria-label',t('adultPlaceholder'));input.value=value;
 const remove=document.createElement('button');remove.type='button';remove.className='remove-adult';remove.textContent='×';remove.setAttribute('aria-label',t('removeAdult'));
 remove.addEventListener('click',()=>{roleMap.delete(div.dataset.id);div.remove();renderMinistries();});
 input.addEventListener('input',renderMinistries);
 div.append(input,remove);$('adults-list').append(div);input.focus();
}
function renderMass(){
 const parish=document.querySelector('input[name="parish"]:checked')?.value;
 const current=$('mass').value;
 const opts=parish==='patrick'?massKeys.slice(0,2):parish==='guadalupe'?massKeys.slice(2):massKeys;
 const options=[['',t('massSelect')],...opts.map(k=>[k,t(k)]),['varies',t('massVaries')]];
 $('mass').replaceChildren(...options.map(([value,label])=>{const o=document.createElement('option');o.value=value;o.textContent=label;return o;}));
 $('mass').value=options.some(([v])=>v===current)?current:'';
}
function renderMinistries(){
 const root=$('adult-ministries');
 const records=adultRecords();
 root.replaceChildren(...records.map(a=>{
  const card=document.createElement('div');card.className='adult-ministry';
  const h=document.createElement('h3');h.textContent=a.name||t('firstName');card.append(h);
  const grid=document.createElement('div');grid.className='checkbox-grid';
  roles.forEach(role=>{const label=document.createElement('label');label.className='check-row';const input=document.createElement('input');input.type='checkbox';input.value=role;
   input.checked=(roleMap.get(a.id)||[]).includes(role);
   input.addEventListener('change',()=>{const set=new Set(roleMap.get(a.id)||[]);input.checked?set.add(role):set.delete(role);roleMap.set(a.id,[...set]);});
   const span=document.createElement('span');span.textContent=t(role);label.append(input,span);grid.append(label);
  });card.append(grid);return card;
 }));
}
function error(msg){$('form-error').textContent=msg;$('form-error').hidden=false;}
function validCurrent(){
 if(step===0){const bad=['family','first-name','last-name','email'].map($).find(el=>!el.value.trim()||!el.checkValidity());if(bad){error(t('required'));bad.focus();return false;}}
 if(step===1&&!document.querySelector('input[name="parish"]:checked')){error(t('parishRequired'));return false;}
 if(step===3&&!$('consent').checked){error(t('consentRequired'));return false;}
 return true;
}
function data(){const adults=adultRecords();return {
 family:$('family').value.trim(),adults,email:$('email').value.trim(),phone:$('phone').value.trim(),
 address:['street','unit','city','state','zip'].map(id=>$(id).value.trim()).filter(Boolean).join(', '),
 parish:document.querySelector('input[name="parish"]:checked')?.value||'',mass:$('mass').value,
 ministries:adults.map(a=>({name:a.name,roles:roleMap.get(a.id)||[]})),
 volunteer:$('volunteer').checked,photo:$('share-photo').checked,emailVisible:$('share-email').checked,
 phoneVisible:$('share-phone').checked,addressVisible:$('share-address').checked,newsletter:$('newsletter').checked
};}
function review(){
 const d=data();$('review-family').textContent=d.family||'—';$('review-adults').textContent=d.adults.map(a=>a.name).filter(Boolean).join(' · ')||'—';
 const photo=$('review-photo');photo.replaceChildren();
 if(photoUrl&&d.photo){const img=document.createElement('img');img.src=photoUrl;img.alt='';photo.append(img);}else photo.textContent='◉';
 const labelRole=d.ministries.map(a=>`${a.name}: ${a.roles.length?a.roles.map(t).join(', '):t('none')}`).join(' | ');
 const show=v=>v?t('shared'):t('staffOnly');
 const rows=[
 [t('labelParish'),d.parish?t(d.parish==='patrick'?'patrick':d.parish==='guadalupe'?'guadalupe':'both'):'—'],
 [t('labelMass'),d.mass?t(d.mass):'—'],[t('labelMinistries'),labelRole||t('none')],
 [t('labelVolunteer'),d.volunteer?t('yes'):t('no')],[t('labelEmail'),d.email||'—'],
 [t('labelPhone'),d.phone||'—'],[t('labelAddress'),d.address||t('noAddress')],
 [t('labelPhoto'),photoUrl&&d.photo?show(true):photoUrl?show(false):t('photoNotAdded')],
 [t('labelEmailVisible'),show(d.emailVisible)],[t('labelPhoneVisible'),show(d.phoneVisible)],
 [t('labelAddressVisible'),show(d.addressVisible&&!!d.address)],[t('labelNewsletter'),d.newsletter?t('yes'):t('no')]];
 $('review-details').replaceChildren(...rows.map(([key,value])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=value;row.append(dt,dd);return row;}));
}
function removePhoto(){photoUrl=null;$('photo').value='';
 const span=document.createElement('span');span.textContent='◉';const cap=document.createElement('small');cap.dataset.i18n='photoPlaceholder';cap.textContent=t('photoPlaceholder');$('photo-preview').replaceChildren(span,cap);$('remove-photo').hidden=true;}
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{$('language-screen').hidden=true;$('registration').hidden=false;$('language-toggle').hidden=false;switchLanguage(button.dataset.language);}));
$('language-toggle').addEventListener('click',()=>switchLanguage(lang==='en'?'es':'en'));
$('add-adult').addEventListener('click',()=>addAdult());
['first-name','last-name'].forEach(id=>$(id).addEventListener('input',renderMinistries));
document.querySelectorAll('input[name="parish"]').forEach(el=>el.addEventListener('change',renderMass));
$('back').addEventListener('click',()=>{step=Math.max(0,step-1);render();});
$('next').addEventListener('click',()=>{if(!validCurrent())return;step=Math.min(3,step+1);render();});
const directoryMass = {
 massPatrickEnglish: 'pat-en', massPatrickSpanish: 'pat-es',
 massOlgEnglish: 'olg-en', massOlgSpanish: 'olg-es', varies: 'varies'
};

$('finish').addEventListener('click', async () => {
 if (!validCurrent()) return;
 const form = $('directory-form');
 form.inert = true;
 const d = data();
 try {
  await ParishStore.update(records => [...records, {
   id: Math.max(0, ...records.map(record => record.id)) + 1,
   family: d.family, adults: d.ministries, email: d.email, phone: d.phone, address: d.address,
   parish: d.parish === 'guadalupe' ? 'olg' : d.parish, mass: directoryMass[d.mass] || '',
   initials: d.adults[0].name.split(/\s+/).slice(0, 2).map(part => [...part][0]).join('').toUpperCase(),
   photo: photoUrl, volunteer: d.volunteer, newsletter: d.newsletter,
   share: { photo: d.photo, email: d.emailVisible, phone: d.phoneVisible, address: d.addressVisible },
   status: 'pending', submitted: new Date().toISOString(), history: []
  }]);
  $('registration').hidden = true;
  $('complete').hidden = false;
  $('complete').querySelector('h2').focus();
 } catch {
  error(t('saveError'));
 } finally {
  form.inert = false;
 }
});
document.querySelectorAll('[data-edit-step]').forEach(btn=>btn.addEventListener('click',()=>{step=Number(btn.dataset.editStep);render();}));
$('restart').addEventListener('click',()=>{removePhoto();$('directory-form').reset();$('adults-list').replaceChildren();roleMap.clear();step=0;$('complete').hidden=true;$('registration').hidden=false;render();});
$('directory-form').addEventListener('submit',e=>e.preventDefault());
$('photo').addEventListener('change', async event => {
 const file = event.target.files[0];
 if (!file) return;
 removePhoto();
 if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
  alert(t('photoError'));
  return;
 }
 event.target.disabled = true;
 $('back').disabled = true;
 $('next').disabled = true;
 const source = URL.createObjectURL(file);
 try {
  const image = new Image();
  image.src = source;
  await image.decode();
  const scale = Math.min(1, 1000 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  photoUrl = canvas.toDataURL('image/jpeg', 0.8);
  const preview = new Image();
  preview.src = photoUrl;
  preview.alt = '';
  $('photo-preview').replaceChildren(preview);
  $('remove-photo').hidden = false;
 } catch {
  alert(t('photoError'));
 } finally {
  URL.revokeObjectURL(source);
  event.target.disabled = false;
  $('back').disabled = false;
  $('next').disabled = false;
 }
});
$('remove-photo').addEventListener('click',removePhoto);

// Remove obsolete browser records even when registration is the entry point.
try { ParishStore.read(); } catch { /* Saving reports storage errors in the form. */ }
const preferred = new URLSearchParams(location.search).get('lang');
if (['en', 'es'].includes(preferred)) document.querySelector(`[data-language="${preferred}"]`).click();
