let submitBtn = document.querySelector(".auth-submit")
let authLink = document.querySelector(".auth-link") //access the goto login page btn
let form = document.querySelector("form")
const createAccount = async (event) => {
    event.preventDefault()
    let name = document.getElementById("name").value
    let number = document.getElementById("number").value
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value
    let dob = document.getElementById("DOB").value
    let image = document.getElementById("image").files[0]
    if(image.size/1024/1024>2){
   showtoast("Image must be less than 2Mb")
    return
    }
    else if(name && email && password && number && dob && image){
        try{
          createLoadingEffect();
            const auth = firebase.auth();
    let url = await getImageLink(image) ;
    if(url != null){
    let returnedData = await auth.createUserWithEmailAndPassword(email,password);
    let uid = returnedData.user.uid
    let user = {
        name,
        email,
        password,
        number,
        DOB:dob,
        url,
        uid
    }
    await firebase.database().ref("users").child(uid).set(user)
    removeLoadingEffect()
    showtoast("Account Created successfully!")
    window.location.href = "login.html"
    }
    else{
   showtoast("Server Error! Try again shortly")
    }
          }
        catch(err){
          removeLoadingEffect()
           showtoast(err.message)
        }
   }
}

const getImageLink = async (image) => {
try{
    const formdata = new FormData();
formdata.append("file", image);
formdata.append("upload_preset", "project-3");

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

let response = await fetch("https://api.cloudinary.com/v1_1/dzvyaksk9/image/upload", requestOptions);
response = await response.json();
let url = response.secure_url;
return url;
}
catch(err){
showtoast(err.message)
    return null
    
}
}

const createLoadingEffect = () => {
  let imgTag = document.createElement("img");
  imgTag.classList.add("loadingImgTag")
  imgTag.src = "https://media1.tenor.com/m/Pq1cZiuhlEEAAAAC/rajinikanth.gif";
  imgTag.style.margin = "auto"
  imgTag.style.display = "block"
  imgTag.style.width = "70px"
  imgTag.style.height = "70px"
  form.appendChild(imgTag)
  submitBtn.style.display = "none";
  authLink.style.display = "none"
}

const removeLoadingEffect = () => {
  const loader = document.querySelector(".loadingImgTag");
  if (loader) loader.remove();
  submitBtn.style.display = "block";
  authLink.style.display = "block"
}

const showtoast = (message) => {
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
}).showToast();
}
const loginWithGoogle = async() => {
  var provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(provider)
  .then(async(snap)=>{
console.log(snap)
let email = snap.user.email;
let check = false;
let usersData = await firebase.database().ref("users").get();
usersData = await usersData.val();
usersData = Object.values(usersData)
for(let user of usersData){
  if(user.email == email){
    console.log("true")
    check = true
    break;
  }
}
if(check){
    localStorage.setItem("email",snap.user.email);
    localStorage.setItem("userUid",snap.user.uid);
    localStorage.setItem("isLoggedIn",true);
    window.location.href = "home.html"
}
else{
 let user = {
        name:snap.user.displayName,
        email:snap.user.email,
        password:"",
        number:"",
        DOB:"",
        url:snap.user.photoURL,
        uid:snap.user.uid,
    }
    await firebase.database().ref("users").child(snap.user.uid).set(user)
     localStorage.setItem("email",snap.user.email);
    localStorage.setItem("userUid",snap.user.uid);
    localStorage.setItem("isLoggedIn",true);
    window.location.href = "home.html"

}


   })
}
const checkAuth = () => {
if(localStorage.getItem("isLoggedIn") == "true"){
    window.location.replace("home.html")
  }
}

checkAuth();