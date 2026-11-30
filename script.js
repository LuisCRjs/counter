import {initializeApp} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js"
import {getDatabase, ref} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js"
const firebaseConfig = {

  apiKey: "AIzaSyC9HjcPEOoefulfpPemJROvoafFHP01DoA",

  authDomain: "counter-2ceb0.firebaseapp.com",

  databaseURL: "https://counter-2ceb0-default-rtdb.firebaseio.com",

  projectId: "counter-2ceb0",

  storageBucket: "counter-2ceb0.firebasestorage.app",

  messagingSenderId: "537013364435",

  appId: "1:537013364435:web:84406a6c4a36fa818b9626",

  measurementId: "G-NX1KV7CDSM"

};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app)
const countRef = ref(db, 'count')

console.log('conectado: ', countRef.toString());

const output = document.querySelector('#count');
const btn = document.querySelector('#btn');

let count = Number(localStorage.getItem('count')) || 0;
output.textContent = count;

btn.addEventListener('click', () => {
    count++;
    output.textContent = count;
    localStorage.setItem('count', count);
});