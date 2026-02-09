import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDuoPMVTdDvuhzqCwRBsA7Xzd3bneN9x5A",
  authDomain: "prod1-c71b9.firebaseapp.com",
  projectId: "prod1-c71b9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// ================= CREATE INPUTS =================

export function createInputs() {
  const count = document.getElementById("count").value;
  const box = document.getElementById("photoInputs");

  box.innerHTML = "";

  for (let i = 0; i < count; i++) {
    box.innerHTML += `
      <input type="file" accept="image/*" id="img${i}">
    `;
  }
}


// ============== IMAGE → BASE64 ===================

async function toBase64(file) {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => res(reader.result);
    reader.onerror = err => rej(err);
  });
}


// ============== MAIN GENERATE ====================

export async function generate() {

  const herName = document.getElementById("herName").value.trim();
  const yourName = document.getElementById("yourName").value.trim();
  const message = document.getElementById("message").value.trim();

  const count = document.getElementById("count").value;

  // -------- VALIDATION --------

  if (!herName) {
    alert("Please enter her name 💖");
    return;
  }

  if (!yourName) {
    alert("Please enter your name 😊");
    return;
  }

  let images = [];

  for (let i = 0; i < count; i++) {
    const fileInput = document.getElementById(`img${i}`);

    if (fileInput && fileInput.files[0]) {
      const b64 = await toBase64(fileInput.files[0]);
      images.push(b64);
    }
  }

  if (images.length === 0) {
    alert("Please add at least one photo 📸");
    return;
  }

  // -------- SAVE TO FIREBASE --------

  const id = Date.now().toString();

  await setDoc(doc(db, "valentine", id), {
    herName,
    yourName,
    message,
    images
  });

  // -------- CREATE LINK --------

  const link =
    location.origin +
    location.pathname.replace("create.html", "") +
    "view.html?id=" + id;

  // -------- SHOW RESULT IN UI --------

  document.getElementById("resultBox").innerHTML = `
    <h3>Your Valentine Link is Ready 💖</h3>

    <input value="${link}" id="finalLink" readonly />

    <button onclick="copyLink()">Copy Link</button>

    <a href="${link}" target="_blank">
      <button>Open My Site</button>
    </a>

    <p style="margin-top:10px;font-size:13px">
      Send this link to ${herName} and wait for magic ✨
    </p>
  `;
}


// ============== COPY LINK =================

export function copyLink() {
  const inp = document.getElementById("finalLink");
  inp.select();
  document.execCommand("copy");

  alert("Link copied! Send it to your love 💌");
}


// ============== EXPOSE TO HTML ==============

window.createInputs = createInputs;
window.generate = generate;
window.copyLink = copyLink;
