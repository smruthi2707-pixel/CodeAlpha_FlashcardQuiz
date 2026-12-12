
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from
    "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";


const firebaseConfig = {

    apiKey: "AIzaSyApJ_C_rBUTjT7SRn1fyFEL0EyNBaT4BKE",

    authDomain: "recall-flashcard-quiz.firebaseapp.com",
    projectId: "recall-flashcard-quiz",
    storageBucket: "recall-flashcard-quiz.firebasestorage.app",
    messagingSenderId: "301362839289",
    appId: "1:301362839289:web:0e742a4867abb75dd3ac28",

};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


export { app, auth };

console.log("Recall Firebase initialized!");
