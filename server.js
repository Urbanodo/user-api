// server.js
// Point d'entrée principal de l'API REST.
// Ce fichier configure Express, connecte la base de données
// et définit les 4 routes CRUD pour le modèle User.

require('dotenv').config(); // Charge les variables d'environnement définies dans .env
const express = require('express');
const connectDB = require('./config/db'); // Fonction de connexion à MongoDB
const User = require('./models/User'); // Modèle Mongoose User

const app = express();

// Middleware pour parser automatiquement le JSON envoyé dans le corps des requêtes
app.use(express.json());

// Connexion à la base de données MongoDB (locale ou Atlas, selon le .env)
connectDB();

// -------------------------------------------------
// ROUTE GET : récupère tous les utilisateurs
// -------------------------------------------------
app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // Récupère tous les documents de la collection "users"
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------------------------------------
// ROUTE POST : ajoute un nouvel utilisateur
// -------------------------------------------------
app.post('/users', async (req, res) => {
  try {
    // Crée un nouveau document User à partir des données envoyées dans le body
    const newUser = new User(req.body);
    const savedUser = await newUser.save(); // Sauvegarde en base de données
    res.status(201).json(savedUser);
  } catch (error) {
    // 400 : erreur côté client (ex : champ requis manquant, email déjà utilisé)
    res.status(400).json({ message: error.message });
  }
});

// -------------------------------------------------
// ROUTE PUT : modifie un utilisateur par son ID
// -------------------------------------------------
app.put('/users/:id', async (req, res) => {
  try {
    // req.params.id récupère l'ID passé dans l'URL (ex: /users/64f1...)
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // new: renvoie le doc mis à jour / runValidators: applique les règles du schéma
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// -------------------------------------------------
// ROUTE DELETE : supprime un utilisateur par son ID
// -------------------------------------------------
app.delete('/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({
      message: 'Utilisateur supprimé avec succès',
      user: deletedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------------------------------------
// Démarrage du serveur Express
// -------------------------------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
