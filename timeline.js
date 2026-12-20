'use strict';

const AtlasTimeline = (() => {
 const periods = {
  antike_ma: { start:-800, end:1500, ticks:[-800,1,800,1500] },
  neuzeit: { start:1400, end:1770, ticks:[1400,1500,1600,1700,1770] },
  '19jh': { start:1770, end:1920, ticks:[1770,1820,1870,1920] },
  moderne: { start:1900, end:1940, ticks:[1900,1910,1920,1930,1940] },
  nachkrieg: { start:1940, end:Math.max(2025,new Date().getFullYear()), ticks:[1940,1960,1980,2000,2020] }
 };

 function years(time) {
  const dates = [...time.matchAll(/(\d+)(er|\s+v\. Chr\.)?/g)];
  const start = Number(dates[0][1]) * (dates[0][2]?.includes('v.') ? -1 : 1);
  const end = dates[1] ? Number(dates[1][1]) + (dates[1][2] === 'er' ? 9 : 0) : null;
  return [start,end];
 }

 function workCards(works,profile) {
  return works.map(work => {
   const epoch = byId(work.epochId);
   return `
    <figure class="artwork">
     ${work.image ? '<img src="./'+esc(work.image)+'" alt="'+esc(work.alt)+'" loading="lazy" decoding="async">' : ''}
     <figcaption${work.image ? '' : ' class="artwork-source-only"'}>
      <strong>${esc(work.title)}</strong>
      <span>${esc(work.artist)} · ${esc(work.date)}</span>
      ${profile ? '' : '<button type="button" class="text-button" data-open="'+epoch.id+'">'+esc(epoch.name)+'</button>'}
      <a class="source" href="${esc(work.source)}" target="_blank" rel="noopener noreferrer">${work.image ? '' : 'Online ansehen · '}${esc(work.museum)}</a>
     </figcaption>
    </figure>`;
  }).join('');
 }

 function profile(epochId) {
  const works = ATLAS_WORKS.filter(work => work.epochId === epochId);
  return works.length ? `
   <section class="profile-section">
    <h3>Ausgewählte Werke</h3>
    <div class="artwork-grid">${workCards(works,true)}</div>
   </section>` : '';
 }

 function drawPeriod(id,label) {
  const period = periods[id];
  const epochs = EPOCHS.filter(epoch => epoch.era === id);
  const works = ATLAS_WORKS.filter(work => byId(work.epochId).era === id);
  const position = year => 100*(year-period.start)/(period.end-period.start);
  const tickLabel = year => year < 0 ? Math.abs(year)+' v. Chr.' : String(year);
  const ticks = period.ticks.map((year,index) => `
   <span class="time-tick${index === 0 ? ' first' : ''}${position(year) > 85 ? ' last' : ''}"
         style="--point:${position(year)}%">${tickLabel(year)}</span>`).join('');
  const gridLines = period.ticks.slice(1).map(year => `
   <i class="time-line" style="--point:${position(year)}%"></i>`).join('');
  const rows = epochs.map(epoch => {
   const [start,end] = years(epoch.time);
   return `
    <li class="time-row">
     <button class="time-label text-button" type="button" data-open="${epoch.id}">
      <strong>${esc(epoch.name)}</strong><small>${esc(epoch.time)}</small>
     </button>
     <div class="time-track" aria-hidden="true">
      ${gridLines}
      <span class="time-bar${end === null ? ' open-end' : ''}"
            style="--start:${position(start)}%;--end:${100-position(end ?? period.end)}%"></span>
     </div>
    </li>`;
  }).join('');
  return `
   <section class="time-period" data-time-period="${id}" aria-labelledby="time-${id}">
    <h2 id="time-${id}">${esc(label)}</h2>
    <div class="time-chart">
     <div class="time-scale" aria-hidden="true"><div class="time-axis">${ticks}</div></div>
     <ul class="time-rows">${rows}</ul>
    </div>
    ${works.length ? '<h3 class="time-works-title">Künstler und Werke</h3><div class="artwork-grid">'+workCards(works,false)+'</div>' : ''}
   </section>`;
 }

 function mount(root) {
  const labels = Object.entries(ERAS);
  root.innerHTML = `
   <h1>Zeitstrahl</h1>
   <p class="lead">Entdecke, wann Kunstströmungen entstanden, welche sich überschnitten und welche Werke sie geprägt haben.</p>
   <label class="time-filter">Zeitabschnitt
    <select id="time-filter"><option value="">Alle Zeitabschnitte</option>
     ${labels.map(([id,label]) => '<option value="'+id+'">'+esc(label)+'</option>').join('')}
    </select>
   </label>
   <p class="subtle">Jeder Abschnitt hat eine eigene Skala. Balken zeigen ungefähre Zeiträume, Pfeile ein offenes Ende.</p>
   ${labels.map(([id,label]) => drawPeriod(id,label)).join('')}`;
  const filter = root.querySelector('#time-filter');
  filter.onchange = () => {
   root.querySelectorAll('[data-time-period]').forEach(section => {
    section.hidden = Boolean(filter.value && section.dataset.timePeriod !== filter.value);
   });
  };
 }

 return { mount, profile };
})();
