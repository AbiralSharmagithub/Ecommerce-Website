import { getCartProductFromLS } from "./getCartProducts";
import { showToast } from "./showToast";
import { updateCartValue } from "./updateCartValue";
getCartProductFromLS();
export const addToCart =(event,id,stock) =>{
    let arrLocalStorageProduct = getCartProductFromLS();
    const currentProdElement = document.querySelector(`#card${id}`);
    let quantity = currentProdElement.querySelector(".productQuantity").innerText;
    let price = currentProdElement.querySelector(".productPrice").innerText;
    //console.log(currentProdElement);
    //console.log(quantity,price);    
    price = price.replace("रु","");

    let existingProduct = arrLocalStorageProduct.find((curProd) => curProd.id === id
    );
    if(existingProduct && quantity > 1)
    {

       quantity = Number (existingProduct.quantity) + Number(quantity); 
       price = Number(price*quantity); 
       let updatedCart = {id,quantity,price};
       updatedCart = arrLocalStorageProduct.map((curProd)=>{
        return curProd.id === id ? updatedCart:curProd;
       }
    );
    console.log(updatedCart);
    localStorage.setItem("cartProductLs",JSON.stringify(updatedCart));
    }

      if(existingProduct)
      { 
        showToast("add",id);
       // alert("You've already add this one");
        return false;
      }
    price= Number(price * quantity);
    quantity= Number(quantity);
    arrLocalStorageProduct.push({id,quantity,price});
    localStorage.setItem("cartProductLs",JSON.stringify(arrLocalStorageProduct));
    //update the cart button value
    updateCartValue(arrLocalStorageProduct);
}