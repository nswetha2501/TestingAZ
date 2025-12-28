
import {cart,addToCart} from '../data/cart.js'

import { products} from '../data/products.js';

import { formatCurrency } from './utils/money.js';
// Here we are actually using forEach to loop thoruugh the products array and create a html element

let productshtml='';
products.forEach((product)=>{
    productshtml+= `
        <div class="product-container">
            <div class="product-image-container">
                <img class="product-image" src=${product.image}>
            </div>

            <div class="product-name limit-text-to-2-lines">
                ${product.name}
            </div>

            <div class="product-rating-container">
                <img class="product-rating-stars" src="images/ratings/rating-${product.rating.stars*10}.png">
                <div class="product-rating-count link-primary">
                ${product.rating.count}
                </div>
            </div>

            <div class="product-price">
                ${formatCurrency(product.priceCents)} 
            </div>

            <div class="product-quantity-container">
                <select>
                <option selected="" value="1">1</option>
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

            <div class="product-spacer"></div>

            <div class="added-to-cart">
                <img src="images/icons/checkmark.png">
                Added
            </div>

            <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
                Add to Cart
            </button>
            </div>
        `

        //console.log(html);
})


//console.log(productshtml);

//Above is the process of how we combine all the html together. But next step is to put all of these in the web page FOr this we jsut created a varibale at the top roductsHTML and then added after every loop

//Finally to put it on the web page we can use the DOM

document.querySelector('.js-products-grid').innerHTML=productshtml;




function Updatecarquantity(){
     let cartqty=0;
        cart.forEach((cartItem)=>{
            cartqty+=cartItem.quantity
            })
            document.querySelector('.js-qty').innerHTML=cartqty;
}

//console.log(ele);

//NOw we have to write the dom for adding the products to cart when we clikco on the button Add to cart
//querySelectorAll is used because multiple elements share the same class, and forEach allows attaching event listeners to each element individually.
//querySelector     → ONE element → NO forEach
//querySelectorAll  → MANY elements → YES forEach
document.querySelectorAll('.js-add-to-cart').forEach((button)=>{
    button.addEventListener('click',()=>{
        const productid=button.dataset.productId;
        
        addToCart(productid);
        Updatecarquantity();
        

        //console.log(cart);
        
    });
});



