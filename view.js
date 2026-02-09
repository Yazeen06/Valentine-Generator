import { db } from "./firebase.js";

import { getDoc, doc } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

async function load() {

  const id =
    new URLSearchParams(location.search)
      .get("id");

  if (!id) return;

  const snap =
    await getDoc(doc(db, "valentines", id));

  if (snap.exists()) {

    window.setSiteData(
      snap.data()
    );
  }
}

load();
