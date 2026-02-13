let orderContainer = document.querySelector(".orderContainer")
const showOrders = async () => {   
try{
orderContainer.innerHTML = "<img style='width:200px;height:100px' class='d-block m-auto' src='https://i.pinimg.com/originals/8a/8b/9a/8a8b9aa10a3f10fa43de706626a59eaa.gif'>"
let orderData = await firebase.database().ref("orders").get();
orderData = await orderData.val();
console.log(orderData)
if(orderData){
    orderContainer.innerHTML = ""
    orderData = Object.values(orderData);
    let uid = localStorage.getItem("userUid");
    let email = localStorage.getItem("email");
    for(let i=0;i<orderData.length;i++){
       if(uid == orderData[i].userId && email == orderData[i].email){
         orderContainer.innerHTML += `
        <div class="col-lg-6">
                    <div class="order-card">
                        <div class="order-card-header">
                            <div>
                                <h5 class="order-id">Order #${orderData[i].orderKey}</h5>
                            </div>
                            <span class="order-status delivered">
                                <i class="bi bi-check-circle me-1"></i>${orderData[i]["status"]}
                            </span>
                        </div>
                        <div class="order-card-body">
                            <p class="mb-2 text-muted">Items: ${(JSON.parse(orderData[i].items)).length}</p>
                            <span class="order-total">Price: $${orderData[i].totalPrice}</span>
                        </div>
                        <div class="order-card-footer">
                            <a href="order-details.html?order_key=${orderData[i]["orderKey"]}" class="btn btn-primary-custom btn-sm">View Details</a>
                        </div>
                    </div>
                </div>
        `
        
       }
    }
}
 if(orderContainer.innerHTML == ""){
     orderContainer.innerHTML = "<h1 style='text-align:center'>No Orders!</h1>"
}
}catch(err){
    console.log(err)
}
}
showOrders()

const checkAuth = () => {
if(localStorage.getItem("isLoggedIn") != "true"){
    window.location.replace("index.html")
  }
}
checkAuth();