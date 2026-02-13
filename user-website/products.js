const showProducts = async () => {
try{
    let container = document.querySelector(".card-container");
container.innerHTML = "<img style='width:200px;height:100px' class='d-block m-auto' src='https://i.pinimg.com/originals/8a/8b/9a/8a8b9aa10a3f10fa43de706626a59eaa.gif'>"
let data = await firebase.database().ref("products").get();
data = await data.val();
if(data){
data = Object.values(data);
container.innerHTML = ""
for(let i=0;i<data.length;i++){
    container.innerHTML += `
                  <div class="col-xl-3 col-lg-4 col-md-6 h-auto">
                    <div class="food-card h-auto ">
                        <div class="food-card-image">
                            <img src="${data[i].url}" alt="Grilled Salmon">
                        </div>
                        <div class="food-card-content">
                            <span class="food-card-category">${data[i].cat}</span>
                            <h3 class="food-card-title">${data[i].name}</h3>
                                <span class="food-card-price">$${data[i].price}</span>
                                <a class="btn btn-primary-custom btn-sm w-100 d-block" onclick='addToCart("${data[i].name}","${data[i].cat}","${data[i].url}","${data[i].price}","${data[i].key}","${data[i].catKey}")'>Add to Cart</a>
                        </div>
                    </div>
                </div>   `
}
}
else{
    container.innerHTML = "<h1 class='text-center'>No products yet!</h1>"
}
}catch(err){
    console.log(err)
}
}
showProducts()

let Catcontainer = document.querySelector(".products-filter");

const showCategories = async () => {
try{
    let data = await firebase.database().ref("categories").get();
data = await data.val();
if(data){
data = Object.values(data);
                
Catcontainer.innerHTML = `<button class="filter-btn activeClass" onclick="reloadData('All',this)">All Items</button>`
for(let i=0;i<data.length;i++){
    Catcontainer.innerHTML += `<button class="filter-btn" onclick="reloadData(this)">${data[i].catName}</button>`
}
}
else{
    Catcontainer.innerHTML = ""
}
}catch(err){
    console.log(err)
}
}
showCategories()


const reloadData =async (element,element2) => {
    let category;
    // element.style.backgroundColor = "gold";
   if(element==="All"){
     if (Catcontainer.querySelector(".activeClass")) Catcontainer.querySelector(".activeClass").classList.remove("activeClass")
    element2.classList.add("activeClass")
       await showProducts()
       return
   }
   else{
      if (Catcontainer.querySelector(".activeClass")) Catcontainer.querySelector(".activeClass").classList.remove("activeClass")
    element.classList.add("activeClass")
    category = element.innerText;
    pageRefresh(category)
   }
}
const pageRefresh =async (cat) => {
   try{
     let container = document.querySelector(".card-container");
container.innerHTML = "<img style='width:200px;height:100px' class='d-block m-auto' src='https://i.pinimg.com/originals/8a/8b/9a/8a8b9aa10a3f10fa43de706626a59eaa.gif'>"
let data = await firebase.database().ref("products").get();
data = await data.val();
if(data){
data = Object.values(data);
let container = document.querySelector(".card-container");
container.innerHTML = ""
for(let i=0;i<data.length;i++){
   if(cat == data[i].cat){
     container.innerHTML += `
                  <div class="col-xl-3 col-lg-4 col-md-6 h-auto">
                    <div class="food-card h-auto ">
                        <div class="food-card-image">
                            <img src="${data[i].url}" alt="${data[i].name}">
                        </div>
                        <div class="food-card-content">
                            <span class="food-card-category">${data[i].cat}</span>
                            <h3 class="food-card-title">${data[i].name}</h3>
                                <span class="food-card-price">$${data[i].price}</span>
                                <a  class="btn btn-primary-custom btn-sm w-100 d-block" onclick='addToCart("${data[i].name}","${data[i].cat}","${data[i].url}","${data[i].price}","${data[i].key}","${data[i].catKey}")' >Add to Cart</a>
                        </div>
                    </div>
                </div>
    `
   }
   if(i==data.length-1 && cat != data[i].cat && container.innerHTML == ""){
container.innerHTML = "<h2 class='text-center mt-3'>No products in this category</h2>"
   }
}
}
   }catch(err){
    console.log(err)
   }
}

const addToCart = (name,cat,url,price,prodKey,catKey) => {
    let cartArray = JSON.parse(localStorage.getItem("cartArray")) || [];
    let check = true;
    for(let i=0;i<cartArray.length;i++){
        if(cartArray[i].prodKey == prodKey){
            check = false;
        showtoast("Item already added to cart!")
            return;
        }
    }
if(check){
let email = localStorage.getItem("email");
let userId = localStorage.getItem("userUid");
let cartObject = {
    name,cat,url,price,prodKey,catKey,email,userId,quantity:1
}
console.log(cartArray)
cartArray.push(cartObject)
localStorage.setItem("cartArray",JSON.stringify(cartArray));
 showtoast("Item added to cart!")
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