    document.getElementById('sidebar-container').innerHTML = getSidebar();
        // let categories = getData('categories');
        const tableBody = document.getElementById('table-body');
        const modal = document.getElementById('modal');
        const modalForm = document.getElementById('modal-form');
        const modalForm2 = document.getElementById('modal-form2');


// this function add category 
        const addCat = async (e) => {
          try{
              e.preventDefault();
              document.getElementById('cat-name').focus()
            const name = document.getElementById('cat-name').value;
          let checkPresense = await checkPresenseOfCategories(name);
            if(!checkPresense){
            let catKey = firebase.database().ref("categories").push().getKey()
            let object = {
                catName:name,
                count:0,
                catKey:catKey,
            }
          await firebase.database().ref("categories").child(catKey).set(object)
          showtoast("New category added!")
           document.getElementById('cat-name').value = "";
          getAllCategories()
            }
            else{
         showtoast("This category name is already present!")
            }
          }
          catch(err){
            console.log(err)
          }
        }
// this function show ui 
        const getAllCategories = async () => {
            try{
                 tableBody.innerHTML = "<td colspan='4'><h1 class='text-center'>Loading...</h1></td>"
            let db = await firebase.database().ref("categories").get()
             let object = db.val() //convert to readable form
             if(object != null || object != undefined ){
              // for length of products 
              let dataArr = Object.values(object)  //convert values of parent key to an array
              tableBody.innerHTML = "" 
             for(let i=0;i<dataArr.length;i++){
                tableBody.innerHTML += `
<tr>
    <td>${i+1}</td>
    <td>${dataArr[i].catName}</td>
    <td>${dataArr[i].count}</td>
    <td>
        <button class="action-btn bg-danger text-white fs-6" onclick='delCat("${dataArr[i].catKey}","${dataArr[i].catName}")'>Delete</button>
        <button class="action-btn bg-warning text-white fs-6"onclick='editCat("${dataArr[i].catKey}" , "${dataArr[i].catName}",${dataArr[i].count})' data-bs-toggle="modal" data-bs-target="#exampleModal2">Edit</button>
    </td>
</tr>`
             }
             }
             else{
                tableBody.innerHTML = "<td colspan='4'><h1 class='text-center'>No Categories</h1></td>"
             }
            }
            catch(err){
                console.log(err)
            }
        }
        getAllCategories()

        let currentEditKey = "";
        let currentCategory = "";
// this function set values to edit modal 
        const editCat = async (catKey,catName,catCount) => {
              document.getElementById('cat-name2').focus()
               currentEditKey = catKey
         modalForm2.querySelector("#cat-name2").value = catName;
         currentCategory = catName;
            }
// this function edit cateogry 
          modalForm2.addEventListener("submit",async(event)=>{
            try{
                event.preventDefault()
          let checkPresense = await checkPresenseOfCategories(modalForm2.querySelector("#cat-name2").value);
            if(!currentEditKey) return
            else if(modalForm2.querySelector("#cat-name2").value != "" && !checkPresense){
                
                let editedCatName = modalForm2.querySelector("#cat-name2").value
                if(currentCategory != editedCatName){
                let productsData = await firebase.database().ref("products").get();
          productsData = await productsData.val();
          if(productsData){
              productsData = Object.values(productsData);
            let defaultKeys = []; // to track the products of previous category (before edit)
            for(let i=0;i<productsData.length;i++){
            if(productsData[i].cat == currentCategory){
                defaultKeys.push(`${productsData[i].key}`)
            }
          }
            console.log(defaultKeys)
            for(let j=0;j<defaultKeys.length;j++){
              await firebase.database().ref("products").child(defaultKeys[j]).remove()
            }
          }
                }
                let count = await checkProdCount(editedCatName);
                let editedObj = {
                    catName:editedCatName,
                    count,
                    catKey:currentEditKey,
                }
                // console.log(editedObj)
                await firebase.database().ref("categories").child(currentEditKey).set(editedObj)
                getAllCategories()
                window.location.reload()
                  showtoast("Category updated!")
               }
               else if(checkPresense){
                showtoast("This category name is already present!")
               }
              currentEditKey = ""
            }
            catch(err){
                console.log(err);
            }
         })

// this function deletes category 
        const delCat = async (catKey,catName) => {
           try{
            let productsData = await firebase.database().ref("products").get()
          productsData = await productsData.val()
          if(productsData){
              productsData = Object.values(productsData);
            let defaultKeys = []
            for(let i=0;i<productsData.length;i++){
            if(productsData[i].cat == catName){
                defaultKeys.push(`${productsData[i].key}`)
            }
          }
            console.log(defaultKeys)
            for(let j=0;j<defaultKeys.length;j++){
              await firebase.database().ref("products").child(defaultKeys[j]).remove()
            }
          }
           await firebase.database().ref("categories").child(catKey).remove()
           getAllCategories();
          showtoast("Category removed!")
           }
           catch(err){
            console.log(err)
           }
        }
// this function prevent duplicate category to be add 
const checkPresenseOfCategories = async (catName) => {
  let checkPresense = false // for preventing repetition of categories
            let data = await firebase.database().ref("categories").get()
            data = await data.val();
        if(data){
            data = Object.values(data)
              for(let i=0;i<data.length;i++){
                if(data[i].catName == catName){
                  checkPresense = true;
                  break;
              }
              else{
              checkPresense = false
              }
          } 
        }
        else{
          checkPresense = false;
        }
  return checkPresense;
}

// this function check product count when user edit category name
const checkProdCount = async (catName) => {
  let count = 0;
      let data = await firebase.database().ref("products").get()
            data = await data.val();
        if(data){
            data = Object.values(data)
              for(let i=0;i<data.length;i++){
                if(data[i].cat == catName){
                  count++
              }
          } 
        }
  return count;
}