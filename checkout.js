//we have two sections cart section adn order summary

// If we want to create cart section we already have the cart aray created where it has id and the quantity we can use this id to get the other infomration adn dispaly the qunaity that we stored in the cart

import {cart,removeproductfromcart} from '../data/cart.js'
import { products} from '../data/products.js'
import { formatCurrency } from './utils/money.js';

import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'

const today= dayjs();

const deliveryDate= today.add(7,'days');



hello();
dayjs();
let carthtml='';
cart.forEach((cartitem)=>{

    const productId= cartitem.productId

    let matchingProduct;
    
    products.forEach((product)=>{
        if(product.id===productId){
            matchingProduct=product;//her eproduct has all the attribtues related to that matching product
        }
    });
    
     carthtml +=
            `<div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
                    <div class="delivery-date">
                    Delivery date: Tuesday, June 21
                    </div>

                    <div class="cart-item-details-grid">
                    <img class="product-image"
                        src="${matchingProduct.image}">

                    <div class="cart-item-details">
                        <div class="product-name">
                        "${matchingProduct.name}"
                        </div>
                        <div class="product-price">
                        ${formatCurrency(matchingProduct.priceCents)}
                        </div>
                        <div class="product-quantity">
                        <span>
                            Quantity: <span class="quantity-label">${cartitem.quantity}</span>
                        </span>
                        <span class="update-quantity-link link-primary">
                            Update
                        </span>
                        <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
                            Delete
                        </span>
                        </div>
                    </div>

                    <div class="delivery-options">
                        <div class="delivery-options-title">
                        Choose a delivery option:
                        </div>
                        <div class="delivery-option">
                        <input type="radio" checked
                            class="delivery-option-input"
                            name="delivery-option-${matchingProduct.id}">
                        <div>
                            <div class="delivery-option-date">
                            Tuesday, June 21
                            </div>
                            <div class="delivery-option-price">
                            FREE Shipping
                            </div>
                        </div>
                        </div>
                        <div class="delivery-option">
                        <input type="radio"
                            class="delivery-option-input"
                            name="delivery-option-${matchingProduct.id}">
                        <div>
                            <div class="delivery-option-date">
                            Wednesday, June 15
                            </div>
                            <div class="delivery-option-price">
                            $4.99 - Shipping
                            </div>
                        </div>
                        </div>
                        <div class="delivery-option">
                        <input type="radio"
                            class="delivery-option-input"
                            name="delivery-option-${matchingProduct.id}">
                        <div>
                            <div class="delivery-option-date">
                            Monday, June 13
                            </div>
                            <div class="delivery-option-price">
                            $9.99 - Shipping
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>`

        ;

})
;

document.querySelector('.js-order-summary').innerHTML=carthtml;

document.querySelectorAll('.js-delete-link').forEach((button)=>{
    button.addEventListener('click',()=>{
        const productid=button.dataset.productId;
        //when we click delete we are going to remove the product from the card and then update the html

        removeproductfromcart(productid);

        const result=document.querySelector(`.js-cart-item-container-${productid}`);

        //console.log(result);

        result.remove();
        


    })
})