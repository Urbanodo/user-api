# User API – REST API avec Express & Mongoose

API REST permettant de gérer des utilisateurs (CRUD complet) avec Node.js, Express et MongoDB (via Mongoose).

## 📁 Structure du projet

```
user-api/
├── config/
│   └── db.js          # Connexion à MongoDB
├── models/
│   └── User.js         # Schéma et modèle Mongoose
├── .env                 # Variables d'environnement (PORT, MONGO_URI)
├── .gitignore
├── package.json
└── server.js            # Point d'entrée + routes Express
```

## 🚀 Installation

1. Ouvre le dossier dans VS Code.
2. Installe les dépendances :
   ```bash
   npm install
   ```
3. Configure le fichier `.env` :
   - Pour MongoDB **local** : laisse `mongodb://localhost:27017/userdb` (assure-toi que MongoDB tourne en local).
   - Pour **MongoDB Atlas** : remplace `MONGO_URI` par ton URI de connexion Atlas (Database > Connect > Drivers).
4. Démarre le serveur :
   ```bash
   npm start
   ```
   ou en mode développement (rechargement automatique) :
   ```bash
   npm run dev
   ```
5. Tu devrais voir dans la console :
   ```
   ✅ MongoDB connecté avec succès
   🚀 Serveur démarré sur le port 5000
   ```

## 🔌 Routes disponibles

| Méthode | Route        | Description                       | Body (JSON)                                 |
|---------|--------------|------------------------------------|----------------------------------------------|
| GET     | /users       | Retourne tous les utilisateurs     | —                                              |
| POST    | /users       | Ajoute un nouvel utilisateur       | `{ "name": "Ali", "email": "ali@mail.com", "age": 25 }` |
| PUT     | /users/:id   | Modifie un utilisateur par son ID  | `{ "name": "Ali Updated" }`                   |
| DELETE  | /users/:id   | Supprime un utilisateur par son ID | —                                              |

## 🧪 Tester avec Postman

1. **GET** `http://localhost:5000/users` → liste tous les utilisateurs.
2. **POST** `http://localhost:5000/users` → onglet Body > raw > JSON :
   ```json
   {
     "name": "Fatou Diop",
     "email": "fatou.diop@mail.com",
     "age": 28
   }
   ```
3. **PUT** `http://localhost:5000/users/<ID_DE_L_UTILISATEUR>` → onglet Body > raw > JSON :
   ```json
   {
     "age": 29
   }
   ```
4. **DELETE** `http://localhost:5000/users/<ID_DE_L_UTILISATEUR>`

> Astuce : récupère l'`_id` d'un utilisateur via la route GET pour tester PUT et DELETE.

## 📦 Dépendances

- [express](https://expressjs.com/) – serveur web et routage
- [mongoose](https://mongoosejs.com/) – modélisation des données MongoDB
- [dotenv](https://www.npmjs.com/package/dotenv) – chargement des variables d'environnement
- [nodemon](https://www.npmjs.com/package/nodemon) – rechargement automatique en dev (devDependency)
