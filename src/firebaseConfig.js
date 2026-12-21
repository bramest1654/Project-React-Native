import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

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
  const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
  return auth;
}

export const auth = createAuth();
