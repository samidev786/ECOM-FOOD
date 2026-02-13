let addModalImg = document.getElementById("addModalImg");
let editModalImg = document.getElementById("editModalImg");
let savedImageUrl = ""
document.getElementById("prod-image").addEventListener("change",()=>{
    addModalImg.src = URL.createObjectURL(document.getElementById("prod-image").files[0])
    addModalImg.style.display = "inline"
})
document.getElementById("prod-image2").addEventListener("change",()=>{
    editModalImg.src = URL.createObjectURL(document.getElementById("prod-image2").files[0])
    editModalImg.style.display = "inline"
})

// this function brings all categories as options in selectbox of modal 
const setCatSelect = async () => {
try{
     let data = await firebase.database().ref("categories").get()
 data = await data.val(); //convert to readable format
 if(data != null && data != undefined){
 data = Object.values(data);
//  console.log(data)
let catSelect = document.getElementById("catSelect");
let catSelect2 = document.getElementById("catSelect2");
catSelect.innerHTML = "<option selected disabled value=''>Select a category</option>"
catSelect2.innerHTML = "<option selected disabled value=''>Select a category</option>"
 for(let i=0 ;i<data.length;i++){
catSelect.innerHTML += `<option value='${data[i].catName}:${data[i].catKey}'>${data[i].catName}</option>`
catSelect2.innerHTML += `<option value='${data[i].catName}:${data[i].catKey}'>${data[i].catName}</option>`
 }
}
}
catch(err){
    console.log(err)
}
}
setCatSelect()

// this function handles addition of product 
const addProd = async (e) => {
    e.preventDefault()
    // document.getElementById("prod-name").value = ""
    // document.getElementById("prod-price").value = ""
    // document.getElementById("catSelect").value = ""
    let prodName = document.getElementById("prod-name").value;
    let prodPrice = document.getElementById("prod-price").value;
    let category = document.getElementById("catSelect").value;
    let img = document.getElementById("prod-image").files[0];
    if(img){
        let size = img.size/1024/1024;
          try{
     if(size<=2){
    let uniqueKey = await firebase.database().ref("products").push().getKey(); //generate unique key by firebse
    let url = await getImageLink(img);
    let catKey = category.toString().split(":")[1]
    console.log(catKey)
    const prodObj = {
     name:prodName,
     price:prodPrice,
     cat:category.toString().split(":")[0],
     url:url,
     key:uniqueKey,
     catKey
    }
    await firebase.database().ref("products").child(uniqueKey).set(prodObj)
    handleCatCount(`${catKey}`,"+");
    document.getElementById("prod-name").value = "";
    document.getElementById("prod-price").value = "";
    document.getElementById("catSelect").value = "";
  showtoast("Product added!")
    showProducts()
}
else{
    showtoast("Image size must be less than than 2 Mb!")
}
   }
   catch(err){
    console.log(err)
   }
    }else{
        alert("upload image")
        return
    }
 
}
// this function handles upload image on cloudina 
const getImageLink = async (img) => {
try{
    const formdata = new FormData();
formdata.append("file", img);
formdata.append("upload_preset", "project-3");

const requestOptions = {
  method: "POST",
  body: formdata,
  redirect: "follow"
};

let response = await fetch("https://api.cloudinary.com/v1_1/dzvyaksk9/image/upload", requestOptions)
response = await response.json()
let url = response.secure_url;
return url

}
catch(err){
    console.log(err)
}
}

