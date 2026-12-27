const url = "https://eind-project-informatica-default-rtdb.europe-west1.firebasedatabase.app/"

export async function Send_Request_GET(location) {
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

export async function Send_Request_PUT(location, body) {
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

export async function Send_Request_PATCH(location, body) {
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

//the three requests is all you need^^^