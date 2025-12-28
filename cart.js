export let cart=JSON.parse(localStorage.getItem('cart'));

if (!cart || cart.length===0){
cart=[{
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity:2
},{
    productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity:1
}];

localStorage.setItem('cart',JSON.stringify(cart)); 
}


function saveToStorage(){
    localStorage.setItem('cart',JSON.stringify(cart)); // but in order to store the data in local storage it only accepts strings so we are converting the cart which is 
}

export function addToCart(productId){
    let matchingItem;
        cart.forEach((cartItem)=>{
            if(productId===cartItem.id){
               matchingItem=cartItem;
            }});

            if(matchingItem){
                matchingItem.quantity+=1;
            }
           else{
            cart.push({
            id:productId,
            quantity:1
           }
        );
    }
    saveToStorage();
       
}

export function removeproductfromcart(productid){
    //To remove product from cart, create a new array loop thorugh the cart and add each product to the new array except this productid

    const newCart=[]

    cart.forEach((cartitem)=>{
        if(cartitem.productId!==productid){
            newCart.push(cartitem);
        }
    });

    //we can take the cart and replace it

    cart=newCart;

    saveToStorage();


}