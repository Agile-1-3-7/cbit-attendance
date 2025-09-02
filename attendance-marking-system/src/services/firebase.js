
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
const firebaseConfig = {
  apiKey: "AIzaSyBNA7kgDmygT-CqstbqCbnb--fhbf55s58",
  authDomain: "cbit-attendance-a9e65.firebaseapp.com",
  projectId: "cbit-attendance-a9e65",
  storageBucket: "cbit-attendance-a9e65.firebasestorage.app",
  messagingSenderId: "220845040136",
  appId: "1:220845040136:web:ef7f99ee337f715a7f67bd"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export {db}
