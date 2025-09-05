const btn1=document.getElementById("addToCart1");
const btn2=document.getElementById("addToCart2");
const btn3=document.getElementById("addToCart3");
const btn4=document.getElementById("addToCart4");
const btn5=document.getElementById("addToCart5");
const btn6=document.getElementById("addToCart6");
const btn7=document.getElementById("addToCart7");
const btn8=document.getElementById("addToCart8");
const btn9=document.getElementById("addToCart9");
const confirmBtn=document.getElementById("confirmBtn");
const uList=document.querySelector(".selectedItem");
const p1=document.getElementById("price1");
const p2=document.getElementById("price2");
const p3=document.getElementById("price3");
const p4=document.getElementById("price4");
const p5=document.getElementById("price5");
const p6=document.getElementById("price6");
const p7=document.getElementById("price7");
const p8=document.getElementById("price8");
const p9=document.getElementById("price9");
const totalPrice=document.getElementById("selectedPrice");
btn1.addEventListener("click",() => addItem(1));
btn2.addEventListener("click",() => addItem(2));
btn3.addEventListener("click", () => addItem(3));
btn4.addEventListener("click",() => addItem(4));
btn5.addEventListener("click",() => addItem(5));
btn6.addEventListener("click",() => addItem(6));
btn7.addEventListener("click",() => addItem(7));
btn8.addEventListener("click",() => addItem(8));
btn9.addEventListener("click",() => addItem(9));
let total = 0;
const modal = document.getElementById("orderModal");
const closeBtn = document.querySelector(".closeBtn");
const orderDetails = document.getElementById("orderDetails");
const modalTotal = document.getElementById("modalTotal");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");
const cancelOrderBtn = document.getElementById("cancelOrderBtn");



function addItem(number){
let li=document.createElement("li");
let price = 0;
let name = "";



if (number==1){
 name = "Waffle with Berries";
  price = parseFloat(p1.textContent.replace(/[^0-9.]/g, ""));
} 
else if (number==2){
name = "Vanilla Bean Creme Brulee";
 price = parseFloat(p2.textContent.replace(/[^0-9.]/g, ""));
}   
else if(number==3){
 name = "Macaron Mix of Five";
  price = parseFloat(p3.textContent.replace(/[^0-9.]/g, ""));
}
else if(number==4){
    name = "Classic Tiramisu";
     price = parseFloat(p4.textContent.replace(/[^0-9.]/g, "")); 
}
else if(number==5){
  name = "Pistachio Baklava";
   price = parseFloat(p5.textContent.replace(/[^0-9.]/g, "")); 
}
else if(number==6){
name = "Lemon Meringue pie";
 price = parseFloat(p6.textContent.replace(/[^0-9.]/g, "")); 
}
else if(number==7){
  name = "Red Velvet Cake"; 
  price = parseFloat(p7.textContent.replace(/[^0-9.]/g, ""));
}
else if(number==8){
  name = "Salted Caramel Brownie";
  price = parseFloat(p8.textContent.replace(/[^0-9.]/g, ""));
}
else if(number==9){
    name = "Vanilla Panna Cotta";
     price = parseFloat(p9.textContent.replace(/[^0-9.]/g, "")); 
}

li.innerHTML = `
        <span>${name}</span>
        <div>
            <span>${price.toFixed(2)}</span>
            <button class="delete">🗑</button>
        </div>
    `;
li.querySelector(".delete").addEventListener("click", () => {
    total -= price;    
     updateTotalPrice();   
    li.remove();
  });

uList.appendChild(li);
total += price;  
updateTotalPrice(); 
}

function updateTotalPrice() {
    totalPrice.textContent = total.toFixed(2) + " $";
}

confirmBtn.addEventListener("click", () => {
  if (uList.children.length === 0) {
    alert("You didn't select any items!");
    return;
  }
  let items = uList.querySelectorAll("li");
  orderDetails.innerHTML = "";

  items.forEach(item => {
    let name = item.querySelector("span").textContent;
    let price = item.querySelector("div span").textContent;
    orderDetails.innerHTML += `<p>- ${name} : $${price}</p>`;
  });

  modalTotal.textContent = total.toFixed(2) + " $";

  modal.style.display = "block";
});
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});
cancelOrderBtn.addEventListener("click", () => {
  modal.style.display = "none";
});
confirmOrderBtn.addEventListener("click", () => {
  alert(" Your order has been confirmed!");
  uList.innerHTML = "";
  total = 0;
  updateTotalPrice();
  modal.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
});