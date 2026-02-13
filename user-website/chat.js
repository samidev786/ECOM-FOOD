// blue print
// check room function
// create room function
// send message function
// message show function

let ROOMID = "";
let SENDERID = "";
let RECIEVERID = "";
let input = document.querySelector("input");
let sendBtn = document.getElementById("sendBtn");
let chatBody = document.querySelector(".chat-body");
let loader = document.getElementById("loaderImage")


const checkRoom = async () => {
  SENDERID = localStorage.getItem("userUid");
  RECIEVERID = "gOXcAXpZhYcNvVHeEerKzKD1Dat1";
  await firebase
    .database()
    .ref("chatRooms")
    .get()
    .then(async (snap) => {
      snap = await snap.val();
      if (snap == null) {
        // this condition runs first time
        ROOMID = await createRoom(SENDERID, RECIEVERID);
        console.log("entered first condition");
      } else {
        snap = Object.values(snap);
        for (let index in snap) {
          if (
            (SENDERID == snap[index]["senderId"] &&
            RECIEVERID == snap[index]["recieverId"]) ||
             (RECIEVERID == snap[index]["senderId"] &&
            SENDERID == snap[index]["recieverId"])
          ) {
            ROOMID = snap[index]["roomId"];
            console.log("room already exists");
          }
        }
        if (ROOMID == "") {
          ROOMID = await createRoom(SENDERID, RECIEVERID);
          console.log("room not exist but data is not empty");
        }
      }
    });
};
checkRoom();

const createRoom = async (senderId, recieverId) => {
    if(senderId == "" || recieverId == "") return
  let roomId = await firebase.database().ref("chatRooms").push().getKey();
  let room = { roomId, senderId, recieverId };
  await firebase.database().ref("chatRooms").child(roomId).set(room);
  return roomId;
};

const sendMessage = async () => {
  if (SENDERID == "" || RECIEVERID == "" || ROOMID == "" || input.value == "")
    return;
  let messageId = await firebase.database().ref("chats").push().getKey();
  let message = {
    message: input.value,
    messageId,
    senderId:SENDERID,
    recieverId:RECIEVERID,
  };
  await firebase
    .database()
    .ref("chats")
    .child(ROOMID)
    .child(messageId)
    .set(message);
  input.value = "";
};

const showMessagesRealtime = async () => {
  if (ROOMID == "") {
    setTimeout(showMessagesRealtime, 2000);
    return;
  }
  await firebase
    .database()
    .ref("chats")
    .child(ROOMID)
    .on("child_added", async (snap) => {
      if(snap.val()==null) return;
        let messageClass = snap.val()["senderId"] == SENDERID ? "send" : "recieve";
        chatBody.innerHTML += `
        <div class='row w-100'> 
             <div class='col col-lg-12'>
             <p class="${messageClass} message">
             <b class="chatcontainer"> ${snap.val()["message"]} </b>
           </p>
             </div>
             </div>
        `;
        chatBody.scrollTop = chatBody.scrollHeight;
    });
    loader.style.display = "none"

};
showMessagesRealtime();
sendBtn.addEventListener("click", sendMessage);
document.addEventListener("keydown", (pressedBtn) => {
  if (pressedBtn.key == "Enter") {
    sendMessage();
  }
});

const checkAuth = () => {
if(localStorage.getItem("isLoggedIn") != "true"){
    window.location.replace("index.html")
  }
}
checkAuth();