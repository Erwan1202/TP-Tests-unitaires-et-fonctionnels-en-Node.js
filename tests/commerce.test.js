// Import des fonctions et classe à tester depuis le module ecommerce
const { Basket, addToBasket, removeFromBasket } = require('../src/ecommerce');

/**
 * Suite de tests pour le panier e-commerce
 * Teste les fonctionnalités d'ajout, suppression et calcul du prix
 */
describe('Basket - Tests du panier e-commerce', () => {
  
  /**
   * Test 1: Vérifier que l'ajout d'un produit met à jour le prix total
   */
  test('ajout d\'un produit met à jour le prix total', () => {
    // Arrange: Créer un panier vide et un article
    const basket = new Basket();
    const item = { name: 'Carte mère', price: 100 };
    
    // Act: Ajouter l'article au panier
    addToBasket(basket, item);
    
    // Assert: Vérifier que le prix total est correct
    expect(basket.totalPrice).toBe(100);
  });

  /**
   * Test 2: Vérifier que la suppression d'un produit remet le total à zéro
   */
  test('suppression d\'un produit remet le total à zéro', () => {
    // Arrange: Créer un panier avec un article
    const basket = new Basket();
    const item = { name: 'Carte mère', price: 100 };
    addToBasket(basket, item);
    
    // Act: Supprimer l'article du panier
    removeFromBasket(basket, item);
    
    // Assert: Vérifier que le total est à zéro
    expect(basket.totalPrice).toBe(0);
  });

  /**
   * Test 3: Vérifier le calcul du prix avec plusieurs produits
   */
  test('ajout de plusieurs produits calcule le prix total correctement', () => {
    // Arrange: Créer un panier et plusieurs articles
    const basket = new Basket();
    const item1 = { name: 'Carte mère', price: 100 };
    const item2 = { name: 'Processeur', price: 250 };
    const item3 = { name: 'RAM', price: 80 };
    
    // Act: Ajouter tous les articles
    addToBasket(basket, item1);
    addToBasket(basket, item2);
    addToBasket(basket, item3);
    
    // Assert: Vérifier le total et le nombre d'articles
    expect(basket.totalPrice).toBe(430); // 100 + 250 + 80
    expect(basket.items.length).toBe(3);
  });

  /**
   * Test 4: Vérifier la suppression d'un produit spécifique parmi plusieurs
   */
  test('suppression d\'un produit spécifique parmi plusieurs', () => {
    // Arrange: Créer un panier avec 3 articles
    const basket = new Basket();
    const item1 = { name: 'Carte mère', price: 100 };
    const item2 = { name: 'Processeur', price: 250 };
    const item3 = { name: 'RAM', price: 80 };
    
    addToBasket(basket, item1);
    addToBasket(basket, item2);
    addToBasket(basket, item3);
    
    // Act: Supprimer le produit du milieu (Processeur)
    removeFromBasket(basket, item2);
    
    // Assert: Vérifier que seul le processeur a été retiré
    expect(basket.totalPrice).toBe(180); // 100 + 80
    expect(basket.items.length).toBe(2);
    expect(basket.items).toContainEqual(item1);
    expect(basket.items).toContainEqual(item3);
  });

  /**
   * Test 5: Vérifier l'état initial d'un panier vide
   */
  test('le panier est vide à la création', () => {
    // Arrange & Act: Créer un nouveau panier
    const basket = new Basket();
    
    // Assert: Vérifier que le panier est vide et à zéro
    expect(basket.items).toEqual([]);
    expect(basket.totalPrice).toBe(0);
  });

  /**
   * Test 6: Vérifier qu'on peut supprimer un produit inexistant sans erreur
   */
  test('suppression d\'un produit inexistant ne change pas le panier', () => {
    // Arrange: Créer un panier avec un seul article
    const basket = new Basket();
    const item1 = { name: 'Carte mère', price: 100 };
    const item2 = { name: 'Processeur', price: 250 };
    
    addToBasket(basket, item1);
    
    // Act: Tenter de supprimer un article qui n'est pas dans le panier
    removeFromBasket(basket, item2);
    
    // Assert: Vérifier que le panier n'a pas changé
    expect(basket.totalPrice).toBe(100);
    expect(basket.items.length).toBe(1);
  });

  /**
   * Test 7: Vérifier la gestion des prix décimaux (nombres à virgule)
   */
  test('ajout de produits avec prix décimaux', () => {
    // Arrange: Créer un panier et des articles avec prix décimaux
    const basket = new Basket();
    const item1 = { name: 'Câble HDMI', price: 15.99 };
    const item2 = { name: 'Clavier', price: 49.50 };
    
    // Act: Ajouter les articles
    addToBasket(basket, item1);
    addToBasket(basket, item2);
    
    // Assert: Vérifier le total avec tolérance pour les décimales
    expect(basket.totalPrice).toBeCloseTo(65.49, 2); // 15.99 + 49.50
  });

  /**
   * Test 8: Vérifier que le panier peut contenir plusieurs fois le même produit
   */
  test('panier peut contenir des produits avec le même nom', () => {
    // Arrange: Créer un panier et deux articles identiques
    const basket = new Basket();
    const item1 = { name: 'RAM', price: 80 };
    const item2 = { name: 'RAM', price: 80 };
    
    // Act: Ajouter les deux articles
    addToBasket(basket, item1);
    addToBasket(basket, item2);
    
    // Assert: Vérifier que les deux articles sont bien comptés
    expect(basket.items.length).toBe(2);
    expect(basket.totalPrice).toBe(160); // 80 + 80
  });

  /**
   * Test 9: Vérifier la méthode getItemCount()
   */
  test('getItemCount retourne le nombre correct d\'articles', () => {
    // Arrange: Créer un panier vide
    const basket = new Basket();
    
    // Assert: Le panier vide contient 0 articles
    expect(basket.getItemCount()).toBe(0);
    
    // Act & Assert: Ajouter des articles et vérifier le compteur
    addToBasket(basket, { name: 'Souris', price: 25 });
    expect(basket.getItemCount()).toBe(1);
    
    addToBasket(basket, { name: 'Clavier', price: 50 });
    expect(basket.getItemCount()).toBe(2);
  });

  /**
   * Test 10: Vérifier la méthode clear() qui vide le panier
   */
  test('clear vide complètement le panier', () => {
    // Arrange: Créer un panier avec plusieurs articles
    const basket = new Basket();
    addToBasket(basket, { name: 'Écran', price: 300 });
    addToBasket(basket, { name: 'Souris', price: 25 });
    
    // Act: Vider le panier
    basket.clear();
    
    // Assert: Vérifier que tout a été supprimé
    expect(basket.items.length).toBe(0);
    expect(basket.totalPrice).toBe(0);
    expect(basket.isEmpty()).toBe(true);
  });

  /**
   * Test 11: Vérifier la méthode isEmpty()
   */
  test('isEmpty retourne true pour un panier vide', () => {
    // Arrange: Créer un panier vide
    const basket = new Basket();
    
    // Assert: Le panier est vide
    expect(basket.isEmpty()).toBe(true);
    
    // Act: Ajouter un produit
    addToBasket(basket, { name: 'Produit', price: 10 });
    
    // Assert: Le panier n'est plus vide
    expect(basket.isEmpty()).toBe(false);
  });

  /**
   * Test 12: Vérifier la validation des articles (gestion des erreurs)
   */
  test('ajout d\'un item invalide lance une erreur', () => {
    // Arrange: Créer un panier
    const basket = new Basket();
    
    // Assert: Vérifier qu'un item null lance une erreur
    expect(() => {
      addToBasket(basket, null);
    }).toThrow('Item invalide');
    
    // Assert: Vérifier qu'un item sans prix lance une erreur
    expect(() => {
      addToBasket(basket, { name: 'Produit' });
    }).toThrow('Item invalide');
    
    // Assert: Vérifier qu'un item sans nom lance une erreur
    expect(() => {
      addToBasket(basket, { price: 100 });
    }).toThrow('Item invalide');
  });

  /**
   * Test 13: Vérifier que les prix négatifs fonctionnent (pour les remises)
   */
  test('prix négatifs sont acceptés (remises)', () => {
    // Arrange: Créer un panier
    const basket = new Basket();
    
    // Act: Ajouter un produit normal et une réduction
    addToBasket(basket, { name: 'Produit', price: 100 });
    addToBasket(basket, { name: 'Réduction', price: -10 });
    
    // Assert: Vérifier que le total est correct après réduction
    expect(basket.totalPrice).toBe(90); // 100 - 10
  });
});
