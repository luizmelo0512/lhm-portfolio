// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQTFQQHdYUXWm6oDrMf8k_HWVke-qDR_k",
  authDomain: "lhm-portifolio.firebaseapp.com",
  projectId: "lhm-portifolio",
  storageBucket: "lhm-portifolio.firebasestorage.app",
  messagingSenderId: "691501256194",
  appId: "1:691501256194:web:a13efdeef6958692c9611b",
  measurementId: "G-YRRRT03BJK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
