'use strict';

const copy = {
  title: ['Staff dashboard', 'Panel del personal'],
  subtitle: ['Review registrations and manage parish households.', 'Revise inscripciones y administre las familias de las parroquias.'],
  directoryLink: ['Photo directory', 'Directorio fotográfico'],
  status: ['Household status', 'Estado de la familia'],
  pending: ['Pending', 'Pendientes'],
  approved: ['Approved', 'Aprobadas'],
  archived: ['Archived', 'Archivadas'],
  search: ['Search households', 'Buscar familias'],
  placeholder: ['Family, adult, email, phone or ID', 'Familia, adulto, correo, teléfono o ID'],
  flagFilter: ['Review flags', 'Avisos de revisión'],
  allFlags: ['All records', 'Todos los registros'],
  duplicate: ['Possible duplicate', 'Posible duplicado'],
  correction: ['Correction requested', 'Corrección solicitada'],
  rejected: ['Rejected', 'Rechazada'],
  pendingEmpty: ['No pending registrations.', 'No hay inscripciones pendientes.'],
  approvedEmpty: ['No approved households.', 'No hay familias aprobadas.'],
  archivedEmpty: ['No archived households.', 'No hay familias archivadas.'],
  noResults: ['No households match. Try clearing your filters.', 'No se encontraron familias. Pruebe a borrar los filtros.'],
  household: ['household', 'familia'],
  households: ['households', 'familias'],
  review: ['Review', 'Revisar'],
  close: ['Close', 'Cerrar'],
  details: ['Registration details', 'Datos de inscripción'],
  submitted: ['Submitted', 'Fecha de inscripción'],
  primary: ['Primary adult', 'Adulto principal'],
  account: ['Contact email', 'Correo de contacto'],
  volunteer: ['Parish event volunteering', 'Voluntariado en eventos parroquiales'],
  newsletter: ['Newsletter interest', 'Interés en el boletín'],
  shared: ['Shown in directory', 'Visible en el directorio'],
  private: ['Hidden from directory', 'Oculto en el directorio'],
  yes: ['Yes', 'Sí'],
  no: ['No', 'No'],
  matches: ['Matches to review', 'Coincidencias para revisar'],
  matchHelp: ['Compare matching records before approving. A match can be legitimate.', 'Compare los registros coincidentes antes de aprobar. Una coincidencia puede ser legítima.'],
  byName: ['Primary adult', 'Adulto principal'],
  byEmail: ['Email', 'Correo'],
  byPhone: ['Phone', 'Teléfono'],
  history: ['Activity history', 'Historial de actividad'],
  approve: ['Approve', 'Aprobar'],
  reject: ['Reject', 'Rechazar'],
  request: ['Request correction', 'Solicitar corrección'],
  edit: ['Edit household', 'Editar familia'],
  archive: ['Archive', 'Archivar'],
  restore: ['Return to pending', 'Devolver a pendientes'],
  settings: ['Settings', 'Configuración'],
  changed: ['This record changed. Reopen it and try again.', 'Este registro cambió. Vuelva a abrirlo e inténtelo de nuevo.'],
  resetData: ['Clear local records', 'Borrar registros locales'],
  resetDataHelp: ['Permanently clear all pending, approved and archived registrations on this browser?', '¿Borrar permanentemente todas las inscripciones pendientes, aprobadas y archivadas de este navegador?'],
  reason: ['Reason (required)', 'Motivo (obligatorio)'],
  rejectHelp: ['This moves the household to Archived with a Rejected label. The reason stays in the activity history.', 'La familia pasa a Archivadas con la etiqueta Rechazada. El motivo queda en el historial de actividad.'],
  requestHelp: ['The household stays Pending with a correction flag. The request is recorded here only.', 'La familia sigue pendiente con un aviso de corrección. La solicitud se registra solo aquí.'],
  approveHelp: ['This adds the household to the photo directory using its sharing choices.', 'La familia aparecerá en la directorio fotográfico según sus preferencias de privacidad.'],
  archiveHelp: ['This moves the household to Archived and removes it from the photo directory.', 'La familia pasa a Archivadas y deja de aparecer en la directorio fotográfico.'],
  restoreHelp: ['This returns the household to the review queue.', 'La familia vuelve a la lista de revisión.'],
  cancel: ['Cancel', 'Cancelar'],
  back: ['Back to review', 'Volver a la revisión'],
  save: ['Save changes', 'Guardar cambios'],
  familyName: ['Family name', 'Apellido de la familia'],
  adultName: ['Full name', 'Nombre completo'],
  sharing: ['Sharing preferences', 'Preferencias de privacidad'],
  shareEmail: ['Share email', 'Compartir correo'],
  sharePhone: ['Share phone', 'Compartir teléfono'],
  shareAddress: ['Share complete address', 'Compartir dirección completa'],
  sharePhoto: ['Share family photo', 'Compartir foto familiar'],
  approveDone: ['Household approved.', 'Familia aprobada.'],
  rejectDone: ['Rejection recorded.', 'Rechazo registrado.'],
  requestDone: ['Correction request recorded.', 'Solicitud de corrección registrada.'],
  archiveDone: ['Household archived.', 'Familia archivada.'],
  restoreDone: ['Household returned to Pending.', 'La familia volvió a Pendientes.'],
  editDone: ['Household updated.', 'Familia actualizada.'],
  resetDone: ['Local records cleared.', 'Se borraron los registros locales.'],
  storageError: ['Browser storage is unavailable. Changes could not be saved.', 'El almacenamiento del navegador no está disponible. No se pudieron guardar los cambios.']
};

