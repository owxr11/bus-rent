import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD9yvQgBB5zP7YfXS1xsRRhjxIHzDgwCF4",
    authDomain: "busrent-95ab1.firebaseapp.com",
    projectId: "busrent-95ab1",
    storageBucket: "busrent-95ab1.firebasestorage.app",
    messagingSenderId: "1042822433294",
    appId: "1:1042822433294:web:2cfdc76420c7e4935e0a5f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
