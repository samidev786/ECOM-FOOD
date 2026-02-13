let modal = document.getElementById("exampleModal");
let statusSelect = document.getElementById("statusSelect")
let modalTbody = document.getElementById("modalTbody")
let saveBtn = document.getElementById("saveBtn")
let orderKey = "";

const getOrderData = async () => {
try{
    let tbody = document.querySelector("tbody")
tbody.innerHTML = "<td colspan='5'><h1 class='text-center'>Loading..</h1></td>"
let data = await firebase.database().ref("orders").get()
data = await data.val();
if(data){
     
data = Object.values(data)
console.log(data)
tbody.innerHTML = ""
for(let i=0;i<data.length;i++){
tbody.innerHTML += `
                <tr>
                    <td>${i+1}</td>
                    <td>${data[i].email}</td>
                    <td>${data[i].totalPrice}</td>
                    <td>${data[i].status}</td>
                    <td>
                        <button data-bs-toggle="modal" class="action-btn bg-primary text-white fs-6" onclick='setValuesAtInputs("${data[i].status}","${data[i].orderKey}","${data[i].email}","${data[i].totalPrice}",${JSON.stringify(data[i].items)},"${data[i].address}")' data-bs-toggle="modal" data-bs-target="#exampleModal2">Update</button>
                    </td>
                    </tr>`
}

}
else{
    tbody.innerHTML = "<tr><td><h1>No Orders!</h1></td></tr>"
}
}catch(err){
    console.log(err)
}
}
getOrderData()

const setValuesAtInputs = (status,key,customer,price,array,address) => {
let itemsArray = JSON.parse(array)
console.log(itemsArray)
modalTbody.innerHTML = ""
for(let i=0;i<itemsArray.length;i++){
    modalTbody.innerHTML += `
    <tr>
        <td>${itemsArray[i].name}</td>
        <td>${itemsArray[i].price}</td>
        <td>${itemsArray[i].quantity}</td>
    </tr>
    `
}
statusSelect.value = status;
orderKey = key
document.getElementById("address").value = address;
document.getElementById("customer-name").value = customer;
document.getElementById("total").innerText = price;
}

const updateStatus = async (event) => {
    event.preventDefault()
try{
let updatedStatus = statusSelect.value;
let data = await firebase.database().ref("orders").child(orderKey).get()
data = await data.val()
console.log(data)
data = {
    email:data.email,
    address:data.address,
    items:data.items,
    orderKey:data.orderKey,
    status:updatedStatus,
    totalPrice:data.totalPrice,
    userId:data.userId
}
console.log(data)
await firebase.database().ref("orders").child(orderKey).set(data)
sendOrderEmail(data)
// saveBtn.setAttribute("data-bs-dismiss","modal") //to set close the modal attributes
// saveBtn.removeAttribute("onclick") //to prevent the rehit of function
// saveBtn.click() //to close the modal
// showtoast("Order status updated!")
//  getOrderData(); //refresh ui
//  saveBtn.removeAttribute("data-bs-dismiss") //do it in previous state
//  saveBtn.setAttribute("onclick","updateStatus(event)") //do it in previous state

}catch(err){
    console.log(err)
}
}