const roleKeys = ['massCoordinator', 'reader', 'usher', 'eucharistic', 'rosary', 'choir'];
const massKeys = ['pat-en', 'pat-es', 'olg-en', 'olg-es', 'varies'];
const statuses = ['pending', 'approved', 'archived'];
const parishes = ['patrick', 'olg', 'both'];
const byId = id => document.getElementById(id);
let lang = ParishStore.language();
let status = 'pending';
let noticeKey = '';
let storageFailed = false;
let returnFocus;
const tr = key => copy[key]?.[lang === 'es' ? 1 : 0] ?? labels[lang][key] ?? key;
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
const phoneDigits = value => String(value ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
const formatDate = value => new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'America/Chicago' }).format(new Date(value));

let records = [];

function announce(key) {
  noticeKey = key;
  byId('notice').textContent = [key && tr(key), storageFailed && tr('storageError')].filter(Boolean).join(' ');
}

function refresh() {
  try {
    records = ParishStore.read();
    storageFailed = false;
  } catch {
    records = [];
    storageFailed = true;
  }
  announce(noticeKey);
  renderQueue();
}

class RecordChanged extends Error {}

async function persist(form, key, previous, replacement) {
  form.inert = true;
  try {
    records = await ParishStore.update(previous ? latest => {
      const current = latest.find(item => item.id === previous.id);
      if (JSON.stringify(current) !== JSON.stringify(previous)) throw new RecordChanged();
      return latest.map(item => item.id === previous.id ? replacement : item);
    } : null);
    storageFailed = false;
    announce(key);
    renderQueue();
    return true;
  } catch (error) {
    if (error instanceof RecordChanged) {
      noticeKey = 'changed';
      refresh();
      dialog.close();
    } else {
      form.querySelector('[role="alert"]').textContent = tr('storageError');
    }
    return false;
  } finally {
    form.inert = false;
  }
}

function duplicates(record) {
  const keys = [
    ['byEmail', item => norm(item.email)],
    ['byPhone', item => phoneDigits(item.phone)],
    ['byName', item => norm(item.adults[0].name).replace(/\s+/g, ' ')]
  ];
  return records.filter(other => other.id !== record.id).flatMap(other => {
    const reasons = keys.filter(([, value]) => value(record) && value(record) === value(other)).map(([key]) => key);
    return reasons.length ? [{ other, reasons }] : [];
  });
}

const displayId = record => `FD-${String(record.id).padStart(3, '0')}`;
const badge = (key, warning = false) => `<span class="badge${warning ? ' alert' : ''}">${tr(key)}</span>`;
const action = (key, style = 'secondary') => `<button type="button" class="button ${style}" data-action="${key}">${tr(key)}</button>`;
const rows = pairs => `<dl class="review-details">${pairs.map(([key, value]) =>
  `<div><dt>${tr(key)}</dt><dd>${escapeHTML(value || '—')}</dd></div>`).join('')}</dl>`;

function options(keys, selected) {
  return keys.map(key => `<option value="${key}"${key === selected ? ' selected' : ''}>${key ? tr(key) : '—'}</option>`).join('');
}

function setFilterOptions(id, keys) {
  const select = byId(id);
  select.innerHTML = options(keys, select.value);
}

