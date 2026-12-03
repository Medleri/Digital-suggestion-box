import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyCg5sniPOqNJUl-MneJh9merN_cBRPU7KY",
  authDomain: "digital-suggestion-box-89dc3.firebaseapp.com",
  projectId: "digital-suggestion-box-89dc3",
  storageBucket: "digital-suggestion-box-89dc3.firebasestorage.app",
  messagingSenderId: "887743915052",
  appId: "1:887743915052:web:2fe2f4125236ed7a62dd89"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
