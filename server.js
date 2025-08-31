const express = require('express');
const fetch = require('node-fetch');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();

// Pour parser les requêtes JSON
app.use(express.json());

// Sert tous les fichiers du projet (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Endpoint pour générer une prédiction IA
app.post('/generate-prediction', async (req, res) => {
  const question = req.body.question;
  const premium = req.body.premium || false;

  if (!question) return res.status(400).json({ error: "Question manquante" });

  // Choix du modèle selon premium ou non
  const modelToUse = premium ? "gpt-4" : "gpt-3.5-turbo";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: modelToUse,
        messages: [
          { role: "system", content: "Tu es un voyant mystique qui donne des prédictions détaillées et inspirantes." },
          { role: "user", content: question }
        ],
        max_tokens: 600
      })
    });

    if (!response.ok) {
      // Si erreur API (ex : crédit insuffisant)
      return res.status(response.status).json({ error: "Impossible de générer la prédiction premium. Utilisez la version gratuite." });
    }

    const data = await response.json();
    const prediction = data.choices[0].message.content;
    res.json({ prediction });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur, essayez plus tard ou utilisez la version gratuite." });
  }
});

// Lancement du serveur sur le port 3000 ou celui défini dans .env
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
