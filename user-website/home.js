const showFeaturedProducts = async () => {
try{
    let container = document.querySelector(".card-container");
container.innerHTML = "<img style='width:200px;height:100px' class='d-block m-auto' src='https://i.pinimg.com/originals/8a/8b/9a/8a8b9aa10a3f10fa43de706626a59eaa.gif'>"
let data = await firebase.database().ref("products").get();
data = await data.val();
if(data){
data = Object.values(data);
// container.innerHTML = ""
let length = data.length;
if(length>3){
  length = 3
}
else{
    length = data.length;
}
container.innerHTML = ""
  for(let i=0;i<length;i++){
    container.innerHTML += `
       <div class="col-lg-4 col-md-6">
                    <div class="food-card">
                        <div class="food-card-image">
                            <img src="${data[i].url}" alt="Grilled Salmon">
                        </div>
                        <div class="food-card-content">
                            <span class="food-card-category">${data[i].cat}</span>
                            <h3 class="food-card-title">${data[i].name}</h3>
                            <div class="food-card-footer">
                                <span class="food-card-price">$${data[i].price}</span>
                                <a  class="btn btn-primary-custom btn-sm" onclick='addToCart("${data[i].name}","${data[i].cat}","${data[i].url}","${data[i].price}","${data[i].key}","${data[i].catKey}")'>Add to Cart</a>
                            </div>
                        </div>
                    </div>
                </div>
    `
}
}else{
    document.getElementById("featured").style.display = "none";
}
}catch(err){
    console.log(err)
}
}
showFeaturedProducts();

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

let slider = document.getElementById("slider")
const getImageArray = async () => {
   let links = await firebase.database().ref("slider_images").get()
   links = await links.val()
   links = Object.values(links)
   let linksArray = []
   for(let i=0;i<links.length;i++){
    linksArray.push(links[i].url)
   }
   return linksArray
}
let imageIndex = 0;
const sliderFunction = async () => { 
   let imageArray = await getImageArray();
    slider.style.backgroundImage = `url(${imageArray[imageIndex]})`
    if(imageIndex >= imageArray.length-1){
        imageIndex = 0
    }
    else{
        imageIndex++;
    }
}
setInterval(sliderFunction,4000)

const checkAuth = () => {
  if(localStorage.getItem("isLoggedIn") != "true"){
    window.location.replace("index.html")
  }
}
checkAuth();