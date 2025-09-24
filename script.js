(function(){
  const MAXLEN = 6;
  let pin = [];

  const maskedEl = document.getElementById('masked');
  const keys = document.querySelectorAll('.key');
  const submitBtn = document.getElementById('submitBtn');
  const clearBtn = document.getElementById('clearBtn');

  function render(){
    if(pin.length === 0){
      maskedEl.textContent = '------';
    } else if(pin.length < MAXLEN){
      const masked = '*'.repeat(Math.max(0, pin.length-1));
      const last = pin[pin.length-1] || '';
      maskedEl.textContent = masked + last.padStart(1, '\u00A0');
    } else {
      maskedEl.textContent = '*'.repeat(MAXLEN);
    }
  }

  function pressKey(k, el){
    if(k === 'C'){ pin = []; render(); return; }
    if(k === 'back'){ pin.pop(); render(); return; }

    if(pin.length >= MAXLEN) return;
    pin.push(k);
    render();

    if(el){
      el.classList.add('primary');
      setTimeout(()=> el.classList.remove('primary'), 200);
    }
  }

  keys.forEach(k=>{
    k.addEventListener('click', ()=> pressKey(k.dataset.key, k));
  });

  window.addEventListener('keydown', (e)=>{
    if(e.key >= '0' && e.key <= '9') pressKey(e.key);
    if(e.key === 'Backspace') pressKey('back');
    if(e.key.toLowerCase() === 'c') pressKey('C');
    if(e.key === 'Enter') submit();
  });

  function submit(){
    if(pin.length < 4){
      alert('PIN muito curto');
      return;
    }
    const pinValue = pin.join('');
    console.log('Enviando PIN', pinValue);

    fetch('/api/check-pin', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({pin: pinValue})
    }).then(res=>{
      if(res.ok) return res.json();
      throw new Error('Erro de rede');
    }).then(json=>{
      alert('Resposta do servidor: ' + JSON.stringify(json));
      pin = [];
      render();
    }).catch(err=>{
      console.error(err);
      alert('Falha ao autenticar. (exemplo, endpoint /api/check-pin não existe)');
    });
  }

  submitBtn.addEventListener('click', submit);
  clearBtn.addEventListener('click', ()=>{ pin=[]; render(); });

  render();
})();
