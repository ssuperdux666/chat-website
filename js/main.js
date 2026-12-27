alert("IT RUNS")

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getDatabase, ref, onDisconnect, onValue} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";
import { remove } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";
import {initializeAppCheck, ReCaptchaEnterpriseProvider, getToken} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js";
const firebaseConfig = {
    apiKey: "AIzaSyBrx9rmnyYgJEDZGfCP7N0KYTid3ZXSqDM",
    authDomain: "eind-project-informatica.firebaseapp.com",
    databaseURL: "https://eind-project-informatica-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "eind-project-informatica",
    storageBucket: "eind-project-informatica.firebasestorage.app",
    messagingSenderId: "992243893056",
    appId: "1:992243893056:web:adfd9c42db1175e6d130a5"
};
const app = initializeApp(firebaseConfig);

const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(
    "6LcKz1EuAAAAAEl3xS7S9Yitp0IqbydQJWLllNfS"
  ),
  isTokenAutoRefreshEnabled: true
});


console.log("Starting App Check test...");

getToken(appCheck, true)
  .then(result => {
    console.log("App Check token received!");
  })
  .catch(error => {
    console.error("App Check token error:", error);
  });

const db = getDatabase();
//FIREBASE SETUP

import * as RequestsModule from "./requestFunctions.js";

//IMPORTING

const popupHTMLDEF = document.getElementById("pop-up-1")
const popup2HTMLDEF = document.getElementById("pop-up-2")
const popup3HTMLDEF = document.getElementById("pop-up-3")
const guyboxHTMLDEF = document.getElementById("guy")
const sideBarHTMLDEF = document.getElementById("sideBar")
const textAreaHTMLDEF = document.getElementById("typing-space")

const incommingTextHTMLDEF = document.getElementById("incomming-text-template")
const outgoingTextHTMLDEF = document.getElementById("outgoing-text-template")

const placeForChatsHTMLDEF = document.querySelector(".all-chats")

//HTML DEFINITIONS
let currentPopupOverlay
//ONE SHARED OVERLAY SO WE WANNA KNOW WHICH ONE WE HAVE ALWAYS

let lastClickREQUEST = 0
let lastMessage = 0;
//A TIMER THAT MAKES SURE YOU CANT SPAM REQUESTS (to savre data)

let personCurrentlyInChatWith = ""//the OTHER person
let stopListening//the function that makes it so you stop listening in the old message database
let chatName//the chatname (user that presses accept + user that send the message)
//THE CHATING GLOBAL VARIABLES

let USERNAME
let IDENTIFICATION
//basic guy identification your global username and ID




async function AddPerson(username) {
    const userID = [...username].map(c => c.charCodeAt(0).toString().padStart(3, "0")).join("");

    IDENTIFICATION = userID

    RequestsModule.Send_Request_PUT("Online/" + username,
        {
            "ID" : userID,
            "GuyStatus" : "Available",
        }
    )
    const userRef = ref(db, "Online/" + username);
    const requestsRef = ref(db, "Requests/" + username);

    await onDisconnect(userRef).remove();
    await onDisconnect(requestsRef).remove();
}
//ADDS THE PERSON TO THE DATABASE




async function setBadMessage(msg) {
    const textHolder = document.querySelector(".button-text-div2")
    textHolder.innerHTML = ""

    const p = document.createElement("p");
    p.textContent = msg;
    p.className = "angry-text"
    textHolder.appendChild(p);

    for (let op = 1; op >= 0; op -= 0.01) {
        setTimeout(() => {
            p.style.opacity = op;
        }, (1 - op) * 1000);
    }
    setTimeout(() => {
        if (element.isConnected) {
            textHolder.innerHTML = ""
        }
    }, 1000)
}
//BASIC ERROR MESSAGE FOR THE NAMING




