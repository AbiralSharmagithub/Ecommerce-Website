import "./style.css"
import products from "./api/product.json";
import { showProductContainer } from "./homeProductCards";
console.log(products);
//Define the function named 'showProductContainer' that takes array of products as input
showProductContainer(products);

