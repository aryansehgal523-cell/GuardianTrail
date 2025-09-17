(function(){
  const map = L.map('map', { zoomControl: false }).setView([25.5788, 91.8933], 12);
  L.control.zoom({ position:'bottomright' }).addTo(map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);

  let heatLayer, cluster, userMarker, routePolyline;

  const riskZones = [
    { name:'High-risk ridge', lat:25.55, lng:91.86, r:500 },
    { name:'Restricted forest', lat:25.60, lng:91.92, r:350 },
  ];
  riskZones.forEach(z=>{
    L.circle([z.lat,z.lng], { radius:z.r, color:'#ff6b6b', fillColor:'#f87171', fillOpacity:0.15, weight:1, dashArray:'4 6' }).addTo(map).bindTooltip(z.name);
  });

  const pins = [
    [25.59,91.89, 0.6], [25.57,91.90, 0.8], [25.58,91.88, 0.2], [25.61,91.92, 0.7], [25.56,91.86, 0.9], [25.60,91.91, 0.4]
  ];
  heatLayer = L.heatLayer(pins, { radius:24, blur:12, maxZoom:17 }).addTo(map);

  cluster = L.markerClusterGroup();
  pins.forEach(([lat,lng])=> cluster.addLayer(L.marker([lat,lng])));
  map.addLayer(cluster);

  function inRiskZone(latlng){
    return riskZones.some(z => map.distance(latlng, L.latLng(z.lat,z.lng)) <= z.r);
  }

  function updateSafetyScore(){
    const scoreEl = document.getElementById('score');
    const base = 90;
    const randPenalty = Math.floor(Math.random()*6);
    const nearRisk = userMarker ? (inRiskZone(userMarker.getLatLng())? 30 : 0) : 0;
    const score = Math.max(10, base - randPenalty - nearRisk);
    scoreEl.textContent = score;
  }

  function pushAdvisory(msg){
    const li = document.createElement('li');
    li.textContent = msg;
    document.getElementById('advisories').prepend(li);
  }

  function moveUser(latlng){
    if (!userMarker){ userMarker = L.marker(latlng, { draggable:false }).addTo(map).bindTooltip('You'); }
    else userMarker.setLatLng(latlng);
    map.panTo(latlng, { animate:true, duration:.5 });
    if (inRiskZone(latlng)){
      pushAdvisory('Entering high-risk zone. Suggest alternate safe path.');
    }
    updateSafetyScore();
  }

  // Simulate route movement
  const btnSim = document.getElementById('btnSimRoute');
  btnSim.addEventListener('click', ()=>{
    if (routePolyline){ map.removeLayer(routePolyline); }
    const path = [[25.575,91.88],[25.582,91.885],[25.589,91.892],[25.596,91.898],[25.603,91.905]];
    routePolyline = L.polyline(path, { color:'#6ae1ff' }).addTo(map);
    let i=0; moveUser(path[0]);
    const t = setInterval(()=>{
      i++; if (i>=path.length){ clearInterval(t); return; }
      moveUser(path[i]);
      if (i===3){ pushAdvisory('Deviation detected. Re-routing to safer corridor.'); }
    }, 1200);
  });

  // Toggle layers
  document.getElementById('btnHeat').addEventListener('click', ()=>{
    if (map.hasLayer(heatLayer)) map.removeLayer(heatLayer); else heatLayer.addTo(map);
  });
  document.getElementById('btnClusters').addEventListener('click', ()=>{
    if (map.hasLayer(cluster)) map.removeLayer(cluster); else map.addLayer(cluster);
  });

  // SOS
  document.getElementById('btnSOS').addEventListener('click', async ()=>{
    let pos = userMarker ? userMarker.getLatLng() : map.getCenter();
    pushAdvisory(`SOS triggered. Location sent: ${pos.lat.toFixed(4)}, ${pos.lng.toFixed(4)}`);
    const did = localStorage.getItem('gt_did') || 'did:gt:anon';
    console.log('Dispatching SOS', { did, lat:pos.lat, lng:pos.lng, ts:Date.now() });
    alert('SOS dispatched to nearest unit and contacts.');
  });

  // Report unsafe pin
  document.getElementById('btnReport').addEventListener('click', ()=>{
    const c = map.getCenter();
    const m = L.marker([c.lat + (Math.random()-.5)*0.01, c.lng + (Math.random()-.5)*0.01], { title:'Community Report' }).addTo(map);
    cluster.addLayer(m);
    heatLayer.addLatLng([c.lat, c.lng, 0.8]);
    pushAdvisory('Community safety pin submitted. Pending verification.');
  });

  // Tracking opt-in
  document.getElementById('optTrack').addEventListener('change', (e)=>{
    pushAdvisory(e.target.checked ? 'Family tracking enabled (opt-in).' : 'Family tracking disabled.');
  });

})();