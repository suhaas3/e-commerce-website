import { cart, addTOCart, updateCartQuantity } from "../data/cart.js";
import { products, loadProducts } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import { totalCartItems } from "./checkout/paymentSummary.js";

loadProducts(renderProductsGrid);

function renderProductsGrid() {

  let htmlProducts = '';

  products.map(product => {
    htmlProducts += `
          <div class="product-container">
        <div class="product-image-container">
          <img class="product-image" src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars" src="${product.getStarsUrl()}">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          ${product.getPrice()}
        </div>

        <div class="product-quantity-container">
          <select>
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        ${product.extraInfoHtml()}

        <div class="product-spacer"></div>

        <div class="added-to-cart">
          <img src="images/icons/checkmark.png">
          Added
        </div>
        <p class="added-html"></p>
        <button class="add-to-cart-button button-primary js-added-to-cart" data-product-id=${product.id}>
          Add to Cart
        </button>
      </div>
  `;
  })

  document.querySelector('.js-products-grid').innerHTML = htmlProducts;


  document.querySelectorAll('.js-added-to-cart').forEach(button => {
    button.addEventListener('click', () => {
      const productContainer = button.closest('.product-container');
      const addedHtml = productContainer.querySelector('.added-html');
      setTimeout(() => {
        addedHtml.innerHTML = 'Added';

        setTimeout(() => {
          addedHtml.innerHTML = '';
        }, 2000)
        clearTimeout();
      })
    });
  });


  document.querySelectorAll('.js-added-to-cart').forEach(button => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;

      addTOCart(productId);

      updateCartQuantity();

    })
  })

  document.querySelector('.js-cart-quantity').innerHTML = `${totalCartItems()}`

}