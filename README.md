# TP - Tests automatisés & Intégration Continue

## 📋 Description
Ce projet est un TP sur les tests automatisés et l'intégration continue (CI/CD) avec GitHub Actions. Il implémente un système de panier e-commerce simple avec des tests unitaires complets.

## 🚀 Technologies utilisées
- **Node.js** - Environnement d'exécution JavaScript
- **Jest** - Framework de tests
- **GitHub Actions** - Intégration continue

## 📦 Installation

```bash
# Cloner le repository
git clone https://github.com/Santoudllo/Tp_github.git
cd Tp_github

# Installer les dépendances
npm install
```

## 🧪 Exécution des tests

```bash
# Lancer tous les tests
npm test

# Lancer les tests en mode watch (surveillance)
npm run test:watch

# Lancer les tests avec couverture de code
npm run test:coverage
```

## 📁 Structure du projet

```
Tp_github/
├── src/
│   └── ecommerce.js        # Logique métier du panier
├── tests/
│   └── commerce.test.js    # Tests unitaires
├── .github/
│   └── workflows/
│       └── ci.yml          # Configuration CI/CD
├── package.json
└── README.md
```

## ✅ Fonctionnalités testées

- ✅ Ajout d'un produit au panier
- ✅ Suppression d'un produit du panier
- ✅ Calcul du prix total
- ✅ Gestion de plusieurs produits
- ✅ Gestion des produits avec prix décimaux
- ✅ Gestion des cas limites (panier vide, produit inexistant)

## 🔄 Intégration Continue

Le projet utilise GitHub Actions pour exécuter automatiquement les tests à chaque push ou pull request. Les tests sont exécutés sur plusieurs versions de Node.js (16.x, 18.x, 20.x).


