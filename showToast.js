export const showToast=(id,operation)=>{
  const Toast = document.createElement("div");
  Toast.classList.add("toast");

// set the text contex of the toast based on the operation.
if(operation === "add")
{
    toast.textContent = `product with id ${id} has been added.`;
}
else {
    toast.textContent = `product with id ${id} has been deleted.`;

}
document.body.appendChild(toast);
//Automatically remove the toast after few second
setTimeout(()=>{
    toast.remove();
},2000);
};