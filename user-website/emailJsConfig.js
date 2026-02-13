const emailJsInit = () => {
emailjs.init("asJNsQSb13iKU_WXJ");
}
emailJsInit();

const sendOrderEmail = async(data) => {
    data.adminEmail = "samismitnew786@yopmail.com";
    data.tax = 0.20 * Number(data.totalPrice);
    data.originalPrice = data.totalPrice
    data.totalPrice = data.totalPrice + data.tax;
    data["items"] = JSON.parse(data["items"])
    console.log(data)
   emailjs.send("service_vfngvib","template_8fp4yo5",data)
   .then(()=>{
        console.log("success")
    }).catch(function(error) {
    console.log(error)
  })
}
