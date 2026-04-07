import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCRkCG4hb36VKKh2zInzB20sEG6OmP2FIs",
  authDomain: "my-portfolio-f806f.firebaseapp.com",
  databaseURL: "https://my-portfolio-f806f-default-rtdb.firebaseio.com", // ✅ Add this
  projectId: "my-portfolio-f806f",
  storageBucket: "my-portfolio-f806f.appspot.com",
  messagingSenderId: "137673493493",
  appId: "1:137673493493:web:b83b25ca0c38c280afaebc"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
