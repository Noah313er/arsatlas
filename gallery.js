'use strict';

const AtlasGallery = (() => {
 const STORE = 'paintings';
 const MAX_FILE_SIZE = 30 * 1024 * 1024;
 const MAX_EDGE = 1800;
 const MAX_PIXELS = 65_000_000;
 const dateFormat = new Intl.DateTimeFormat('de-DE',{dateStyle:'medium',timeZone:'UTC'});
 let connection;
 const urls = new WeakMap();

 function database() {
  if (!connection) {
   connection = new Promise((resolve,reject) => {
    const request = indexedDB.open('arsatlas:gallery',1);
    request.onupgradeneeded = () => {
     const store = request.result.createObjectStore(STORE,{keyPath:'id',autoIncrement:true});
     store.createIndex('byEpoch','epochId');
    };
    request.onsuccess = () => {
     const db = request.result;
     db.onversionchange = () => { db.close(); connection = undefined; };
     resolve(db);
    };
    request.onerror = () => reject(request.error);
   }).catch(error => { connection = undefined; throw error; });
  }
  return connection;
 }

 async function transaction(mode,run) {
  const db = await database();
  return new Promise((resolve,reject) => {
   const tx = db.transaction(STORE,mode);
   const result = run(tx.objectStore(STORE));
   tx.oncomplete = () => resolve(result.result);
   tx.onabort = () => reject(tx.error);
  });
 }

 async function save(entry,id) {
  if (id === undefined) {
   return transaction('readwrite',store => store.add(entry));
  }

  let updated = false;
  await transaction('readwrite',store => {
   const current = store.get(id);
   current.onsuccess = () => {
    if (!current.result) return;
    store.put({...current.result,...entry});
    updated = true;
   };
   return current;
  });
  if (!updated) throw new Error('Das Bild wurde bereits gelöscht.');
  return id;
 }

 async function preparePhoto(file) {
  if (file.size > MAX_FILE_SIZE) throw new Error('Wähle ein Bild bis 30 MB.');
  if (file.type === 'image/svg+xml') throw new Error('Wähle ein Foto, zum Beispiel JPEG, PNG oder WebP.');
  const url = URL.createObjectURL(file);
  try {
   const image = new Image();
   await new Promise((resolve,reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error('Das Bild kann nicht geöffnet werden. Versuche es mit JPEG, PNG oder WebP.'));
    image.src = url;
   });
   if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth * image.naturalHeight > MAX_PIXELS) {
    throw new Error('Die Bildauflösung ist zu groß. Wähle eine kleinere Version.');
   }
   const scale = Math.min(1,MAX_EDGE / Math.max(image.naturalWidth,image.naturalHeight));
   const canvas = document.createElement('canvas');
   canvas.width = Math.max(1,Math.round(image.naturalWidth*scale));
   canvas.height = Math.max(1,Math.round(image.naturalHeight*scale));
   const ctx = canvas.getContext('2d',{alpha:false});
   ctx.fillStyle = '#fff';
   ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(image,0,0,canvas.width,canvas.height);
   return await new Promise((resolve,reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Das Bild konnte nicht gespeichert werden.')),'image/jpeg',0.86);
   });
  } finally {
   URL.revokeObjectURL(url);
  }
 }

 function clear(owner) {
  for (const url of urls.get(owner) ?? []) URL.revokeObjectURL(url);
  urls.delete(owner);
 }

 function cards(entries,owner,editable) {
  clear(owner);
  const objectUrls = [];
  urls.set(owner,objectUrls);
  return entries.map(entry => {
   const imageUrl = URL.createObjectURL(entry.photo);
   objectUrls.push(imageUrl);
   const epoch = byId(entry.epochId);
   const date = entry.date ? new Date(entry.date+'T00:00:00Z') : null;
   const dateLabel = date && Number.isFinite(date.getTime()) ? dateFormat.format(date) : '';
   const metadata = (entry.exhibitionPlace ? '<dt>Ausstellungsort</dt><dd>'+esc(entry.exhibitionPlace)+'</dd>' : '')+
    (dateLabel ? '<dt>Datum</dt><dd><time datetime="'+esc(entry.date)+'">'+esc(dateLabel)+'</time></dd>' : '');
   return `
    <figure class="artwork gallery-card">
     <img src="${imageUrl}" alt="${esc(entry.title)}" loading="lazy" decoding="async">
     <figcaption>
      <strong>${esc(entry.title)}</strong>
      ${editable ? (epoch ? '<button class="text-button" type="button" data-open="'+epoch.id+'">'+esc(epoch.name)+'</button>' : '<span>Ohne Zuordnung</span>') : ''}
      ${metadata ? '<dl class="gallery-meta">'+metadata+'</dl>' : ''}
      ${entry.notes ? '<p class="gallery-note">'+esc(entry.notes)+'</p>' : ''}
      ${editable ? '<div class="actions"><button type="button" class="btn" data-edit-photo="'+entry.id+'">Bearbeiten</button><button type="button" class="btn danger" data-delete-photo="'+entry.id+'">Löschen</button></div>' : ''}
     </figcaption>
    </figure>`;
  }).join('');
 }

 async function mountProfile(section,epochId) {
  try {
   const entries = await transaction('readonly',store => store.index('byEpoch').getAll(epochId));
   if (!section.isConnected || !section.closest('dialog')?.open || !entries.length) return;
   section.hidden = false;
   section.innerHTML = '<h3>Aus meiner Galerie</h3><div class="artwork-grid">'+cards(entries.reverse(),section,false)+'</div>';
  } catch {
   // The rest of the profile is usable even when local storage is unavailable.
  }
 }

 function formMarkup(requireEpoch = false) {
  return `
   <form class="panel gallery-form">
    <fieldset>
     <legend>${requireEpoch ? 'Galerieeintrag' : 'Gemälde hinzufügen'}</legend>
     <div class="gallery-fields">
      <label id="gallery-photo-label">Bild auswählen<input type="file" name="photo" accept="image/*" required></label>
      <label>Titel <input type="text" name="title" maxlength="160" placeholder="Optional"></label>
      <label>Ausstellungsort <input type="text" name="exhibitionPlace" maxlength="180" placeholder="Optional"></label>
      <label>Datum <input type="date" name="date"></label>
      <label class="gallery-epoch">Kunstströmung
       <select name="epoch"${requireEpoch ? ' required' : ''}><option value="">${requireEpoch ? 'Kunstströmung wählen' : 'Ohne Zuordnung'}</option>
        ${Object.entries(ERAS).map(([id,label]) => '<optgroup label="'+esc(label)+'">'+
         EPOCHS.filter(epoch => epoch.era === id).map(epoch => '<option value="'+epoch.id+'">'+esc(epoch.name)+'</option>').join('')+'</optgroup>').join('')}
       </select>
      </label>
      <label class="gallery-notes">Notizen<textarea name="notes" rows="3" maxlength="10000"></textarea></label>
     </div>
     <div class="actions">
      <button class="btn primary" type="submit">Bild speichern</button>
      <button class="btn" type="button" id="cancel-gallery-edit" hidden>Abbrechen</button>
      ${requireEpoch ? '<a href="#gallery" class="btn" id="view-gallery-after-save" hidden>Zur Galerie</a>' : ''}
     </div>
    </fieldset>
    <p class="subtle">Bilder und Notizen bleiben auf diesem Gerät und sind offline verfügbar.</p>
    <p class="subtle gallery-status" role="status"></p>
   </form>`;
 }

 function connectForm(form,onSaved) {
  const fieldset = form.querySelector('fieldset');
  const fields = form.elements;
  const photo = fields.namedItem('photo');
  const title = fields.namedItem('title');
  const place = fields.namedItem('exhibitionPlace');
  const date = fields.namedItem('date');
  const epoch = fields.namedItem('epoch');
  const notes = fields.namedItem('notes');
  const cancel = form.querySelector('#cancel-gallery-edit');
  const legend = form.querySelector('legend');
  const defaultLegend = legend.textContent;
  const label = form.querySelector('#gallery-photo-label');
  const status = form.querySelector('.gallery-status');
  const viewGallery = form.querySelector('#view-gallery-after-save');
  let editing;

  function reset() {
   editing = undefined;
   form.reset();
   photo.required = true;
   legend.textContent = defaultLegend;
   label.firstChild.textContent = 'Bild auswählen';
   cancel.hidden = true;
  }

  cancel.onclick = () => {
   reset();
   status.textContent = '';
   photo.focus();
  };
  form.onsubmit = async event => {
   event.preventDefault();
   if (fieldset.disabled) return;
   const file = photo.files[0];
   const entry = {
    title:title.value.trim() || editing?.title || file?.name.replace(/\.[^.]+$/,'').slice(0,160) || 'Unbenanntes Gemälde',
    exhibitionPlace:place.value.trim(),
    date:date.value,
    epochId:byId(epoch.value) ? epoch.value : '',
    notes:notes.value.trim()
   };
   fieldset.disabled = true;
   status.textContent = 'Bild wird gespeichert …';
   try {
    if (file) entry.photo = await preparePhoto(file);
    if (!form.isConnected) return;
    await save(entry,editing?.id);
    if (!form.isConnected) return;
    reset();
    if (viewGallery) {
     epoch.value = entry.epochId;
     viewGallery.hidden = false;
    }
    if (onSaved) await onSaved();
    status.textContent = 'Bild gespeichert.';
   } catch (error) {
    status.textContent = error instanceof Error ? error.message : 'Speichern fehlgeschlagen. Prüfe den verfügbaren Speicher.';
   } finally {
    fieldset.disabled = false;
   }
  };
  return {
   edit(entry) {
    editing = entry;
    photo.value = '';
    photo.required = false;
    label.firstChild.textContent = 'Bild ersetzen (optional)';
    legend.textContent = 'Gemälde bearbeiten';
    title.value = entry.title;
    place.value = entry.exhibitionPlace ?? '';
    date.value = entry.date ?? '';
    notes.value = entry.notes;
    epoch.value = entry.epochId;
    cancel.hidden = false;
    status.textContent = '';
    title.focus();
   },
   discardEdit(id) {
    if (editing?.id === id) reset();
   }
  };
 }

 function mountCapture(root) {
  root.innerHTML = formMarkup(true);
  connectForm(root.querySelector('form'));
 }

 function mount(root) {
  root.innerHTML = `
   <h1>Meine Galerie</h1>
   <p class="lead">Speichere Fotos von Gemälden mit deinen Notizen. Zugeordnete Bilder erscheinen auch im Profil der Kunstströmung.</p>
   ${formMarkup()}
   <h2 class="gallery-heading" tabindex="-1">Meine Gemälde</h2>
   <div id="gallery-items" class="artwork-grid" aria-busy="true"></div>`;
  const form = root.querySelector('form');
  const fieldset = form.querySelector('fieldset');
  const status = form.querySelector('.gallery-status');
  const list = root.querySelector('#gallery-items');
  let entries = [];
  const editor = connectForm(form,refresh);

  async function refresh() {
   try {
    entries = (await transaction('readonly',store => store.getAll())).reverse();
    if (!list.isConnected) return;
    list.innerHTML = entries.length ? cards(entries,list,true) : '<div class="empty">Du hast noch keine Bilder gespeichert.</div>';
   } catch {
    if (!list.isConnected) return;
    list.textContent = 'Die Galerie konnte nicht geladen werden. Prüfe, ob dein Browser lokalen Speicher zulässt.';
   } finally {
    list.setAttribute('aria-busy','false');
   }
  }

  list.onclick = async event => {
   const button = event.target.closest('[data-edit-photo], [data-delete-photo]');
   if (!button || fieldset.disabled) return;
   const entry = entries.find(item => item.id === Number(button.dataset.editPhoto ?? button.dataset.deletePhoto));
   if (!entry) return;
   if (button.dataset.editPhoto !== undefined) {
    editor.edit(entry);
    return;
   }
   if (!confirm('Dieses Bild und seine Notizen aus deiner Galerie löschen?')) return;
   fieldset.disabled = true;
   button.disabled = true;
   try {
    await transaction('readwrite',store => store.delete(entry.id));
    editor.discardEdit(entry.id);
    await refresh();
    status.textContent = 'Bild gelöscht.';
    root.querySelector('.gallery-heading')?.focus();
   } catch {
    button.disabled = false;
    status.textContent = 'Das Bild konnte nicht gelöscht werden.';
   } finally {
    fieldset.disabled = false;
   }
  };
  refresh();
 }

 return { mount,mountCapture,mountProfile,clear };
})();
