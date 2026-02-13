const showUsers = async () => {
 try{
       let tableBody = document.getElementById("table-body")
tableBody.innerHTML = "<td colspan='4'><h1 class='text-center'>Loading..</h1></td>"

   let data = await firebase.database().ref("users").get();
   data = await data.val(); //convert to readable form
   if(data){
    data = Object.values(data); //convert object to array
tableBody.innerHTML = ""

    for(let i=0;i<data.length;i++){
    tableBody.innerHTML += `
     <tr>
        <td>${i+1}</td>
        <td>${data[i].name}</td>
        <td>${data[i].email}</td>
        <td>User</td>
    </tr>
    `
    }
   }
   else{
     tableBody.innerHTML = "<tr><td><h1>No Users</h1></td></tr>" 
   }
 }catch(err){
    console.log(err)
 }
}
showUsers();
