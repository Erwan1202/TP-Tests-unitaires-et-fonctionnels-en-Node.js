/**
 * Configuration Jest pour les tests unitaires
 * Jest est un framework de test JavaScript développé par Facebook
 * 
 * Note: Jest 30.x nécessite Node.js 18.x ou supérieur
 */
module.exports = {
  // Définit l'environnement d'exécution des tests (node pour du JavaScript backend)
  testEnvironment: 'node',
  
  // Fichiers à inclure dans le calcul de la couverture de code
  collectCoverageFrom: [
    'src/**/*.js',           // Inclure tous les fichiers JS du dossier src
    '!src/**/*.test.js'      // Exclure les fichiers de test eux-mêmes
  ],
  
  // Dossier où seront générés les rapports de couverture
  coverageDirectory: 'coverage',
  
  // Formats des rapports de couverture
  // - text : affiche dans le terminal
  // - lcov : format pour les outils d'intégration continue
  // - html : génère un rapport HTML consultable dans un navigateur
  coverageReporters: ['text', 'lcov', 'html'],
  
  // Pattern pour trouver les fichiers de test
  testMatch: [
    '**/tests/**/*.test.js'  // Tous les fichiers .test.js dans le dossier tests
  ],
  
  // Mode verbeux : affiche plus de détails sur l'exécution des tests
  verbose: true,
  
  // Désactive le parallélisme pour éviter les problèmes de compatibilité
  maxWorkers: 1
};
