// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getMessaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyBSSjCvx29TnDm4OOrL7YFayv6iMHYn494",
  authDomain: "vision-notification.firebaseapp.com",
  projectId: "vision-notification",
  storageBucket: "vision-notification.firebasestorage.app",
  messagingSenderId: "652023042614",
  appId: "1:652023042614:web:e5f5869f363bb92dac7e97",
  // measurementId: "G-C3YG1K9Q3K"
};
const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export { messaging };
