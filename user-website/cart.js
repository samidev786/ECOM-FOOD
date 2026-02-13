let cartContainer = document.querySelector(".item-container");
let totalPrice;
let orderHeading = document.getElementById("orderHeading");
let orderBtnTotalDiv = document.querySelector(".order-btn-and-total");
let showCartItems = () => {
let cartArray = JSON.parse(localStorage.getItem("cartArray")) || [];
cartContainer.innerHTML = "";
let uid = localStorage.getItem("userUid");
let email = localStorage.getItem("email");
if(cartArray.length>0){
     totalPrice = 0;
for(let i=0;i<cartArray.length;i++){
 if(uid == cartArray[i].userId && email == cartArray[i].email){
       cartContainer.innerHTML += `
 <div class="order-item">
 <img src="${cartArray[i].url}"  class="order-item-image">
 <div class="order-item-details">
        <h5 class="order-item-name">${cartArray[i].name}</h5>
        <p class="order-item-qty mb-0">
            <span class="text-muted">${cartArray[i].cat}</span>
        </p>
        <p class="order-item-qty mb-0">
            <span class="text-muted">Quantity:</span>&nbsp;<button style='border:none;padding:0.2rem 0.5rem;border-radius:0.4rem;' onclick='increment("${cartArray[i].prodKey}")'>+</button> ${cartArray[i].quantity} <button onclick='decrement("${cartArray[i].prodKey}")' style='border:none;padding:0.2rem 0.5rem;border-radius:0.4rem'>-</button> 
        </p>
    </div>
    <span class="order-item-price">$${cartArray[i].price * cartArray[i].quantity}</span>
</div>
`
totalPrice += cartArray[i].quantity*cartArray[i].price;
 }

}
orderHeading.innerText = "Cart Items"
orderBtnTotalDiv.style.display = "block";
document.getElementById("total").innerText = totalPrice
}else{
orderBtnTotalDiv.style.display = "none";
orderHeading.innerText = "No Items add to cart"
}
}
showCartItems()

const increment = (key) => {
    let cartArray = JSON.parse(localStorage.getItem("cartArray")) || [];
    if(cartArray.length>0){
        for(let i=0;i<cartArray.length;i++){
            if(key == cartArray[i].prodKey){
                cartArray[i]["quantity"] += 1
                localStorage.setItem("cartArray",JSON.stringify(cartArray))
                showCartItems();
            }
        }
    }
}

const decrement = (key) => {
 let cartArray = JSON.parse(localStorage.getItem("cartArray")) || [];
    if(cartArray.length>0){
        for(let i=0;i<cartArray.length;i++){
            if(key == cartArray[i].prodKey){
               if(cartArray[i]["quantity"]>1){
                 cartArray[i]["quantity"] -= 1
               }
               else{
                cartArray.splice(i,1)
               }
                localStorage.setItem("cartArray",JSON.stringify(cartArray))
                showCartItems();
            }
        }
    }
}

const sendOrder = async (e) => {
    e.preventDefault()
   try{
     let orderKey = await firebase.database().ref("orders").push().getKey();
    let items = localStorage.getItem("cartArray")
    let email = localStorage.getItem("email")
    let userId = localStorage.getItem("userUid")
    let address = document.getElementById("address").value
    let order = {
        items:JSON.stringify(items),
        orderKey,
        email,
        userId,
        address,
        status:"pending",
        totalPrice,
    }
    sendOrderEmail(order)
    await firebase.database().ref("orders").child(orderKey).set(order)
    document.getElementById("closeBtn").click()
    orderHeading.innerText = "No Items add to cart"
    cartContainer.innerHTML = ""
    localStorage.removeItem("cartArray")
    orderBtnTotalDiv.style.display = "none"
document.getElementById("total").innerText = "0"
    showtoast("Order placed!")
   }catch(err){
    console.log(err)
   }
}

const  showtoast = (message) => {
   Toastify({
  text: message,
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}). showToast();
}
const checkAuth = () => {
if(localStorage.getItem("isLoggedIn") != "true"){
    window.location.replace("index.html")
  }
}
checkAuth();