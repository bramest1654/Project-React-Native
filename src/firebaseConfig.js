import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAHbfRsYX2Pi6stG3cGqgThrdtgrwCfGOw",
  authDomain: "anterin-app-react.firebaseapp.com",
  projectId: "anterin-app-react",
  storageBucket: "anterin-app-react.firebasestorage.app",
  messagingSenderId: "939359737888",
  appId: "1:939359737888:web:6c8eb6df234cab285ec445",
  measurementId: "G-28CN3D4YFW",
};

const app = initializeApp(firebaseConfig);

function createAuth() {
  const auth = getAuth(app);
  return auth;
}

export const auth = createAuth();
