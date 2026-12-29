import { getCartProductFromLS } from "./getCartProducts";
import { updateCartValue } from "./updateCartValue";

export const addToCart =(event,id,stock) =>{
    let arrLocalStorageProduct = getCartProductFromLS();
    const currentProdElement = document.querySelector(`#card${id}`);
    let quantity = currentProdElement.querySelector(".productQuantity").innerText;
    let price = currentProdElement.querySelector(".productPrice").innerText;
    //console.log(currentProdElement);
    //console.log(quantity,price);    
    price = price.replace("रु","");
    price= Number(price * quantity);
    quantity= Number(quantity);
    arrLocalStorageProduct.push({id,quantity,price});
    localStorage.setItem("cartProductLs",JSON.stringify(arrLocalStorageProduct));
    
    //update the cart button value
    updateCartValue(arrLocalStorageProduct);
}