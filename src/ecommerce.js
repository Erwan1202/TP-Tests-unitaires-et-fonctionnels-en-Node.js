/**
 * Classe représentant un panier d'achat e-commerce
 * @class Basket
 */
class Basket {
  /**
   * Constructeur du panier
   * @param {Array} items - Liste des articles dans le panier (par défaut: tableau vide)
   * @param {number} totalPrice - Prix total du panier (par défaut: 0)
   */
  constructor(items = [], totalPrice = 0) {
    this.items = items;           // Liste des produits dans le panier
    this.totalPrice = totalPrice; // Prix total cumulé
  }

  /**
   * Retourne le nombre d'articles dans le panier
   * @returns {number} Le nombre d'articles
   */
  getItemCount() {
    return this.items.length;
  }

  /**
   * Vide complètement le panier
   * Remet le tableau d'items et le prix total à zéro
   */
  clear() {
    this.items = [];
    this.totalPrice = 0;
  }

  /**
   * Vérifie si le panier est vide
   * @returns {boolean} True si le panier est vide, false sinon
   */
  isEmpty() {
    return this.items.length === 0;
  }
}

/**
 * Ajoute un article au panier
 * @param {Basket} basket - Le panier dans lequel ajouter l'article
 * @param {Object} item - L'article à ajouter
 * @param {string} item.name - Le nom de l'article
 * @param {number} item.price - Le prix de l'article
 * @throws {Error} Si l'item est invalide (null, sans prix ou sans nom)
 */
function addToBasket(basket, item) {
  // Validation de l'item : doit exister et avoir un nom et un prix valides
  if (!item || typeof item.price !== 'number' || !item.name) {
    throw new Error('Item invalide');
  }
  
  // Ajout de l'item à la liste
  basket.items.push(item);
  
  // Mise à jour du prix total
  basket.totalPrice += item.price;
}

/**
 * Supprime un article du panier en se basant sur son nom
 * Si l'article n'existe pas, ne fait rien
 * @param {Basket} basket - Le panier duquel retirer l'article
 * @param {Object} item - L'article à retirer
 * @param {string} item.name - Le nom de l'article à rechercher
 */
function removeFromBasket(basket, item) {
  // Recherche de l'index du premier item correspondant au nom
  const index = basket.items.findIndex(i => i.name === item.name);
  
  // Si l'item existe dans le panier
  if (index >= 0) {
    // Suppression de l'item du tableau
    basket.items.splice(index, 1);
    
    // Mise à jour du prix total en soustrayant le prix de l'item
    basket.totalPrice -= item.price;
  }
}

// Export des fonctions et de la classe pour utilisation dans d'autres modules
module.exports = { Basket, addToBasket, removeFromBasket };
