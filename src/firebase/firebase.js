import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDxD5r4RBznE_22GO7s0WSKIWefkH-JjDI",
    authDomain: "project-data-bef5d.firebaseapp.com",
    projectId: "project-data-bef5d",
    storageBucket: "project-data-bef5d.firebasestorage.app",
    messagingSenderId: "498732324163",
    appId: "1:498732324163:web:61b469e8e29a5a24700bf6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
