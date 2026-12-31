import products from "./api/product.json";
import { fetchQuantityFromCartLs } from "./fetchQuantityFromCartLs";
import { getCartProductFromLS } from "./getCartProducts";
import { incrementDecrement } from "./incrementDecrement";
import { removeProdFromCart } from "./removeProdFromCart";
import { updateCartProductTotal } from "./updateCartProductTotal";

let cartProducts = getCartProductFromLS();
let filterProducts = products.filter((curProd)=>{
 return cartProducts.some((curElem)=>curElem.id === curProd.id);
})

const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTemplate");

const showCartProduct=()=>{
    filterProducts.forEach((curProd)=>{
      const { category, id, image, name, stock, price} = curProd;
      let productClone = document.importNode(templateContainer.content, true);
      const  lSActualData = fetchQuantityFromCartLs(id,price);
      productClone.querySelector("#cardValue").setAttribute("id",`card${id}`);
      productClone.querySelector(".category").textContent = category;
      productClone.querySelector(".productName").textContent = name;
      productClone.querySelector(".productImage").src = image;
      productClone.querySelector(".productQuantity").textContent =lSActualData.quantity ;
      productClone.querySelector(".productPrice").textContent = lSActualData.price;
      //handle increment and decrement button
      productClone.querySelector(".stockElement").addEventListener(
        'click',(event)=>{
         incrementDecrement(event,id,stock,price);
        }
      )

      productClone.querySelector(".remove-to-cart-button").addEventListener('click',
        ()=>
          removeProdFromCart(id)
        
  );
      cartElement.appendChild(productClone);
    })
};

showCartProduct();
//calculating the card total in your cartProducts page.
updateCartProductTotal();