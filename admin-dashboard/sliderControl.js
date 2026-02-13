let input = document.createElement("input");
input.setAttribute("type","file");
input.setAttribute("accept","image/*");
let pictureContainer = document.querySelector(".stats-container")

const clickInput = () => {
    input.click();
}
const uploadImage = async() => {
// pictureContainer.innerHTML = ""
// document.getElementById("h1").innerHTML = "<h2 class='text-center text-white'>Adding...</h2>"
    let image = input.files[0];
try{
    showToast("Adding image...")
    const formdata = new FormData();
formdata.append("file",image);
formdata.append("upload_preset", "project-3");

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

let response  = await fetch("https://api.cloudinary.com/v1_1/dzvyaksk9/image/upload", requestOptions);
response = await response.json();
let url = response.secure_url
await saveLinkToFirebase(url)
loadPicturesOnUi();
showToast("Image added!")
}
catch(err){
    console.log(err)
}
}
const saveLinkToFirebase = async(url) => {
let key = await firebase.database().ref("slider_images").push().getKey()
let linkData = {url,key};
await firebase.database().ref("slider_images").child(key).set(linkData)
}
input.addEventListener("change",uploadImage)

const loadPicturesOnUi = async () => {
pictureContainer.innerHTML = ""
document.getElementById("h1").innerHTML = "<h2 class='text-center text-white'>Loading...</h2>"
let pictures = await firebase.database().ref("slider_images").get()
pictures = await pictures.val()
if(pictures){
pictures = Object.values(pictures);
pictureContainer.innerHTML = ""
for(let i=0;i<pictures.length;i++){
pictureContainer.innerHTML += `
                <div class="stat-card">
                    <img src="${pictures[i].url}" alt="">
                    <button onclick='delImage("${pictures[i].key}")' class='bg-danger w-100 p-1 mt-3 text-white fw-600' style='border-radius:0.4rem;border:none;'>Delete</button>
                </div>
`
}
document.getElementById("h1").innerHTML = ""
}else{
document.getElementById("h1").innerHTML = "<h2 class='text-center text-white'>No pictures yet!</h2>"
}
}
loadPicturesOnUi()

const delImage = async (key) => {
await firebase.database().ref("slider_images").child(key).remove()
loadPicturesOnUi();
showToast("Image deleted!")
}

const showToast = (message) => {
    Toastify({
  text: message,
  duration: 3000,
  destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
}