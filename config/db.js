// config/db.js
// Ce fichier gère la connexion à la base de données MongoDB via Mongoose.

const mongoose = require('mongoose');

// Fonction asynchrone qui établit la connexion à MongoDB
const connectDB = async () => {
  try {
    // mongoose.connect utilise l'URI défini dans le fichier .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connecté avec succès');
  } catch (error) {
    // En cas d'échec de connexion, on affiche l'erreur et on arrête le serveur
    console.error('❌ Erreur de connexion à MongoDB :', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
