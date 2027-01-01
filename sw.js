// Guarda la app en el móvil para que funcione sin cobertura. Cambia V al publicar una versión nueva.
const V='almacen-4',FILES=['./','manifest.json','zxing.js','zxing-wasm.js','xlsx.js','qr.js','equipo.txt','icono-192.png','icono-512.png','ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-simd-lstm.wasm.js','ocr/eng.traineddata.gz'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('almacen-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const save=x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put(r,c)))}return x};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(save).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)))});
