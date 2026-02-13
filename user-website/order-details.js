const showOrderDetails = async () => {
  try{
     document.querySelector(".itemsContainer").innerHTML = "<img style='width:110px;height:70px' class='d-block m-auto' src='https://i.pinimg.com/originals/8a/8b/9a/8a8b9aa10a3f10fa43de706626a59eaa.gif'>"
    let params = window.location.search;
    params = new URLSearchParams(params);
    let orderKey = params.get("order_key");
    let data = await firebase.database().ref("orders").child(orderKey).get();
    data = await data.val();
    let totalItems = (JSON.parse(data.items)).length
    let orderId = data.orderKey;
    let orderStatus = data.status;
    document.getElementById("addressPara").innerText = data.address
    document.getElementById("orderId").innerText = orderId;
    document.getElementById("orderIdDiv").innerText = orderId;
    document.querySelector(".itemsCount").innerText = totalItems;
    document.querySelector(".totalBill").innerText = data.totalPrice;
    document.getElementById("status").innerText = orderStatus
    document.querySelector(".itemsContainer").innerHTML = ""
   for(let i=0;i<totalItems;i++){
     document.querySelector(".itemsContainer").innerHTML += `
     <div class="order-item">
    <img src="${JSON.parse(data.items)[i].url}" alt="Grilled Salmon" class="order-item-image">
    <div class="order-item-details">
        <h5 class="order-item-name">${JSON.parse(data.items)[i].name}</h5>
        <p class="order-item-qty mb-0">
            <span class="text-muted">Quantity:</span> ${JSON.parse(data.items)[i].quantity} × $${JSON.parse(data.items)[i].price}
        </p>
    </div>
    <span class="order-item-price">$${(JSON.parse(data.items)[i].quantity)*(JSON.parse(data.items)[i].price)}</span>
</div>
    `
    // console.log(JSON.parse(data.items)[i].url)
   }
  }catch(err){
    console.log(err)
  }
}
showOrderDetails()


const checkAuth = () => {
if(localStorage.getItem("isLoggedIn") != "true"){
    window.location.replace("index.html")
  }
}
checkAuth();