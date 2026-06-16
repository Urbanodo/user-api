// models/User.js
// Ce fichier définit le schéma Mongoose pour un utilisateur,
// puis exporte le modèle qui sera utilisé dans server.js.

const mongoose = require('mongoose');

// Définition du schéma : structure des documents "User" dans MongoDB
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // Le nom est obligatoire
    },
    email: {
      type: String,
      required: true,
      unique: true, // Pas deux utilisateurs avec le même email
    },
    age: {
      type: Number,
      required: false,
    },
  },
  {
    timestamps: true, // Ajoute automatiquement createdAt et updatedAt
  }
);

// Création et export du modèle "User" basé sur le schéma ci-dessus
// Mongoose créera/utilisera automatiquement la collection "users" dans MongoDB
module.exports = mongoose.model('User', userSchema);
