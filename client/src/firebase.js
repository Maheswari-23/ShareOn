// Import Firebase core
import { initializeApp } from "firebase/app";

// Import Messaging
import { getMessaging } from "firebase/messaging";

// Your Firebase configuration (use your REAL values)
const firebaseConfig = {
  apiKey: "AIzaSyAdEA6jtYCmBD_Gua15nWeJJbKJAoTrAI0",
  authDomain: "shareon-97f8d.firebaseapp.com",
  projectId: "shareon-97f8d",
  storageBucket: "shareon-97f8d.firebasestorage.app",
  messagingSenderId: "649809707394",
  appId: "1:649809707394:web:b4600b703c24cef5dd0f9b",
  measurementId: "G-83X6JCS99Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Cloud Messaging
export const messaging = getMessaging(app);
