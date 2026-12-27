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

export const app = initializeApp(firebaseConfig);

export const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(
    "6LcKz1EuAAAAAEl3xS7S9Yitp0IqbydQJWLllNfS"
  ),
  isTokenAutoRefreshEnabled: true
});