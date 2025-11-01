// Toggle password visibility
function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// Password strength meter (for signup)
const passwordField = document.getElementById("signupPassword");
const strengthMeter = document.getElementById("passwordStrength");

if (passwordField && strengthMeter) {
  passwordField.addEventListener("input", () => {
    const val = passwordField.value;
    if (val.length < 6) {
      strengthMeter.className = "strength-meter weak";
    } else if (val.match(/[A-Z]/) && val.match(/[0-9]/) && val.length >= 8) {
      strengthMeter.className = "strength-meter strong";
    } else {
      strengthMeter.className = "strength-meter medium";
    }
  });
}

// Signup Form Validation
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (!name || !email || !password || !confirm) {
      alert("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match.");
      return;
    }

    // Save user in localStorage (for demo only)
    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Signup successful! You can now log in.");
    window.location.href = "login.html";
  });
}

// Login Form Validation
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
      alert("Invalid email or password!");
      return;
    }

    alert(`Welcome back, ${storedUser.name}!`);
    window.location.href = "index.html";
  });
}
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.12.1/firebase-auth.js";

const auth = getAuth();

// --- SIGNUP ---
export function handleSignup() {
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById("signup-confirm").value;

  if (password !== confirmPassword) {
    alert("❌ Passwords do not match!");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      alert(`✅ Welcome, ${name}! Your account has been created.`);
      window.location.href = "login.html";
    })
    .catch((error) => {
      alert(`⚠️ ${error.message}`);
    });
}

// --- LOGIN ---
export function handleLogin() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("✅ Login successful!");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(`⚠️ ${error.message}`);
    });
}

// --- LOGOUT ---
export function handleLogout() {
  signOut(auth).then(() => {
    alert("👋 Logged out successfully!");
    window.location.href = "login.html";
  });
}

// --- CHECK LOGIN STATE ---
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("User logged in:", user.email);
  } else {
    console.log("No user logged in.");
  }
});
const firebaseConfig = {
  apiKey: "AIzaSyC5FH27Hyctju9-kDDAhizmAvEwTlldsOQ",
  authDomain: "ecommerce-frontend-d3acc.firebaseapp.com",
  projectId: "ecommerce-frontend-d3acc",
  storageBucket: "ecommerce-frontend-d3acc.firebasestorage.app",
  messagingSenderId: "193754044359",
  appId: "1:193754044359:web:a8adece95a3ef85578abe2",
  measurementId: "G-B5YZ8493C3"
};