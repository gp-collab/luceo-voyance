document.addEventListener('DOMContentLoaded', () => {

  const predictionCard = document.getElementById('prediction-card');
  const domainButtons = document.getElementById('domain-buttons');
  const predictionSound = document.getElementById('prediction-sound');

  // --- Prédictions par domaine ---
  const predictions = {
    amour: [
      "Un amour secret pourrait bientôt se révéler.",
      "Des sentiments profonds vont émerger.",
      "Vous rencontrerez quelqu'un qui change votre vie.",
      "Un rapprochement inattendu avec un proche."
    ],
    argent: [
      "Une opportunité financière se profile.",
      "Soyez attentif à vos dépenses.",
      "Un gain inattendu pourrait arriver.",
      "Évitez les décisions impulsives."
    ],
    vie: [
      "Une journée propice aux décisions personnelles.",
      "Écoutez vos instincts pour guider vos choix.",
      "Un changement pourrait améliorer votre quotidien.",
      "Prenez du temps pour vous recentrer."
    ],
    travail: [
      "Une opportunité professionnelle se présente.",
      "Soyez vigilant dans vos projets.",
      "La collaboration sera fructueuse aujourd'hui.",
      "Une idée innovante pourrait porter ses fruits."
    ]
  };

  // --- Affichage des domaines ---
  predictionCard.addEventListener('click', () => {
    domainButtons.style.display = 'block';
  });

  // --- Sélection du domaine et prédiction aléatoire ---
  document.querySelectorAll('.domain-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const domain = btn.dataset.domain;
      const choices = predictions[domain];
      const text = choices[Math.floor(Math.random() * choices.length)];

      predictionCard.querySelector('p').textContent = text;
      predictionCard.style.transition = 'opacity 0.5s, text-shadow 1s';
      predictionCard.style.opacity = 0;
      setTimeout(() => {
        predictionCard.style.opacity = 1;
        predictionCard.style.textShadow = '0 0 8px gold, 0 0 12px #ffd700';
      }, 50);

      // Jouer le son
      if(predictionSound){
        predictionSound.currentTime = 0;
        predictionSound.play().catch(()=>{});
      }

      setTimeout(() => { predictionCard.style.textShadow = 'none'; }, 1200);
    });
  });

});
