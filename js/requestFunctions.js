import {appCheck} from "./firebase.js";

import {getToken} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js";

const url = "https://eind-project-informatica-default-rtdb.europe-west1.firebasedatabase.app/";

async function getAppCheckHeaders() {
    const result = await getToken(appCheck);

    return {
        "Content-Type": "application/json",
        "X-Firebase-AppCheck": result.token
    };
}

export async function Send_Request_GET(location) {
    try {
        const response = await fetch(url + location + ".json", {
            headers: await getAppCheckHeaders()
        });

        if (!response.ok) {
            console.log("GET error:", response.status, await response.text());
            return null;
        }

        return await response.json();

    } catch (error) {
        console.log("GET error:", error);
        return null;
    }
}

export async function Send_Request_PUT(location, body) {
    try {
        const response = await fetch(url + location + ".json", {
            method: "PUT",
            headers: await getAppCheckHeaders(),
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            console.log("PUT error:", response.status, await response.text());
        }

    } catch (error) {
        console.log("PUT error:", error);
    }
}

export async function Send_Request_PATCH(location, body) {
    try {
        const response = await fetch(url + location + ".json", {
            method: "PATCH",
            headers: await getAppCheckHeaders(),
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            console.log("PATCH error:", response.status, await response.text());
        }

    } catch (error) {
        console.log("PATCH error:", error);
    }
}