async function nameSelection() {
    return new Promise((resolve) => {
        const popupCLONE = popupHTMLDEF.content.cloneNode(true)
        document.body.appendChild(popupCLONE)

        const button = document.getElementById("name-button");
        const inputSpace = document.getElementById("name-space");

        let lastClick = Date.now()

        let loop = 0;

        button.addEventListener("click", async () => {
            let oValue = (inputSpace.value)
            let value = oValue.toLowerCase()

            if (Date.now() - lastClick <= 1000) {
                switch (loop) {
                    case (0) : setBadMessage("Clicking too fast..."); break;
                    case (1) : setBadMessage("Clicking too fast..."); break;
                    case (2) : setBadMessage("I said, clicking. too. fast..."); break;
                    case (3) : setBadMessage("Okay enoug..."); break;
                    case (4) : setBadMessage("enough"); break;
                    case (5) : setBadMessage("fuck you"); break;
                    case (6) : setBadMessage("ENOUGH"); break;
                    case (7) : setBadMessage("Youre not stopping"); break;
                    case (8) : setBadMessage("listen to me!"); break;
                    case (9) : setBadMessage("stop"); break;
                    case (10) : setBadMessage("Stop"); break;
                    case (11) : setBadMessage("STOP"); break;
                    case (12) : setBadMessage("OKAY FUCK"); break;
                    case (13) : setBadMessage("Click."); break;
                    case (14) : setBadMessage("One."); break;
                    case (15) : setBadMessage("More."); break;
                    case (16) : setBadMessage("Time."); break;
                    case (17) : setBadMessage("..."); document.getElementById("name-space").placeholder = "Fuck you >:("; break;
                    case (18) :
                        setBadMessage("Bye bitch");
                        setTimeout(() => {
                            window.close();
                        }, 500);
                        break;
                }

                loop++;
                
            }else {
                loop = 0;
                if (value.length >= 3) {
                    let data = await RequestsModule.Send_Request_GET("Online/" + value)

                    if (data == null) {
                        document.querySelector(".popup-overlay").remove();

                        USERNAME = oValue

                        await AddPerson(oValue)

                        document.getElementById("Nameplate").textContent = "Chatting as " + USERNAME

                        resolve(USERNAME)
                    }else {
                        setBadMessage("Name already in use...")
                    }
                }else {
                    setBadMessage("Name too short... (>3)")
                }
            }

            lastClick = Date.now()
        })
    })
}
//THE NAME SETUP FUNCTION THAT SETS THE NAME UP😋




let Colors = ["green", "orange", "red", "pink"]
let States = ["• = Available", "• = Requested", "• = In Chat" , "• = Requesting"]
let StatesReal = ["Available", "Requested", "In Chat", "Requesting"]

async function changeGuyStatus(state, guyboxVAR) {//change status local

    guyboxVAR.textContent = States[state]
    guyboxVAR.style.color = Colors[state]
}

async function changeGuyStatusINDATABASE(state, name) {//change status global

    let newState = StatesReal[state]

    await RequestsModule.Send_Request_PATCH("Online/" + name, {GuyStatus: newState});
}
//CHANGES THE STATUS OF THE GUY LOCALLY AND GLOBALLY RESPECTIVLY (ik gebruikt respectivly legit deze comments zijn geen AI)




async function addPersonOnSideBar(name, ID, status) {
    const guyboxCLONE = guyboxHTMLDEF.content.cloneNode(true)

    guyboxCLONE.querySelector(".guy-box-name").textContent = "Name: " + name
    const button = guyboxCLONE.querySelector(".chat-button");

    const guyboxVAR = guyboxCLONE.querySelector(".guy-box-availability");

    let statusIndex = StatesReal.indexOf(status)
    await changeGuyStatus(statusIndex, guyboxVAR)

    button.addEventListener("click", async () => {
        if (Date.now() - lastClickREQUEST > 10000) {
            const popupCLONE = popup2HTMLDEF.content.cloneNode(true)

            currentPopupOverlay = popupCLONE.querySelector(".popup-overlay")
            let text = popupCLONE.querySelector(".pop-up-2-text-sub1")

            let data = await RequestsModule.Send_Request_GET("Online/" + name)

            if (data != null) {
                if (data.GuyStatus === "Available") {
                    
                    document.body.appendChild(popupCLONE)

                    await changeGuyStatusINDATABASE(1, name)
                    await changeGuyStatusINDATABASE(3, USERNAME)

                    const timeVAR = Date.now().toString();
                    const nameOfRequest = "Request@" + timeVAR

                    await RequestsModule.Send_Request_PATCH("Requests/" + name,
                         {[nameOfRequest] : {
                            "Type" : 1,
                            "From" : USERNAME
                         }}
                    );
                }else {
                    document.body.appendChild(popupCLONE)
                    text.textContent = "they are BUSY! obviously..."
                    setTimeout(() => {
                        currentPopupOverlay.remove();
                    }, 3000);
                }
            }else {
                document.body.appendChild(popupCLONE)
                text.textContent = "Something bad happened..."
                setTimeout(() => {
                    currentPopupOverlay.remove();
                }, 2000);
            }
        }

        lastClickREQUEST = Date.now()
    })

    sideBarHTMLDEF.appendChild(guyboxCLONE)
}
//ADDS THE PERSON TO THE SIDEBAR LOCALLY




