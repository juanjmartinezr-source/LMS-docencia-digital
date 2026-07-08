// Lógica básica para herramienta ¿Qué puedo sembrar?
async function loadCrops(){
  try{
    const res = await fetch('json/crops.json');
    return await res.json();
  }catch(e){
    console.error('No se pudo cargar crops.json', e);
    return [];
  }
}

function fitsRange(value, range){
  if(range == null) return true;
  if(typeof range === 'object'){
    if(range.min != null && value < range.min) return false;
    if(range.max != null && value > range.max) return false;
  }
  return true;
}

function renderResults(matches, notMatches){
  const container = document.getElementById('results');
  container.innerHTML = '';
  if(matches.length===0){
    container.innerHTML = `<div class="empty-state">
      <span class="icon-circle clay"><i class="fa-solid fa-cloud-showers-heavy"></i></span>
      <h3>Ningún cultivo coincide con estas condiciones</h3>
      <p>Prueba ajustando la altitud, temperatura o humedad — revisa también los cultivos no recomendados para entender por qué.</p>
    </div>`;
  }
  matches.forEach(c => {
    const el = document.createElement('article');
    el.className = 'card';
    const regionChips = (c.regions||[]).map(r => `<span class="chip leaf"><i class="fa-solid fa-map-pin"></i> ${r}</span>`).join('');
    el.innerHTML = `<div class="card-head"><span class="icon-circle"><i class="fa-solid fa-leaf"></i></span><h3 style="margin:0">${c.name} <small class="small" style="font-weight:400">${c.scientific || ''}</small></h3></div>
      <div class="row"><img src="${c.image || 'assets/placeholder.svg'}" alt="${c.name}" style="width:76px;height:76px;object-fit:contain;border-radius:12px;background:var(--paper-tint);padding:8px;margin-right:10px;flex-shrink:0"/><div>
      <p style="margin:0 0 4px"><strong>Temp:</strong> ${c.temperature?.min ?? '-'}–${c.temperature?.max ?? '-'} °C</p>
      <p style="margin:0 0 4px"><strong>Altitud:</strong> ${c.altitude?.min ?? '-'}–${c.altitude?.max ?? '-'} m</p>
      <p style="margin:0"><strong>Humedad:</strong> ${c.humidity?.min ?? '-'}–${c.humidity?.max ?? '-'} %</p>
      </div></div>
      <p>${c.recommendations || ''}</p>
      ${regionChips ? `<div class="chip-row">${regionChips}</div>` : ''}
    `;
    container.appendChild(el);
  });

  if(notMatches.length){
    const el = document.createElement('div');
    el.className = 'card';
    el.style.gridColumn = '1/-1';
    el.innerHTML = `<div class="card-head"><span class="icon-circle clay"><i class="fa-solid fa-triangle-exclamation"></i></span><h3 style="margin:0">Cultivos no recomendados</h3></div>`;
    notMatches.forEach(n => {
      const p = document.createElement('div');
      p.className = 'crop-not';
      p.innerHTML = `<i class="fa-solid fa-xmark" style="color:var(--clay);margin-top:2px"></i><span><strong>${n.name}:</strong> ${n.reason}</span>`;
      el.appendChild(p);
    });
    container.appendChild(el);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  const crops = await loadCrops();
  const form = document.getElementById('plantForm');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const alt = Number(document.getElementById('altitud').value || 0);
    const temp = Number(document.getElementById('temperatura').value || 0);
    const hum = Number(document.getElementById('humedad').value || 0);

    const matches = [];
    const notMatches = [];
    crops.forEach(c => {
      const okTemp = fitsRange(temp, c.temperature);
      const okAlt = fitsRange(alt, c.altitude);
      const okHum = fitsRange(hum, c.humidity);
      if(okTemp && okAlt && okHum) matches.push(c);
      else {
        // razón simple
        const reasons = [];
        if(!okTemp) reasons.push('Temperatura fuera de rango');
        if(!okAlt) reasons.push('Altitud fuera de rango');
        if(!okHum) reasons.push('Humedad fuera de rango');
        notMatches.push({ name: c.name, reason: reasons.join(', ') });
      }
    });

    renderResults(matches, notMatches);
  });

  document.getElementById('clearBtn').addEventListener('click', () => {
    form.reset();
    document.getElementById('results').innerHTML = '';
  });
});
