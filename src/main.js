import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getDatabase, ref, onDisconnect, onValue} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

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
const db = getDatabase();

const url = "https://eind-project-informatica-default-rtdb.europe-west1.firebasedatabase.app/"

const popup = document.getElementById("pop-up-1")
const popup2 = document.getElementById("pop-up-2")
const popup3 = document.getElementById("pop-up-3")
const guybox = document.getElementById("guy")
const sideBar = document.getElementById("sideBar")

let currentPopupOverlay

let lastClickREQUEST = 0


let USERNAME
let IDENTIFICATION

async function Send_Request_GET(location) {
    try {
        const response = await fetch(url + location + ".json");

        if (!response.ok) {
            console.log("a get error: ", response.status);
        }

        const data = await response.json();

        return data

    }catch (error) {
        console.log("a post error: ", error);
        return null
    }
}

async function Send_Request_PUT(location, body) {
    try {
        const response = await fetch(url + location + ".json",
            {
                method : "PUT",
                headers : {
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify(body),
            }
        )

        if (!response.ok) {
            console.log("a post error: ", response.status);
        }
    }catch (error) {
        console.log("a post error: ", error);
    }
}

async function Send_Request_PATCH(location, body) {
    try {
        const response = await fetch(url + location + ".json",
            {
                method : "PATCH",
                headers : {
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify(body),
            }
        )

        if (!response.ok) {
            console.log("a patch error: ", response.status);
        }
    }catch (error) {
        console.log("a patch error: ", error);
    }
}

async function AddRemover(username) {
    const userID = [...username].map(c => c.charCodeAt(0).toString().padStart(3, "0")).join("");

    IDENTIFICATION = userID

    Send_Request_PUT("Online/" + username,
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

async function nameSelection() {
    return new Promise((resolve) => {
        const popupCLONE = popup.content.cloneNode(true)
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
                    let data = await Send_Request_GET("Online/" + value)

                    if (data == null) {
                        document.querySelector(".popup-overlay").remove();

                        USERNAME = oValue

                        await AddRemover(oValue)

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

let Colors = ["green", "orange", "red", "pink"]
let States = ["• = Available", "• = Requested", "• = In Chat" , "• = Requesting"]
let StatesReal = ["Available", "Requested", "In Chat", "Requesting"]

async function changeGuyStatus(state, guyboxVAR) {

    guyboxVAR.textContent = States[state]
    guyboxVAR.style.color = Colors[state]
}

async function changeGuyStatusINDATABASE(state, name) {

    let newState = StatesReal[state]

    await Send_Request_PATCH("Online/" + name, {GuyStatus: newState});
}

async function addPersonOnSideBar(name, ID, status) {
    const guyboxCLONE = guybox.content.cloneNode(true)

    guyboxCLONE.querySelector(".guy-box-name").textContent = "Name: " + name
    const button = guyboxCLONE.querySelector(".chat-button");

    const guyboxVAR = guyboxCLONE.querySelector(".guy-box-availability");

    let statusIndex = StatesReal.indexOf(status)
    await changeGuyStatus(statusIndex, guyboxVAR)

    button.addEventListener("click", async () => {
        if (Date.now() - lastClickREQUEST > 10000) {
            const popupCLONE = popup2.content.cloneNode(true)

            currentPopupOverlay = popupCLONE.querySelector(".popup-overlay")
            let text = popupCLONE.querySelector(".pop-up-2-text-sub1")

            let data = await Send_Request_GET("Online/" + name)

            if (data != null) {
                if (data.GuyStatus === "Available") {
                    
                    document.body.appendChild(popupCLONE)

                    await changeGuyStatusINDATABASE(1, name)
                    await changeGuyStatusINDATABASE(3, USERNAME)

                    const timeVAR = Date.now().toString();
                    const nameOfRequest = "Request@" + timeVAR

                    await Send_Request_PATCH("Requests/" + name,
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

    sideBar.appendChild(guyboxCLONE)
}

async function askToChatPrompt(from) {
    return new Promise((resolve) => {
        const popupCLONE = popup3.content.cloneNode(true)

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

async function updateSidebarREAL(data) {

    sideBar.innerHTML = "";

    if (data != null) {
        for (const [name, person] of Object.entries(data)) {
            if (person.ID != IDENTIFICATION) {
                addPersonOnSideBar(name, person.ID, person.GuyStatus);
            }
        }
    }
}

async function handleRequestUpdate(data) {
    if (data != null) {
        for (const [name, request] of Object.entries(data)) {
            if (request.Type == 1) {
                let answer = await askToChatPrompt(request.From)
                
                if (answer == false) {
                    changeGuyStatusINDATABASE(0, USERNAME)
                    changeGuyStatusINDATABASE(0, request.From)
                }else {
                    changeGuyStatusINDATABASE(2, USERNAME)
                    changeGuyStatusINDATABASE(2, request.From)
                } 

                const timeVAR = Date.now().toString();
                const nameOfRequest = "Request@" + timeVAR
                await Send_Request_PATCH("Requests/" + request.From,
                    {[nameOfRequest] : {
                        "Type" : 2,
                        "From" : USERNAME
                    }}
                );

                await Send_Request_PUT("Requests/" + USERNAME, {})
            } 
            if (request.Type == 2) {
                currentPopupOverlay.remove()
                await Send_Request_PUT("Requests/" + USERNAME, {})

                await Send_Request_PATCH("ChatRooms/" + request.From.ID + IDENTIFICATION,
                    {[nameOfRequest] : {
                        "Type" : 2,
                        "From" : USERNAME
                    }}
                );
            }
        }
    }
}

async function updateSideBar() {
    onValue(ref(db, "Online/"), (snapshot) => {

        let data = snapshot.val();

        updateSidebarREAL(data);

    }, (error) => {
        console.error("Firebase error:", error);
    });
}

function handleRequests() {
    const requestRef = ref(db, "Requests/" + USERNAME);

    onValue(requestRef, (snapshot) => {
        handleRequestUpdate(snapshot.val());

    }, (error) => {
        console.error("Firebase error:", error);
    });
}

async function main() {
    //await nameSelection()

    //updateSideBar()

    //handleRequests() 
}

main()