async function askToChatPrompt(from) {
    return new Promise((resolve) => {
        const popupCLONE = popup3HTMLDEF.content.cloneNode(true)

        let currentPopupOverlay = popupCLONE.querySelector(".popup-overlay")
        let text = popupCLONE.querySelector(".pop-up-3-text")
        const button1 = popupCLONE.querySelector(".Accept-button");
        const button2 = popupCLONE.querySelector(".Reject-button");

        text.textContent = `chat with: "${from}" ?`

        document.body.appendChild(popupCLONE)

        button1.addEventListener("click", async () => {
            resolve(true)
            currentPopupOverlay.remove()
        })
        button2.addEventListener("click", async () => {
            resolve(false)
            currentPopupOverlay.remove()
        })
    })
    
}
//THE PROMT WHERE YOU CAN ACCEPT OR REJECT THE INCOMMING CHAT REQUEST




async function updateSidebar(data) {

    sideBarHTMLDEF.innerHTML = "";

    if (data != null) {
        for (const [name, person] of Object.entries(data)) {
            if (person.ID != IDENTIFICATION) {
                addPersonOnSideBar(name, person.ID, person.GuyStatus);
            }
        }
    }
}
//UPDATE THE SIDEBAR BASED ON THE DATA




async function updateChatWindow(data) {
    if (data != null) {
        placeForChatsHTMLDEF.innerHTML = ""
        for (const [name, message] of Object.entries(data)) {
            if (name != "Start Time") {
                if (message.From == USERNAME) {
                    const messageCLONE = outgoingTextHTMLDEF.content.cloneNode(true)
                    messageCLONE.querySelector(".messageContent").textContent = message.Content

                    const hoursMinutes = new Date(Number(message.Time)).toLocaleTimeString('en-GB', {hour: '2-digit',minute: '2-digit'});
                    messageCLONE.querySelector(".chatTime").textContent = hoursMinutes.toString()

                    placeForChatsHTMLDEF.appendChild(messageCLONE)

                }else {
                    const messageCLONE = incommingTextHTMLDEF.content.cloneNode(true)
                    messageCLONE.querySelector(".messageContent").textContent = message.Content

                    const hoursMinutes = new Date(Number(message.Time)).toLocaleTimeString('en-GB', {hour: '2-digit',minute: '2-digit'});
                    messageCLONE.querySelector(".chatTime").textContent = hoursMinutes.toString()

                    placeForChatsHTMLDEF.appendChild(messageCLONE)
                }

                
            }
        }

        placeForChatsHTMLDEF.scrollTop = placeForChatsHTMLDEF.scrollHeight;
    }
}
//Actually load in the chat messages




async function startChatLocal(person2) {

    const timeVAR = Date.now().toString();
    const nameOfRequest = "Request@" + timeVAR

    await RequestsModule.Send_Request_PATCH("Requests/" + person2,
        {[nameOfRequest] : {
        "Type" : 3,
        "From" : USERNAME
        }}
    );

    await changeGuyStatusINDATABASE(2, USERNAME);

    const chatStartTime = Date.now()

    await RequestsModule.Send_Request_PATCH("ChatRooms/" + USERNAME + person2,
        {
            "Start Time" : [chatStartTime],
        }
    );

    personCurrentlyInChatWith = person2
    chatName = "ChatRooms/" + USERNAME + person2//hier gaat USERNAME als eerst
    document.getElementById("ChattingWith").textContent = "You are currently chatting with... " + person2

    stopListening = onValue(ref(db, "ChatRooms/" + USERNAME + person2), (snapshot) => {// deze we need

        let data = snapshot.val()
        updateChatWindow(data)

    }, (error) => {
        console.error("Firebase error:", error);
    });

    const chattingwithRef= ref(db, "Online/" + person2);

    onValue(chattingwithRef, (snapshot) => {
        if (!snapshot.exists()) {
            endChatLocal();
        }

    }, (error) => {
        console.error("Firebase user listener error:", error);
    });

    const REF = ref(db, chatName);

    await onDisconnect(REF).remove();

}
//START A CHAT FROM ACCEPTING THE REQUEST AND SEND AN ACCEPTANCE LETTER TO THE OTHER SIDE

async function startChatGlobal(person2) {//start een chat maar alleen hier

    await changeGuyStatusINDATABASE(2, USERNAME);

    personCurrentlyInChatWith = person2
    chatName = "ChatRooms/" + person2 + USERNAME//hier gaat person 2 als eerst want daarboven^^^ gingen we als eerst USERNAME en dit is in de tweede browser dus hier moet person2 als eerst
    document.getElementById("ChattingWith").textContent = "You are currently chatting with... " + person2

    stopListening = onValue(ref(db, "ChatRooms/" + person2 + USERNAME), (snapshot) => {// deze we need

        let data = snapshot.val()
        updateChatWindow(data)

    }, (error) => {
        console.error("Firebase error:", error);
    });

    const chattingwithRef = ref(db, "Online/" + person2);

    onValue(chattingwithRef, (snapshot) => {
        if (!snapshot.exists()) {
            endChatRequest() //hier moet request want een van de gebruikers heeft de tab gesloten dus daar gebeurt niks meer mee dus alleen wij moeten het nog afsluiten
        }
 
    }, (error) => {
        console.error("Firebase user listener error:", error);
    });

    const REF = ref(db, chatName);

    await onDisconnect(REF).remove();
}
//HERE YOU HAVE RECEIVED THE ACCEPTANCE LETTER AND STARTED THE CHAT