// this function show ui of product 
const tableBody = document.getElementById("table-body")
const showProducts = async () => {
    try{
        tableBody.innerHTML = "<td colspan='6'><h1 class='text-center'>Loading...</h1></td>";
    let data = await firebase.database().ref("products").get()
    data = await data.val(); //convert to readable object
    if(data != null && data != undefined){
    data = Object.values(data)//convert values of object to array
    console.log(data)
    tableBody.innerHTML = "";
    for(let i=0;i<data.length;i++){
     tableBody.innerHTML += `
     <tr>
    <td>${i+1}</td>
    <td>${data[i].name}</td>
    <td>${data[i].cat}</td>
    <td>${data[i].price}</td>
    <td><img src='${data[i].url}' alt='product'></td>
    <td>
        <button class="action-btn bg-danger text-white fs-6" onclick='delProd("${data[i].key}","${data[i].catKey}")'>Delete</button>
        <button class="action-btn bg-warning text-white fs-6"onclick='editProd("${data[i].key}" , "${data[i].name}","${data[i].cat}", "${data[i].price}", "${data[i].catKey}", "${data[i].url}")' data-bs-toggle="modal" data-bs-target="#exampleModal2">Edit</button>
    </td>
</tr>`
    }
    console.log(data)
}
else {
    tableBody.innerHTML = "<td colspan='6'><h1 class='text-center'>No Products</h1></td>";
}
    }
    catch(err){
        console.log(err)
    }
 
}
showProducts()

// this function handles deletion of product 
const delProd = async (key,catKey) => {
  try{
      console.log(key)
 await firebase.database().ref("products").child(key).remove();
 showProducts();
showtoast("Product removed!")
    handleCatCount(`${catKey}`,"-")
  }
  catch(err){
    console.log(err)
  }
}
let currProdKey = "";
let currentCategory = "";
let currentCatKey = "";
// this function sets values to edit modal input and save edit key to variable 
const editProd = (key,name,cat,price,catKey,imgUrl) => {
let prodName2 = document.getElementById("prod-name2");
let prodPrice2 = document.getElementById("prod-price2");
let catSelect2 = document.getElementById("catSelect2");
prodName2.value = name;
prodPrice2.value = price;
catSelect2.value = `${cat}:${catKey}`;
currProdKey = key;
currentCategory = cat;
currentCatKey = catKey;
editModalImg.src = imgUrl;
editModalImg.style.display = "inline"
savedImageUrl = imgUrl;
}
// this function handles edit of product 
const editData = async (event) => {
try{
    event.preventDefault();
if(currProdKey){
let prodName2 = document.getElementById("prod-name2").value;
let prodPrice2 = document.getElementById("prod-price2").value;
let catSelect2 = document.getElementById("catSelect2").value;
let url;
if(editModalImg.src.toString().includes("cloudinary")){
url = editModalImg.src
}
else{
let img = document.getElementById("prod-image2").files[0];
if(img){
    if(img.size/1024/1024<=2){
url = await getImageLink(img)
    }
    else{
        showtoast("image must be less than 2 mb")
        return;
    }
}
else{
    showtoast("Upload image!");
    return
}
}
// upload data 
  const prodObj = {
     name:prodName2,
     price:prodPrice2,
     cat:catSelect2.split(":")[0],
     catKey:catSelect2.split(":")[1],
     url,
     key:currProdKey,
    }
    console.log(prodObj)
    if(catSelect2.split(":")[0] != currentCategory){
    handleCatCount(`${currentCatKey}`,"-")
    handleCatCount(`${catSelect2.split(":")[1]}`,"+")
    currentCatKey = ""
    currentCategory = ""
}
 await firebase.database().ref("products").child(currProdKey).set(prodObj)
currProdKey = ""
showProducts()
window.location.reload()
showtoast("Product updated!")
}
else{
   showtoast("Image size must be less than than 2 Mb!")
}
}
catch(err){
    console.log(err)
}
}
// this function handles category count on category data 
const handleCatCount = async (catKey,operator) => {
    console.log(operator,catKey)
    await firebase.database().ref("categories").child(catKey).get()
    .then(async(snap)=>{
        let gettedCount;
        if(operator=="+"){
            console.log(catKey)
            gettedCount = Number(snap.val()["count"])+1
        }else if(operator == "-"){
            gettedCount = Number(snap.val()["count"])
           if(gettedCount == 0){
             gettedCount = 0
           }
           else{
            gettedCount = gettedCount-1
           }
        }
        snap.val()["count"] = gettedCount.toString()
        let object = {
            catName:snap.val()["catName"],
            catKey,
            count:gettedCount
        }
        console.log(object)
     await firebase.database().ref("categories").child(catKey).set(object)
    })
}