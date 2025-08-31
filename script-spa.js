document.addEventListener('DOMContentLoaded', () => {

  const music = document.getElementById('background-music');

  // Jouer musique au premier clic
  document.body.addEventListener('click', ()=>{ music.play().catch(()=>{}); }, {once:true});

  // Navigation entre sections
  const sections = document.querySelectorAll('.section');
  const cards = document.querySelectorAll('.card[data-section]');
  const backButtons = document.querySelectorAll('.back-btn');
  const home = document.getElementById('home');
  const main = document.getElementById('main');
  const enterBtn = document.getElementById('enter-btn');

  function showSection(id){
    sections.forEach(s=>s.style.display='none');
    const sec = document.getElementById(id);
    if(sec) sec.style.display='flex';
  }

  if(enterBtn){
    enterBtn.addEventListener('click', ()=>{
      home.style.display='none';
      main.style.display='flex';
    });
  }

  cards.forEach(card=>{
    card.addEventListener('click', ()=>{
      const target = card.dataset.section;
      showSection(target);
    });
  });

  backButtons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      showSection('main');
    });
  });

  // Tirage du jour
  const predictionCard = document.getElementById('prediction-card');
  const domainButtons = document.getElementById('domain-buttons');
  const domainPredictions = {
    amour: ["Un amour secret pourrait bientôt se révéler.","Des sentiments profonds vont émerger.","Vous rencontrerez quelqu'un qui change votre vie."],
    argent: ["Une opportunité financière se profile.","Soyez attentif à vos dépenses.","Un gain inattendu pourrait arriver."],
    vie: ["Une journée propice aux décisions personnelles.","Écoutez vos instincts pour guider vos choix.","Un changement pourrait améliorer votre quotidien."],
    travail: ["Une opportunité professionnelle se présente.","Soyez vigilant dans vos projets.","La collaboration sera fructueuse aujourd'hui."]
  };

  if(predictionCard){
    predictionCard.addEventListener('click', ()=>{ domainButtons.style.display='flex'; });
  }

  document.querySelectorAll('.domain-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const domain = btn.dataset.domain;
      const arr = domainPredictions[domain];
      const text = arr[Math.floor(Math.random()*arr.length)];
      predictionCard.querySelector('p').textContent = text;
    });
  });

  // Horoscope
  const horoscopes = {
    belier:["Bélier, l'action est favorable.","Prenez des initiatives."],
    taureau:["Taureau, patience et sérénité.","Une surprise agréable arrive."],
    gemeaux:["Gémeaux, communication favorisée.","Rencontre enrichissante."],
    cancer:["Cancer, créativité et intuition.","Moment propice aux émotions."],
    lion:["Lion, confiance et énergie.","Projet important avancera."],
    vierge:["Vierge, précision et réflexion.","Une décision claire à prendre."],
    balance:["Balance, harmonie et équilibre.","Relations positives."],
    scorpion:["Scorpion, introspection et intuition.","Événement inattendu."],
    sagittaire:["Sagittaire, aventure et curiosité.","Surprise agréable à venir."],
    capricorne:["Capricorne, patience et organisation.","Travail et effort récompensés."],
    verseau:["Verseau, innovation et créativité.","Soyez prêt à surprendre."],
    poissons:["Poissons, écoutez votre cœur.","Intuition favorisée."]
  };

  document.querySelectorAll('#horoscope .card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const sign = card.dataset.sign;
      const text = horoscopes[sign][Math.floor(Math.random()*horoscopes[sign].length)];
      card.textContent = `${card.dataset.sign.toUpperCase()} : ${text}`;
    });
  });

  // Quiz
  document.querySelectorAll('.quiz-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      alert("Vous avez choisi : "+btn.dataset.answer);
    });
  });

  // Prédiction IA
  const freeBtn = document.getElementById('free-predict');
  const payBtn = document.getElementById('pay-predict');
  const questionInput = document.getElementById('question-input');
  const predictResult = document.getElementById('predict-result');

  function generatePrediction(question, paid=false){
    const responses = [
      "Les étoiles indiquent une surprise positive.",
      "Une décision importante se profile dans votre avenir proche.",
      "L'intuition vous guidera dans votre démarche.",
      "Un événement inattendu vous apportera un apprentissage.",
      "La patience sera votre alliée aujourd'hui."
    ];
    if(paid){
      return "🌟 Prédiction complète : " + responses[Math.floor(Math.random()*responses.length)] + " (analyse détaillée de : '"+question+"')";
    } else {
      return "✨ Prédiction gratuite : " + responses[Math.floor(Math.random()*responses.length)];
    }
  }

  if(freeBtn){
    freeBtn.addEventListener('click', ()=>{
      const q = questionInput.value.trim();
      if(!q){ predictResult.textContent="Veuillez poser une question."; return; }
      predictResult.textContent = generatePrediction(q,false);
    });
  }

  if(payBtn){
    payBtn.addEventListener('click', ()=>{
      const q = questionInput.value.trim();
      if(!q){ predictResult.textContent="Veuillez poser une question."; return; }
      const confirmPay = confirm("Simuler paiement pour prédiction complète ?");
      if(confirmPay){
        predictResult.textContent = generatePrediction(q,true);
      }
    });
  }

  // Starfield
  const canvas = document.getElementById('starfield');
  if(canvas){
    const ctx = canvas.getContext('2d');
    let stars = [];
    let width, height;
    function resizeCanvas(){ width=canvas.width=window.innerWidth; height=canvas.height=window.innerHeight;}
    window.addEventListener('resize',resizeCanvas);
    resizeCanvas();
    for(let i=0;i<150;i++){ stars.push({x:Math.random()*width,y:Math.random()*height,r:Math.random()*2,dx:(Math.random()-0.5)*0.5,dy:(Math.random()-0.5)*0.5,alpha:Math.random(),dAlpha:Math.random()*0.02}); }
    function drawStars(){
      ctx.clearRect(0,0,width,height);
      stars.forEach(s=>{
        s.alpha+=s.dAlpha; if(s.alpha>1||s.alpha<0)s.dAlpha*=-1;
        ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fillStyle=`rgba(255,255,255,${s.alpha})`; ctx.fill();
        s.x+=s.dx; s.y+=s.dy;
        if(s.x<0)s.x=width;if(s.x>width)s.x=0;if(s.y<0)s.y=height;if(s.y>height)s.y=0;
      });
      requestAnimationFrame(drawStars);
    }
    drawStars();
  }

});
