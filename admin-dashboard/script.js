// Auth Functions
// register login logout
const register = async (e) => {
  e.preventDefault();
  let email = document.getElementById("email").value;
  let name = document.getElementById("name").value;
  let password = document.getElementById("password").value;
  let img = document.getElementById("file").files[0];
  let number = document.getElementById("number").value;
  if (email && name && password && number && img) {
    try {
      const auth = firebase.auth();
      let userData = await auth.createUserWithEmailAndPassword(email, password);
      const database = firebase.database();
      let url = await uploadImg(img);
      if (url != null) {
        const admin = {
          name: name,
          email: email,
          password: password,
          number: number,
          url: url,
        };
        await database.ref("admin").set(admin);
        showtoast("User signup");
        window.location.href = "login.html"
      }
    } catch (err) {
      showtoast(err);
    }
  }
};
const uploadImg = async (img) => {
  try {
    const formdata = new FormData();
    formdata.append("file", img);
    formdata.append("upload_preset", "new-project");

    const requestOptions = {
      method: "POST",
      body: formdata,
      redirect: "follow",
    };

    let response = await fetch(
      "https://api.cloudinary.com/v1_1/dzvyaksk9/image/upload",
      requestOptions,
    );
    response = await response.json();
    return response.secure_url;
  } catch (err) {
    showtoast(err);
    return null;
  }
};

const login = async (e) => {
  e.preventDefault();
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  if (email && password) {
    try {
      const auth = firebase.auth();
      await auth.signInWithEmailAndPassword(email, password);
      showtoast("User logged in");
       window.location.href = "dashboard.html";
    } catch (err) {
      showtoast(err);
    }
  }
};
const logout = () => {
  firebase.auth().signOut();
};

const getSidebar = () => {
  let sidebar = `
  <div class="sidebar">
  <div class="logo">⚡ AdminPro</div>
  `;
  const links = [
    { name: "Dashboard", href: "dashboard.html" },
    { name: "Categories", href: "categories.html" },
    { name: "Products", href: "products.html" },
    { name: "Orders", href: "orders.html" },
    { name: "Users", href: "users.html" },
    { name: "Chats", href: "chats.html" },
    { name: "Carousel", href: "sliderControl.html" },
  ];
  for (let link of links) {
    sidebar += `
    <a href="${link["href"]}" class="nav-item ${location.href.toString().includes(link["href"]) ? "active" : ""}">${link["name"]}</a>
    `;
  }
  sidebar += `
     <button onclick="logout()" class="nav-item logout-btn">Logout</button>
     </div>
    `;
    return sidebar;
};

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
    onClick: function () {}, // Callback after click
  }).showToast();
};
