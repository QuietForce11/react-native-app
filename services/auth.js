// services/auth.js
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

export function signupEmail(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export function loginEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}
