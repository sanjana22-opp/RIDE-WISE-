import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCTFa_KtVwKd03CuasoDGESx7--569kOQY",
  authDomain: "ridewise-6afd5.firebaseapp.com",
  projectId: "ridewise-6afd5",
  storageBucket: "ridewise-6afd5.appspot.com",
  messagingSenderId: "232233806850",
  appId: "1:232233806850:web:edbfc7f2e88a52cd54cb1b",
  measurementId: "G-545WW7MNBQ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();


const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');


loginBtn?.addEventListener('click', () => {
  signInWithPopup(auth, provider)
    .then(result => {
      alert(`Welcome ${result.user.displayName}`);
    })
    .catch(error => {
      alert(error.message);
    });
});

// Sign out
logoutBtn?.addEventListener('click', () => {
  signOut(auth).then(() => {
    alert("Signed out");
    window.location.reload();
  });
});


onAuthStateChanged(auth, (user) => {
  if (user) {
    loginBtn.style.display = 'none';
    logoutBtn.style.display = 'inline-block';
  } else {
    loginBtn.style.display = 'inline-block';
    logoutBtn.style.display = 'none';
  }
});