function applyLanguage() {
  document.documentElement.lang = lang;
  ParishStore.linkLanguage();
  document.title = `${tr('title')} | ${tr('eyebrow')}`;
  document.querySelectorAll('[data-t]').forEach(node => { node.textContent = tr(node.dataset.t); });
  document.querySelectorAll('[data-aria]').forEach(node => node.setAttribute('aria-label', tr(node.dataset.aria)));
  document.querySelectorAll('[data-placeholder]').forEach(node => { node.placeholder = tr(node.dataset.placeholder); });
  byId('language').textContent = lang === 'en' ? 'Español' : 'English';
  byId('language').lang = lang === 'en' ? 'es' : 'en';
  setFilterOptions('parish-filter', ['allParishes', ...parishes]);
  setFilterOptions('flag-filter', ['allFlags', 'duplicate', 'correction', 'rejected']);
  announce(noticeKey);
  renderQueue();
}

function renderQueue() {
  const query = norm(byId('query').value);
  const parish = byId('parish-filter').value;
  const flag = byId('flag-filter').value;
  const counts = Object.fromEntries(statuses.map(key => [key, records.filter(record => record.status === key).length]));
  const existing = byId('statuses').querySelectorAll('button');
  if (!existing.length) {
    byId('statuses').innerHTML = statuses.map(key => `<button type="button" data-status="${key}"><strong></strong><span></span></button>`).join('');
  }
  byId('statuses').querySelectorAll('button').forEach(button => {
    const key = button.dataset.status;
    button.setAttribute('aria-pressed', String(key === status));
    button.firstElementChild.textContent = counts[key];
    button.lastElementChild.textContent = tr(key);
  });
  byId('queue-title').textContent = tr(status);
  const visible = records.filter(record => {
    if (record.status !== status || (parish !== 'allParishes' && parish !== record.parish)) return false;
    if (flag !== 'allFlags' && !(flag === 'duplicate' ? duplicates(record).length : record[flag])) return false;
    const haystack = norm([displayId(record), record.family, ...record.adults.map(adult => adult.name),
      record.email, record.phone, phoneDigits(record.phone), tr(record.parish)].join(' '));
    return haystack.includes(query);
  }).sort((a, b) => b.submitted.localeCompare(a.submitted) || b.id - a.id);
  byId('count').textContent = `${visible.length} ${tr(visible.length === 1 ? 'household' : 'households')}`;
  byId('empty').hidden = visible.length > 0;
  byId('empty').textContent = counts[status] ? tr('noResults') : tr(status + 'Empty');
  byId('records').innerHTML = visible.map(record => `<li class="record">
    <span class="avatar" aria-hidden="true">${escapeHTML(record.initials)}</span>
    <div><h3>${escapeHTML(record.family)}</h3>
    <p>${escapeHTML(record.adults.map(adult => adult.name).join(' · '))}</p>
    <p>${tr(record.parish)} · ${formatDate(record.submitted)} · ${displayId(record)}</p>
    ${duplicates(record).length ? badge('duplicate', true) : ''}${record.correction ? badge('correction', true) : ''}${record.rejected ? badge('rejected') : ''}</div>
    <button type="button" class="button button-primary" data-record="${record.id}" aria-label="${tr('review')} ${escapeHTML(record.family)}">${tr('review')}</button>
  </li>`).join('');
}

const dialog = byId('dialog');
const detail = byId('detail');
let currentRecord;
let mode;

function show(title, content) {
  byId('dialog-title').textContent = title;
  detail.innerHTML = content;
  if (!dialog.open) {
    returnFocus = document.activeElement;
    dialog.showModal();
  }
  dialog.scrollTop = 0;
  byId('dialog-title').focus();
}

