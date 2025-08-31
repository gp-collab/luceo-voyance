document.addEventListener('DOMContentLoaded', () => {

  // Musique au clic
  const music = document.getElementById('background-music');
  if (music) {
    document.body.addEventListener('click', () => {
      music.play().catch(()=>{});
    }, {once:true});
  }

  // Bouton Entrer index.html
  const enterBtn = document.getElementById('enter-btn');
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      document.getElementById('home').style.display='none';
      document.getElementById('main').style.display='flex';
    });
  }

  // Animation cartes
  const cards = document.querySelectorAll('.card');
  cards.forEach((card,i)=>{
    card.style.opacity=0; card.style.transform='translateY(20px)';
    setTimeout(()=>{
      card.style.transition='opacity 0.8s ease, transform 0.8s ease';
      card.style.opacity=1; card.style.transform='translateY(0)';
    }, 200*i);
  });

  // Fond étoilé
  const canvas = document.getElementById('starfield');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let width,height,stars=[],shootingStars=[];
    function resize(){ width=canvas.width=window.innerWidth; height=canvas.height=window.innerHeight; }
    window.addEventListener('resize',resize); resize();

    for(let i=0;i<150;i++){ stars.push({x:Math.random()*width,y:Math.random()*height,r:Math.random()*2.5,dx:(Math.random()-0.5)*0.7,dy:(Math.random()-0.5)*0.7,alpha:Math.random(),dAlpha:Math.random()*0.02}); }

    function addShooting(){ shootingStars.push({x:Math.random()*width,y:0,length:Math.random()*150+50,speed:Math.random()*10+6}); }

    function drawShooting(){ for(let i=0;i<shootingStars.length;i++){ const s=shootingStars[i]; ctx.beginPath(); ctx.moveTo(s.x,s.y); ctx.lineTo(s.x-s.length*0.5,s.y+s.length); ctx.strokeStyle='rgba(255,255,255,0.8)'; ctx.stroke(); s.x+=s.speed*0.5; s.y+=s.speed; if(s.y>height) shootingStars.splice(i,1); } }

    function drawStars(){
      ctx.clearRect(0,0,width,height);
      stars.forEach(s=>{ s.alpha+=s.dAlpha; if(s.alpha>1||s.alpha<0)s.dAlpha*=-1; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fillStyle=`rgba(255,255,255,${s.alpha})`; ctx.fill(); s.x+=s.dx;s.y+=s.dy; if(s.x<0)s.x=width;if(s.x>width)s.x=0;if(s.y<0)s.y=height;if(s.y>height)s.y=0; });
      if(Math.random()<0.01) addShooting();
      drawShooting();
      requestAnimationFrame(drawStars);
    }

    drawStars();
  }

});
