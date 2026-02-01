document.addEventListener('DOMContentLoaded', ()=>{
  const btnArea = document.getElementById('btnArea');
  const noBtn = document.getElementById('noBtn');
  const yesBtn = document.getElementById('yesBtn');
  const overlay = document.getElementById('overlay');
  const heartsContainer = document.getElementById('hearts');
  const userImage = document.getElementById('userImage');

  function randInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }

  function moveNoRandom(avoidRect){
    const btnW = noBtn.offsetWidth;
    const btnH = noBtn.offsetHeight;
    const maxX = Math.max(0, window.innerWidth - btnW - 12);
    const maxY = Math.max(0, window.innerHeight - btnH - 12);
    let x,y,tries=0;
    do{
      x = randInt(8, maxX);
      y = randInt(8, maxY);
      tries++;
      if(tries>18) break;
    }while(avoidRect && rectsOverlap({left:x,top:y,right:x+btnW,bottom:y+btnH}, avoidRect));
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
  }

  function rectsOverlap(a,b){
    const pad=20; // keep a buffer
    return !(a.right < b.left - pad || a.left > b.right + pad || a.bottom < b.top - pad || a.top > b.bottom + pad);
  }

  // Only move when hovered/focused/touched or clicked — start next to Yes by default
  ['pointerenter','focus','touchstart'].forEach(evt=>{
    noBtn.addEventListener(evt, (e)=>{ e.preventDefault(); const yesR = yesBtn.getBoundingClientRect(); moveNoRandom(yesR); });
  });
  noBtn.addEventListener('click', (e)=>{ e.preventDefault(); const yesR = yesBtn.getBoundingClientRect(); moveNoRandom(yesR); });

  // Yes behavior: open overlay and spawn hearts
  yesBtn.addEventListener('click', ()=>{
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden','false');
    // try to load image.png and center it; hide hug SVG if image loads
    if(userImage){
      const img = new Image();
      img.onload = ()=>{
        userImage.src = 'image.png';
        userImage.classList.remove('hidden');
        const hug = document.querySelector('.hug-wrap'); if(hug) hug.classList.add('hidden');
      };
      img.onerror = ()=>{ userImage.classList.add('hidden'); };
      img.src = 'image.png';
    }
    spawnHearts(40);
  });

  function spawnHearts(n){
    let created = 0;
    const id = setInterval(()=>{
      if(created >= n){ clearInterval(id); return; }
      createHeart(); created++;
    }, 120);
  }

  function createHeart(){
    const heart = document.createElement('div');
    heart.className = 'heart';
    const size = 12 + Math.random()*28;
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';
    heart.style.left = (10 + Math.random()*80) + '%';
    heart.style.bottom = '-40px';
    const dur = 3500 + Math.random()*2200;
    heart.style.animationDuration = dur + 'ms';
    heart.style.transform = 'translateY(0)';
    heartsContainer.appendChild(heart);
    setTimeout(()=> heart.remove(), dur + 200);
  }

  // keep no button inside if window resized
  window.addEventListener('resize', ()=>{
    const area = areaRect();
    const noRect = noBtn.getBoundingClientRect();
    if(noRect.left < area.left || noRect.right > area.right || noRect.top < area.top || noRect.bottom > area.bottom){
      moveNo();
    }
  });
});
