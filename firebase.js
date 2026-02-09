import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getFirestore
} from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  getStorage
} from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";


// ⚠️ YOU WILL REPLACE THIS WITH YOUR DETAILS
const firebaseConfig = {
  apiKey: "AIzaSyDuoPMVTdDvuhzqCwRBsA7Xzd3bneN9x5A",
  authDomain: "Yprod1-c71b9.firebaseapp.com",
  projectId: "prod1-c71b9",
  storageBucket: "prod1-c71b9.firebasestorage.app",
};

export const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const storage = getStorage(app);
