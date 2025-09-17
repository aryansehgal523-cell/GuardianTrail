(function(){
  const form = document.getElementById('idForm');
  const out = document.getElementById('idOutput');
  const qrel = document.getElementById('qrcode');
  const btnProof = document.getElementById('btnProof18');

  function hash(str){
    let h = 2166136261;
    for (let i=0;i<str.length;i++){
      h ^= str.charCodeAt(i);
      h += (h<<1) + (h<<4) + (h<<7) + (h<<8) + (h<<24);
    }
    return ('00000000'+(h>>>0).toString(16)).slice(-8);
  }

  function genDID(payload){
    const body = btoa(JSON.stringify(payload));
    const sig = hash(body).slice(0,8);
    return `did:gt:${sig}.${body}`;
  }

  function renderQR(text){
    qrel.innerHTML = '';
    new QRCode(qrel, { text, width:180, height:180, colorDark:'#e6ecff', colorLight:'transparent', correctLevel:QRCode.CorrectLevel.M });
  }

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      name: fd.get('name'), kyc: fd.get('kyc'), nation: fd.get('nation'), phone: fd.get('phone'),
      start: fd.get('start'), end: fd.get('end'), emergency: fd.get('emergency'), itinerary: fd.get('itinerary'),
      age: Number(fd.get('age')), issuedAt: Date.now()
    };
    const did = genDID(payload);
    document.getElementById('outName').textContent = payload.name;
    document.getElementById('outNation').textContent = payload.nation;
    document.getElementById('outTrip').textContent = `${payload.start} → ${payload.end}`;
    document.getElementById('outEmergency').textContent = payload.emergency;
    document.getElementById('outDid').textContent = did;
    document.getElementById('outValid').textContent = `Valid until ${payload.end}`;
    renderQR(did);
    out.classList.remove('hidden');
    localStorage.setItem('gt_did', did);
  });

  btnProof.addEventListener('click', ()=>{
    const age = Number(new FormData(form).get('age'));
    const claim = 'age>=18';
    const salt = Math.random().toString(36).slice(2);
    const proof = hash(`${claim}|${age}|${salt}`);
    const revealed = hash(`${claim}|${salt}`);
    alert(`ZK-style proof (toy):\ncommit=${revealed}\nproof=${proof}\nVerifier checks length + format without reading age.`);
  })
})();