function review(record) {
  currentRecord = record;
  mode = 'review';
  const matches = duplicates(record);
  const visible = key => tr(record.share[key] && record[key] ? 'shared' : 'private');
  const workflow = {
    pending: action('approve', 'button-primary') + action('request') + action('reject', 'danger') + action('archive', 'danger'),
    approved: action('archive', 'danger'),
    archived: action('restore', 'button-primary')
  };
  show(record.family, `<p>${displayId(record)} · ${badge(record.status)}
    ${record.correction ? badge('correction', true) : ''}${record.rejected ? badge('rejected') : ''}</p>
    ${matches.length ? `<section class="approval-note"><h3>${tr('matches')}</h3><p>${tr('matchHelp')}</p><ul>${
      matches.map(({ other, reasons }) => `<li>${escapeHTML(other.family)} · ${displayId(other)} · ${tr(other.status)}
      · ${reasons.map(tr).join(', ')} <button type="button" class="text-button" data-record="${other.id}">${tr('review')}</button></li>`).join('')
    }</ul></section>` : ''}
    <section><h3>${tr('details')}</h3>${record.photo ? `<img class="staff-photo" src="${escapeHTML(record.photo)}" alt="${tr('photo')}">` : ''}${rows([
      ['submitted', formatDate(record.submitted)], ['primary', record.adults[0].name],
      ['parish', tr(record.parish)], ['mass', record.mass && tr(record.mass)],
      ['account', `${record.email} · ${visible('email')}`],
      ['phoneLabel', record.phone && `${record.phone} · ${visible('phone')}`],
      ['address', record.address && `${record.address} · ${visible('address')}`],
      ['photo', record.photo ? `${tr('photoPlaceholder')} · ${visible('photo')}` : tr('withoutPhoto')],
      ['volunteer', tr(record.volunteer ? 'yes' : 'no')], ['newsletter', tr(record.newsletter ? 'yes' : 'no')]
    ])}</section>
    <section><h3>${tr('adults')}</h3>
    ${record.adults.map(adult => `<p><strong>${escapeHTML(adult.name)}</strong><br>${adult.roles.length ? adult.roles.map(tr).join(' · ') : tr('notListed')}</p>`).join('')}</section>
    ${record.history.length ? `<section><h3>${tr('history')}</h3><ul>${[...record.history].reverse().map(entry =>
      `<li>${formatDate(entry.date)} · ${tr(entry.action + 'Done')}${entry.note ? `<br>${escapeHTML(entry.note)}` : ''}</li>`).join('')}</ul></section>` : ''}
    <div class="actions">${workflow[record.status]}${action('edit')}</div>`);
}

function massChoices(parish) {
  return ['', ...massKeys.filter(key => key === 'varies' || parish === 'both' ||
    key.startsWith(parish === 'patrick' ? 'pat-' : 'olg-'))];
}

function checkbox(name, label, checked) {
  return `<label class="check-row"><input type="checkbox" name="${name}"${checked ? ' checked' : ''}>${tr(label)}</label>`;
}

function field(name, label, value, type = 'text', required = false, max = 120) {
  return `<label class="field"><span>${tr(label)}</span><input name="${name}" type="${type}" maxlength="${max}"
    value="${escapeHTML(value)}"${required ? ' required' : ''}${required && type === 'text' ? ' pattern=".*\\S.*"' : ''}></label>`;
}

function edit(record) {
  mode = 'edit';
  show(tr('edit'), `<form id="edit-form" autocomplete="off">
    <div class="edit-grid">
      ${field('family', 'familyName', record.family, 'text', true, 80)}
      ${field('email', 'account', record.email, 'email', true)}
      ${field('phone', 'phoneLabel', record.phone, 'tel', false, 32)}
      ${field('address', 'address', record.address, 'text', false, 250)}
      <label class="field"><span>${tr('parish')}</span><select name="parish">${options(parishes, record.parish)}</select></label>
      <label class="field"><span>${tr('mass')}</span><select name="mass">${options(massChoices(record.parish), record.mass)}</select></label>
    </div>
    ${record.adults.map((adult, index) => `<fieldset>
      <legend>${index ? `${tr('adults')} · ${index + 1}` : tr('primary')}</legend>
      ${field(`adult-${index}`, 'adultName', adult.name, 'text', true, 100)}
      <p>${tr('ministries')}</p><div class="edit-grid">${roleKeys.map(role => checkbox(`role-${index}-${role}`, role, adult.roles.includes(role))).join('')}</div>
    </fieldset>`).join('')}
    <fieldset><legend>${tr('sharing')}</legend><div class="edit-grid">
      ${record.photo ? checkbox('sharePhoto', 'sharePhoto', record.share.photo) : ''}
      ${checkbox('shareEmail', 'shareEmail', record.share.email)}
      ${checkbox('sharePhone', 'sharePhone', record.share.phone)}
      ${checkbox('shareAddress', 'shareAddress', record.share.address)}
      ${checkbox('volunteer', 'volunteer', record.volunteer)}
      ${checkbox('newsletter', 'newsletter', record.newsletter)}
    </div></fieldset>
    <p class="notice" role="alert"></p>
    <div class="actions"><button type="submit" class="button button-primary">${tr('save')}</button>${action('back')}</div>
  </form>`);
  const form = byId('edit-form');
  form.elements.parish.addEventListener('change', () => {
    form.elements.mass.innerHTML = options(massChoices(form.elements.parish.value), form.elements.mass.value);
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const updated = structuredClone(record);
    const values = new FormData(form);
    ['family', 'email', 'phone', 'address', 'parish', 'mass'].forEach(key => { updated[key] = values.get(key).trim(); });
    ['volunteer', 'newsletter'].forEach(key => { updated[key] = values.has(key); });
    ['photo', 'email', 'phone', 'address'].forEach(key => {
      updated.share[key] = Boolean(updated[key]) && values.has(`share${key[0].toUpperCase()}${key.slice(1)}`);
    });
    updated.adults.forEach((adult, index) => {
      adult.name = values.get(`adult-${index}`).trim();
      adult.roles = roleKeys.filter(role => values.has(`role-${index}-${role}`));
    });
    updated.initials = updated.adults[0].name.split(/\s+/).slice(0, 2).map(part => [...part][0]).join('').toUpperCase();
    log(updated, 'edit');
    if (await persist(form, 'editDone', record, updated)) review(updated);
  });
}

