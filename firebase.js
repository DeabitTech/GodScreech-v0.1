// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
import {getFirestore} from "firebase/firestore"
import {getStorage} from 'firebase/storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfMY9Ou-0-40qT1vyknXfrCAZ-cw9B4BI",
  authDomain: "godscreech-d699f.firebaseapp.com",
  projectId: "godscreech-d699f",
  storageBucket: "godscreech-d699f.appspot.com",
  messagingSenderId: "374895391001",
  appId: "1:374895391001:web:b86d66d30f0ef46c545588"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth()
const db = getFirestore(app)
const storage = getStorage(app)

export {auth,db,storage}