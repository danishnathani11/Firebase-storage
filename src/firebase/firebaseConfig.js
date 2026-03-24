
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDYq1DOWSoFkWd2zr4JE3LnUHVSf20ekBU",
  authDomain: "storage-bfb7d.firebaseapp.com",
  projectId: "storage-bfb7d",
  storageBucket: "storage-bfb7d.firebasestorage.app",
  messagingSenderId: "715731366819",
  appId: "1:715731366819:web:37c4314e2fe31bc4536016",
  databaseURL: "https://storage-bfb7d-default-rtdb.asia-southeast1.firebasedatabase.app"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);

export const storage = getStorage(app);

