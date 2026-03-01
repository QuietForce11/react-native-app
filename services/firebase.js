// services/firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCs9aqYwzXy5d_ClwV6MrEErFlXcPupuw",
  authDomain: "fixfinder-e892c.firebaseapp.com",
  projectId: "fixfinder-e892c",
  storageBucket: "fixfinder-e892c.appspot.com",
  messagingSenderId: "210868104799",
  appId: "1:210868104799:web:ffe577ff8ca349112d75ea"
};

const app = initializeApp(firebaseConfig);

// Auth (React Native)
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore (this is what was missing)
export const db = getFirestore(app);
