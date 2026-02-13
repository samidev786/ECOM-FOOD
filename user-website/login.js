let submitBtn = document.querySelector(".auth-submit")
let form = document.querySelector("form")
let authLink = document.querySelector(".auth-link") //access the goto login page btn

const signIn = async (event) => {
    event.preventDefault()
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value
 if(email && password){
   try{
    createLoadingEffect()
     const auth = firebase.auth();
    let returnedData = await auth.signInWithEmailAndPassword(email,password);
    let uid = returnedData.user.uid;
    localStorage.setItem("email",email);
    localStorage.setItem("userUid",uid);
    localStorage.setItem("isLoggedIn",true);
    removeLoadingEffect()
   showtoast("User logged in successfully!")
setTimeout(()=>{
    window.location.href = "home.html"
},2000)
}
   catch(err){
  showtoast(err.message)
removeLoadingEffect()
   }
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
 if( document.querySelector(".loadingImgTag")){
   document.querySelector(".loadingImgTag").remove()
 }
  submitBtn.style.display = "block";
  authLink.style.display = "block"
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