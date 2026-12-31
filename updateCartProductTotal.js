import { getCartProductFromLS } from "./getCartProducts"

export const updateCartProductTotal =()=>{
  let productSubTotal = document.querySelector(".productSubTotal");
  let productFinalTotal = document.querySelector(".productFinalTotal");  
 let localCartProducts = getCartProductFromLS();  
 let initialValue =0;
 let totalProductPrice = localCartProducts.reduce((accum,curElem,index,arr,tj)=>{
   let productPrice = parseInt(curElem.price) || 0;
   return accum +productPrice;
 },initialValue); 
 productSubTotal.textContent = `रु ${totalProductPrice}`;
 productFinalTotal.textContent =`रु ${totalProductPrice+50}`;
};