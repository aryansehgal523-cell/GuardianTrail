(function(){
  const map = L.map('dmap').setView([25.58, 91.89], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);

  const units = [[25.575,91.88],[25.59,91.90],[25.61,91.92],[25.565,91.87]];
  units.forEach((p,i)=> L.marker(p).addTo(map).bindTooltip('Unit '+(i+1)));

  const alerts = [
    { id:'A-1023', type:'SOS', lat:25.592, lng:91.901, risk:0.9 },
    { id:'A-1024', type:'GeoFence', lat:25.56, lng:91.872, risk:0.6 },
    { id:'A-1025', type:'Inactivity', lat:25.605, lng:91.914, risk:0.7 },
  ];
  alerts.forEach(a=> L.circle([a.lat,a.lng], { radius:180, color:'#ff6b6b', fill:false }).addTo(map).bindTooltip(`${a.type}: ${a.id}`));

  // Heatmap of clusters
  const heat = L.heatLayer(alerts.map(a=>[a.lat,a.lng,a.risk]), { radius:26, blur:12 }).addTo(map);

  // Recent alerts list
  const list = document.getElementById('listAlerts');
  alerts.forEach(a=>{
    const li = document.createElement('li');
    li.textContent = `${a.id} • ${a.type} • risk ${(a.risk*100)|0}%`;
    list.appendChild(li);
  })
  document.getElementById('alertsCount').textContent = alerts.length;

  // Chart
  const ctx = document.getElementById('chartAlerts');
  // eslint-disable-next-line no-undef
  new Chart(ctx, {
    type:'line', data:{
      labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets:[{ label:'Alerts', data:[6,4,7,5,8,10,12], borderColor:'#6ae1ff', backgroundColor:'rgba(106,225,255,.2)' }]
    }, options:{ plugins:{ legend:{ labels:{ color:'#e6ecff' } } }, scales:{ x:{ ticks:{ color:'#9bb1ff' } }, y:{ ticks:{ color:'#9bb1ff' } } } }
  });

  // Patrol suggestion (simple TSP-ish order)
  document.getElementById('btnSuggest').addEventListener('click', ()=>{
    const pts = alerts.map(a=> L.latLng(a.lat,a.lng));
    const start = units[0];
    const ordered = [start];
    const remaining = pts.slice();
    let cur = L.latLng(start);
    while(remaining.length){
      let best=0, bestD=Infinity;
      remaining.forEach((p,i)=>{ const d = cur.distanceTo(p); if (d<bestD){ best=i; bestD=d; } });
      cur = remaining.splice(best,1)[0];
      ordered.push(cur);
    }
    L.polyline(ordered, { color:'#8b5cf6' }).addTo(map);
  });

  document.getElementById('btnEfir').addEventListener('click', ()=>{
    alert('Auto E-FIR drafted for missing person case A-1025. Review sent to duty officer.');
  });
})();