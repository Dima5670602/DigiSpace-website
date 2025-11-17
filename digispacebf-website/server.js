const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Le middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'frontend')));

// La routes pour les pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'index.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'services.html'));
});

app.get('/produits', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'produits.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'contact.html'));
});

// La route POST pour le formulaire de contact
app.post('/contact', (req, res) => {
  const { nom, email, message } = req.body;
  
  console.log('Nouveau message reçu:');
  console.log('Nom:', nom);
  console.log('Email:', email);
  console.log('Message:', message);
  
  res.json({ 
    success: true, 
    message: 'Votre message a bien été transféréé avec succès ! Nous vous contacterons. A très bientôt !' 
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Le serveur est lancé sur http://localhost:${PORT}`);
});