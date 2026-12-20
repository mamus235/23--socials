
/* ======================================
   23 SOCIAL — AUTHENTICATION & INTERACTIONS
   Your world. Your people. Your story.
====================================== */

// SUPABASE CONFIGURATION
const const SUPABASE_URL = "https://phtmtidkbyyfqqvykapb.supabase.co";";
const SUPABASE_KEY = "sb_publishable_5wqKxLWd3dVYA39xSYxLdg_z5f17_bC";

// CREATE SUPABASE CLIENT
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// ELEMENTS
const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");
const creatorBtn = document.getElementById("creatorBtn");
const welcomeJoin = document.getElementById("welcomeJoin");
const toast = document.getElementById("toast");

// SHOW MESSAGE
function showMessage(message) {
  if (toast) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  } else {
    alert(message);
  }
}

// SIGN UP
async function signUpUser() {
  const email = prompt("Enter your email address:");
  if (!email) return;

  const password = prompt("Create a password (minimum 6 characters):");
  if (!password) return;

  if (password.length < 6) {
    showMessage("Password must be at least 6 characters.");
    return;
  }

  try {
    showMessage("Creating your 23 account...");

    const { data, error } = await supabaseClient.auth.signUp({
      email: email.trim(),
      password: password,
      options: {
        emailRedirectTo: window.location.origin + window.location.pathname
      }
    });

    if (error) {
      showMessage(error.message);
      return;
    }

    if (data.session) {
      showMessage("Welcome to 23 Social! Your account is ready.");
    } else {
      showMessage("Account created! Check your email to confirm your account.");
    }

  } catch (error) {
    console.error("Signup error:", error);
    showMessage("Signup failed. Check your internet connection.");
  }
}

// LOGIN
async function loginUser() {
  const email = prompt("Enter your registered email:");
  if (!email) return;

  const password = prompt("Enter your password:");
  if (!password) return;

  try {
    showMessage("Logging you in...");

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: email.trim(),
      password: password
    });

    if (error) {
      showMessage(error.message);
      return;
    }

    showMessage("Welcome back to 23 Social!");

    updateLoginUI(data.user);

  } catch (error) {
    console.error("Login error:", error);
    showMessage("Login failed. Check your internet connection.");
  }
}

// UPDATE LOGIN BUTTONS
function updateLoginUI(user) {
  if (user && loginBtn) {
    loginBtn.textContent = "Log out";
    loginBtn.onclick = logoutUser;
  }

  if (user && signupBtn) {
    signupBtn.textContent = "My Account";
    signupBtn.onclick = () => {
      showMessage("You are signed in to 23 Social!");
    };
  }
}

// LOGOUT
async function logoutUser() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    showMessage(error.message);
    return;
  }

  showMessage("You have logged out.");

  if (loginBtn) {
    loginBtn.textContent = "Log in";
    loginBtn.onclick = loginUser;
  }

  if (signupBtn) {
    signupBtn.textContent = "Join 23";
    signupBtn.onclick = signUpUser;
  }
}

// BUTTON EVENTS
if (signupBtn) {
  signupBtn.addEventListener("click", signUpUser);
}

if (loginBtn) {
  loginBtn.addEventListener("click", loginUser);
}

if (creatorBtn) {
  creatorBtn.addEventListener("click", signUpUser);
}

if (welcomeJoin) {
  welcomeJoin.addEventListener("click", signUpUser);
}

// CHECK EXISTING SESSION
async function checkUserSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (!error && data.session) {
    updateLoginUI(data.session.user);
  }
}

checkUserSession();

// AUTH STATE CHANGES
supabaseClient.auth.onAuthStateChange((event, session) => {
  if (session) {
    updateLoginUI(session.user);
  }
});

// LIKE BUTTONS
document.addEventListener("click", function (event) {
  const likeButton = event.target.closest(".like-btn");

  if (likeButton) {
    likeButton.classList.toggle("liked");

    if (likeButton.classList.contains("liked")) {
      likeButton.textContent = "♥ Liked";
    } else {
      likeButton.textContent = "♡ Like";
    }
  }
});

// FOLLOW BUTTONS
document.addEventListener("click", function (event) {
  const followButton = event.target.closest(".follow");

  if (followButton) {
    if (followButton.textContent.trim() === "Follow") {
      followButton.textContent = "Following";
      followButton.classList.add("following");
    } else {
      followButton.textContent = "Follow";
      followButton.classList.remove("following");
    }
  }
});

// SEARCH
const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    document.querySelectorAll(".post, .person, .trend").forEach(item => {
      const text = item.textContent.toLowerCase();

      item.style.display = text.includes(searchText)
        ? ""
        : "none";
    });
  });
}

// NAVIGATION DEMO
document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", function () {
    const view = this.dataset.view;

    showMessage(view.charAt(0).toUpperCase() + view.slice(1) + " section selected.");
  });
});

// STARTUP MESSAGE
console.log("23 Social loaded successfully.");
console.log("Supabase authentication initialized.");