function log(record, actionKey, note = '') {
  record.history.push({ action: actionKey, date: new Date().toISOString(), note });
}

function clearFilters() {
  byId('query').value = '';
  byId('parish-filter').value = 'allParishes';
  byId('flag-filter').value = 'allFlags';
  renderQueue();
}

function confirmAction(key) {
  const record = key === 'resetData' ? null : currentRecord;
  mode = key;
  const requiresNote = ['reject', 'request'].includes(key);
  show(tr(key), `<p>${tr(key + 'Help')}</p>
    <form id="confirm-form" autocomplete="off">
      <p class="notice" role="alert"></p>
      ${requiresNote ? `<label class="field">${tr('reason')}<textarea name="note" rows="3" maxlength="500" required></textarea></label>` : ''}
      <div class="actions"><button class="button button-primary" type="submit">${tr(key)}</button>${action('cancel')}</div>
    </form>`);
  byId('confirm-form').addEventListener('submit', async event => {
    event.preventDefault();
    const input = event.currentTarget.elements.note;
    const note = input?.value.trim() ?? '';
    if (requiresNote && !note) {
      input.setCustomValidity(tr('reason'));
      input.reportValidity();
      input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
      return;
    }
    const updated = record && structuredClone(record);
    if (updated) {
      const next = { approve: 'approved', reject: 'archived', request: 'pending', archive: 'archived', restore: 'pending' };
      updated.status = next[key];
      updated.correction = key === 'request';
      updated.rejected = key === 'reject';
      log(updated, key, note);
    }
    if (!(await persist(event.currentTarget, key === 'resetData' ? 'resetDone' : key + 'Done', record, updated))) return;
    if (key === 'resetData') {
      status = 'pending';
      clearFilters();
    }
    dialog.close();
  });
}

function reviewFromClick(event) {
  const button = event.target.closest('[data-record]');
  if (!button) return false;
  const record = records.find(record => record.id === Number(button.dataset.record));
  if (record) review(record);
  return true;
}

byId('records').addEventListener('click', reviewFromClick);
detail.addEventListener('click', event => {
  if (reviewFromClick(event)) return;
  const key = event.target.closest('[data-action]')?.dataset.action;
  if (!key) return;
  if (key === 'back' || (key === 'cancel' && mode !== 'resetData')) review(currentRecord);
  else if (key === 'cancel') dialog.close();
  else if (key === 'edit') edit(currentRecord);
  else confirmAction(key);
});
byId('statuses').addEventListener('click', event => {
  const button = event.target.closest('[data-status]');
  if (!button) return;
  status = button.dataset.status;
  renderQueue();
});
byId('language').addEventListener('click', () => {
  lang = lang === 'en' ? 'es' : 'en';
  applyLanguage();
});
byId('query').addEventListener('input', renderQueue);
['parish-filter', 'flag-filter'].forEach(id => byId(id).addEventListener('change', renderQueue));
byId('clear').addEventListener('click', clearFilters);
byId('reset-data').addEventListener('click', () => confirmAction('resetData'));
byId('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  const replacement = returnFocus?.dataset.record && byId('records').querySelector(`[data-record="${returnFocus.dataset.record}"]`);
  (returnFocus?.isConnected ? returnFocus : replacement || byId('statuses').querySelector('[aria-pressed="true"]')).focus();
});
applyLanguage();
ParishStore.subscribe(refresh);
refresh();