async function endChatLocal() {
    stopListening()

    await remove(ref(db, chatName));

    const timeVAR = Date.now().toString();
    const nameOfRequest = "Request@" + timeVAR

    await RequestsModule.Send_Request_PATCH("Requests/" + personCurrentlyInChatWith,//het laten weten😭
        {[nameOfRequest] : {
        "Type" : 4,
        "From" : USERNAME 
        }}
    );

    stopListening = null
    personCurrentlyInChatWith = ""
    chatName = ""//opgeruimt staat netjes
    document.getElementById("ChattingWith").textContent = "You are currently chatting with... no one?"
    placeForChatsHTMLDEF.innerHTML = ""

    changeGuyStatusINDATABASE(0, USERNAME)
}
//STOP A CHAT LOCALLY AND SEND A STOP REQUEST TO THE OTHER SIDE

async function endChatRequest() {// stop een chat
    stopListening()

    if (chatName) {
        await remove(ref(db, chatName));
    }

    stopListening = null
    personCurrentlyInChatWith = ""
    chatName = ""//opgeruimt staat netjes
    document.getElementById("ChattingWith").textContent = "You are currently chatting with... no one?"
    placeForChatsHTMLDEF.innerHTML = ""

    changeGuyStatusINDATABASE(0, USERNAME)
} 
//STOP THE CHAT LOCALLY WITHOUT SENDING BACK TO THE OTHER SIDE




async function handleRequestUpdate(data) {// als er een update is in de requests ding van ons runt dit
    if (data != null) {
        for (const [name, request] of Object.entries(data)) {
            if (request.Type == 1) {
                let answer = await askToChatPrompt(request.From)
                
                if (answer == false) {
                    changeGuyStatusINDATABASE(0, USERNAME)
                    changeGuyStatusINDATABASE(0, request.From)
                }else {
                    
                    await startChatLocal(request.From)//ik vergeet altijd die hooftletter F en het bugt alles
                    
                } 

                const timeVAR = Date.now().toString();
                const nameOfRequest = "Request@" + timeVAR
                await RequestsModule.Send_Request_PATCH("Requests/" + request.From,
                    {[nameOfRequest] : {
                        "Type" : 2,
                        "From" : USERNAME
                    }}
                );
            } 
            if (request.Type == 2) {
                currentPopupOverlay.remove()
            }
            if (request.Type == 3) {
                await startChatGlobal(request.From)
            }
            if (request.Type == 4) {
                await endChatRequest()
            }

            await RequestsModule.Send_Request_PUT("Requests/" + USERNAME, {})
        }
    }
}
//IF THERES AN UPDATE IN YOUR REQUESTS DATABASE RUN THIS




async function updateSideBarLoop() {
    onValue(ref(db, "Online/"), (snapshot) => {

        let data = snapshot.val();

        updateSidebar(data);

    }, (error) => {
        console.error("Firebase error:", error);
    });
}
//THE MAIN SIDEBAR LOOP

async function handleRequestsLoop() {//de update loop voor de requests
    const requestRef = ref(db, "Requests/" + USERNAME);

    onValue(requestRef, (snapshot) => {
        handleRequestUpdate(snapshot.val());

    }, (error) => {
        console.error("Firebase error:", error);
    });
}
//THE LOOP THAT HANDLES REQUESTS

async function chatEditingLoop() {
    document.getElementById("end-chat-button").addEventListener("click", async () => {
        if (personCurrentlyInChatWith != "") {
            endChatLocal()
        }
    })

    document.getElementById("send-message-button").addEventListener("click", async () => {
        
        if (personCurrentlyInChatWith != "" && textAreaHTMLDEF.value != "") {
            if (Date.now() - lastMessage > 1000) {
                const timeVAR = Date.now().toString();
                const nameOfMessage = "Message@" + timeVAR

                RequestsModule.Send_Request_PATCH(chatName, {
                    [nameOfMessage] : {
                        "Content" : textAreaHTMLDEF.value,
                        "Time" : timeVAR,
                        "From" : USERNAME
                    }
                })

                textAreaHTMLDEF.value = ""

                lastMessage = Date.now()
            }
        }
    })
}
//LOOKS FOR CHAT ENDS

async function main() {// en the least but not least... main
    await nameSelection()

    updateSideBarLoop()

    handleRequestsLoop() 

    chatEditingLoop()
}

main()