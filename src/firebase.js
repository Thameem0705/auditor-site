import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/setup#config-object
const firebaseConfig = {
    apiKey: "AIzaSyDVmbZaC5rxDws9jc8cXhOGdanJrOPFu44",
    authDomain: "auditing-64da5.firebaseapp.com",
    databaseURL: "https://auditing-64da5-default-rtdb.firebaseio.com",
    projectId: "auditing-64da5",
    storageBucket: "auditing-64da5.firebasestorage.app",
    messagingSenderId: "878827665396",
    appId: "1:878827665396:web:6aeb2f03a50273e1c4aba1",
    measurementId: "G-JDL3M33NDJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
