import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {initializeApp} from 'firebase/app';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCFPoDceYHnwyva5TBj3CIM87JgYD0VSnA",
  authDomain: "short-url-c6245.firebaseapp.com",
  projectId: "short-url-c6245",
  storageBucket: "short-url-c6245.firebasestorage.app",
  messagingSenderId: "1081250978612",
  appId: "1:1081250978612:web:9d1c1b0fe4401b7bbea361",
  measurementId: "G-TB67SBBLLR"
};

// Initialize Firebase
initializeApp(firebaseConfig);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <App />
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
