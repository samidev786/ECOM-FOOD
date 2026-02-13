const userContainer = document.querySelector(".userChatList");
const msgContainer = document.querySelector(".msgContainer");
let input = document.querySelector("input")
let sendBtn = document.getElementById("sendBtn"); 
let msgHeading = document.getElementById("msgHeading"); 
let chatheader = document.querySelector(".chatHeader"); 
let profileImg = chatheader.querySelector("img")
let headerName = chatheader.querySelector("b")
let ROOMID = "";
const adminId = "gOXcAXpZhYcNvVHeEerKzKD1Dat1";
let USERID = "";
msgContainer.innerHTML = "<h3 class='text-center text-white'>Select chat to start conversation</h3>"
let inputBox = document.querySelector(".bottomContainer");
inputBox.style.display = "none"
const getData = async () => {
  let data = await firebase.database().ref("users").get();
  data = await data.val();
  if (data != null) {
    data = Object.values(data);
    for (let user of data) {
      userContainer.innerHTML += `
        <div class="user" onclick='getRoomId("${user.uid}","${user.name}","${user.url}",this)'>
            <h5>${user["name"]}</h5>
        </div>
            `;
    }
  }
};
getData();

const getRoomId = async (userId,name,url,element) => {
inputBox.style.display = "flex"
document.querySelectorAll(".user").forEach((user)=>{
user.classList.remove("active")
    })
    element.classList.add("active")
msgHeading.style.display = "none"
chatheader.style.display = "flex"
headerName.innerText = name;
profileImg.src = url
  USERID = userId; 
  ROOMID = "";
  let data = await firebase.database().ref("chatRooms").get();
  data = await data.val();
  if (data == null) {
    ROOMID = await createRoom(adminId, userId);
  } else {
    data = Object.values(data);
    for (let room of data) {
      if (
        (room["senderId"] == userId && room["recieverId"] == adminId) ||
        (room["recieverId"] == userId && room["senderId"] == adminId)
      ) {
        ROOMID = room.roomId;
        break;
      }
    }
    if (ROOMID == "") {
      ROOMID = createRoom(adminId, userId);
    }
  }
  openRoom(ROOMID)
};

const createRoom = async (senderId, recieverId) => {
  if (senderId == "" || recieverId == "") return;
  let roomId = await firebase.database().ref("chatRooms").push().getKey();
  let room = { roomId, senderId, recieverId };
  await firebase.database().ref("chatRooms").child(roomId).set(room);
  return roomId;
};

const openRoom = async (ROOMID) => {
    msgContainer.innerHTML = ""
    if(ROOMID == "") return;
    // // REMOVE previous listeners
     await firebase.database().ref("chats").child(ROOMID).off("child_added");
   await firebase.database().ref("chats").child(ROOMID).on("child_added",async(message)=>{
    message = await message.val();
    if(message == null) return
            let msgClass = message["senderId"] == adminId?"send":"recieve";
            msgContainer.innerHTML+= `
             <div ><h4 class="msg ${msgClass}">${message["message"]}</h4></div>
            `
        msgContainer.scrollTop = msgContainer.scrollHeight;

    })
    
}

const sendMessage = async() => {
  if(input.value.trim()=="") return
    let messageId = await firebase.database().ref("chats").push().getKey();
    let message = {
        message:input.value,
        messageId,
        senderId:adminId,
        recieverId:USERID
    }
    await firebase.database().ref("chats").child(ROOMID).child(messageId).set(message);
    input.value = ""
}
sendBtn.addEventListener("click", sendMessage);
document.addEventListener("keydown", (pressedBtn) => {
  if (pressedBtn.key == "Enter") {
    sendMessage();
  }
});

// const setActive