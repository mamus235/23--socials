
/* =========================================
   23 SOCIAL - MAIN JAVASCRIPT
   Frontend + Supabase Authentication
   ========================================= */

// 1. SUPABASE CONFIGURATION
const SUPABASE_URL = "https://phtmtidkbyyfqqvykapb.supabase.co";

const SUPABASE_KEY = "sb_publishable_5wqKxLWd3dVYA39xSYxLdg_z5f17_bC";

let supabaseClient = null;
let currentUser = null;

// Initialize Supabase
if (window.supabase && window.supabase.createClient) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
} else {
  console.error("Supabase library failed to load.");
}

// 2. HELPER FUNCTIONS

function showMessage(message) {
  alert(message);
}

function getInputValue(id) {
  const input = document.getElementById(id);
  return input ? input.value.trim() : "";
}

function setButtonText(id, text) {
  const button = document.getElementById(id);
  if (button) button.textContent = text;
}

// 3. SIGN UP

async function signUpUser() {
  if (!supabaseClient) {
    showMessage("Supabase is not connected. Check your setup.");
    return;
  }

  const name = prompt("Enter your full name:");
  if (!name || !name.trim()) return;

  const username = prompt("Choose a username:");
  if (!username || !username.trim()) return;

  const email = prompt("Enter your email address:");
  if (!email || !email.trim()) return;

  const password = prompt("Create a password (minimum 6 characters):");
  if (!password || password.length < 6) {
    showMessage("Password must contain at least 6 characters.");
    return;
  }

  const { data, error } = await supabaseClient.auth.signUp({
    email: email.trim(),
    password: password,
    options: {
      data: {
        full_name: name.trim(),
        username: username.trim()
      },
      emailRedirectTo: window.location.origin
    }
  });

  if (error) {
    console.error(error);
    showMessage("Sign up failed: " + error.message);
    return;
  }

  if (data.session) {
    currentUser = data.user;
    updateLoginUI();
    showMessage("Welcome to 23 Social! Your account is ready.");
  } else {
    showMessage(
      "Account created! Check your email to confirm your account, then log in."
    );
  }
}

// 4. LOGIN

async function loginUser() {
  if (!supabaseClient) {
    showMessage("Supabase is not connected. Check your setup.");
    return;
  }

  const email = prompt("Enter your email address:");
  if (!email || !email.trim()) return;

  const password = prompt("Enter your password:");
  if (!password) return;

  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email: email.trim(),
      password: password
    });

  if (error) {
    console.error(error);
    showMessage("Login failed: " + error.message);
    return;
  }

  currentUser = data.user;
  
function updateLoginUI(user) {
  if (!loginBtn || !signupBtn) return;

  if (user) {
    loginBtn.textContent = "Log out";
    signupBtn.textContent = "My Account";

    loginBtn.onclick = logoutUser;
    signupBtn.onclick = () => {
      document.querySelector('[data-view="profile"]')?.click();
    };
  } else {
    loginBtn.textContent = "Log in";
    signupBtn.textContent = "Join 23";

    loginBtn.onclick = loginUser;
    signupBtn.onclick = signUpUser;
  }
}

// Other signup entry points
if (creatorBtn) {
  creatorBtn.onclick = signUpUser;
}

if (welcomeJoin) {
  welcomeJoin.onclick = signUpUser;
}

// Restore existing login session
async function checkUserSession() {
  try {
    const { data, error } = await supabaseClient.auth.getSession();

    if (!error) {
      updateLoginUI(data.session?.user || null);
    }
  } catch (error) {
    console.error("Session check failed:", error);
  }
}

checkUserSession();

// Update buttons when login state changes
supabaseClient.auth.onAuthStateChange((event, session) => {
  updateLoginUI(session?.user || null);
});
();

  showMessage("Welcome back to 23 Social!");
}

// 5. LOGOUT

async function logoutUser() {
  if (!supabaseClient) return;

  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    showMessage("Logout failed: " + error.message);
    return;
  }

  currentUser = null;
  updateLoginUI();

  showMessage("You have logged out successfully.");
}

// 6. UPDATE LOGIN INTERFACE

function updateLoginUI() {
  const loginButtons = document.querySelectorAll(".login-btn");
  const joinButtons = document.querySelectorAll(".join-btn");

  loginButtons.forEach(button => {
    if (currentUser) {
      button.textContent = "Logout";
      button.onclick = logoutUser;
    } else {
      button.textContent = "Log in";
      button.onclick = loginUser;
    }
  });

  joinButtons.forEach(button => {
    if (currentUser) {
      button.textContent = "My Account";
      button.onclick = showProfile;
    } else {
      button.textContent = "Join 23";
      button.onclick = signUpUser;
    }
  });
}

// 7. CHECK EXISTING SESSION

async function checkUserSession() {
  if (!supabaseClient) return;

  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error("Session error:", error.message);
    return;
  }

  currentUser = data.session
    ? data.session.user
    : null;

  updateLoginUI();
}

// 8. PROFILE

function showProfile() {
  if (!currentUser) {
    showMessage("Please log in to view your profile.");
    return;
  }

  const name =
    currentUser.user_metadata.full_name ||
    currentUser.email;

  showMessage(
    "Welcome to your 23 Social profile, " + name + "!"
  );
}

// 9. LIKE BUTTONS

function setupLikeButtons() {
  const buttons = document.querySelectorAll(".like-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("liked");

      if (button.classList.contains("liked")) {
        button.textContent = "❤️ Liked";
      } else {
        button.textContent = "♡ Like";
      }
    });
  });
}

// 10. FOLLOW BUTTONS

function setupFollowButtons() {
  const buttons = document.querySelectorAll(".follow-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      if (button.classList.contains("following")) {
        button.classList.remove("following");
        button.textContent = "＋ Follow";
      } else {
        button.classList.add("following");
        button.textContent = "✓ Following";
      }
    });
  });
}

// 11. SEARCH

function setupSearch() {
  const searchInputs = document.querySelectorAll(
    "#searchInput, .search-input"
  );

  searchInputs.forEach(input => {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        performSearch(input.value);
      }
    });
  });
}

function performSearch(query) {
  const searchTerm = query.trim().toLowerCase();

  if (!searchTerm) {
    showMessage("Type something to search for.");
    return;
  }

  const posts = document.querySelectorAll(
    ".post, .feed-card, .content-card"
  );

  let found = 0;

  posts.forEach(post => {
    const text = post.textContent.toLowerCase();

    if (text.includes(searchTerm)) {
      post.style.display = "";
      found++;
    } else {
      post.style.display = "none";
    }
  });

  showMessage(
    found + " matching post(s) found for: " + query
  );
}

// 12. NAVIGATION

function setupNavigation() {
  const links = document.querySelectorAll(
    ".nav-link, .sidebar a, .mobile-nav a"
  );

  links.forEach(link => {
    link.addEventListener("click", event => {
      const target = link.getAttribute("href");

      if (target && target.startsWith("#")) {
        const section = document.querySelector(target);

        if (section) {
          event.preventDefault();

          section.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }

      links.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });
}

// 13. JOIN / CREATOR BUTTONS

function setupCreatorButtons() {
  const buttons = document.querySelectorAll(
    ".creator-btn, #creatorBtn"
  );

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      if (!currentUser) {
        showMessage("Join 23 or log in first to become a creator.");
        signUpUser();
        return;
      }

      showMessage(
        "Welcome to Creator Mode! Creator tools will be added next."
      );
    });
  });
}

// 14. WELCOME JOIN BUTTON

function setupWelcomeButtons() {
  const buttons = document.querySelectorAll(
    "#welcomeJoin, .welcome-join"
  );

  buttons.forEach(button => {
    button.addEventListener("click", signUpUser);
  });
}

// 15. INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", async () => {
  setupLikeButtons();
  setupFollowButtons();
  setupSearch();
  setupNavigation();
  setupCreatorButtons();
  setupWelcomeButtons();

  await checkUserSession();

  console.log("Welcome to 23 Social!");
});

// 16. AUTH STATE LISTENER

if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange(
    (event, session) => {
      currentUser = session ? session.user : null;
      updateLoginUI();

      console.log("Authentication event:", event);
    }
  );
}

/* 23 SOCIAL PROFILE SCREEN */

const profileView = document.getElementById("profileView");
const profileName = document.getElementById("profileName");
const profileUsername = document.getElementById("profileUsername");
const profileBio = document.getElementById("profileBio");
const profileAvatar = document.getElementById("profileAvatar");
const editProfileBtn = document.getElementById("editProfileBtn");

function openProfileView() {
  document.querySelectorAll("main > section").forEach(section => {
    if (section.id !== "profileView") {
      section.hidden = true;
    }
  });

  if (profileView) {
    profileView.hidden = false;
  }

  loadMyProfile();
}

function returnHomeView() {
  document.querySelectorAll("main > section").forEach(section => {
    section.hidden = section.id === "profileView";
  });
}

async function loadMyProfile() {
  if (!window.supabase || !window.supabase.createClient) {
    profileName.textContent = "23 Social Member";
    profileUsername.textContent = "@Godsid235";
    profileBio.textContent = "Welcome to 23 Socials!";
    profileAvatar.textContent = "23";
    return;
  }

  try {
    const { data: sessionData } =
      await supabaseClient.auth.getSession();

    const user = sessionData.session?.user;

    if (!user) {
      profileName.textContent = "Godsid235";
      profileUsername.textContent = "@Godsid235";
      profileBio.textContent =
        "Welcome to 23 Socials! Sign in later to load your account profile.";
      profileAvatar.textContent = "23";
      return;
    }

    const { data, error } = await supabaseClient
      .from("profiles")
      .select("username, full_name, bio, avatar_url")
      .eq("id", user.id)
      .maybeSingle();

    if (error) throw error;

    profileName.textContent =
      data?.full_name || user.email || "23 Social Member";

    profileUsername.textContent =
      "@" + (data?.username || "member");

    profileBio.textContent =
      data?.bio || "Welcome to 23 Socials!";

    profileAvatar.textContent =
      data?.full_name?.charAt(0)?.toUpperCase() || "23";

    if (data?.avatar_url) {
      profileAvatar.style.backgroundImage =
        `url("${data.avatar_url}")`;
      profileAvatar.style.backgroundSize = "cover";
      profileAvatar.style.backgroundPosition = "center";
      profileAvatar.textContent = "";
    }

  } catch (error) {
    console.error("Profile loading error:", error);
    profileBio.textContent =
      "Could not load profile. Please try again later.";
  }
}

if (editProfileBtn) {
  editProfileBtn.addEventListener("click", async () => {
    const { data } = await supabaseClient.auth.getSession();

    if (!data.session) {
      showMessage("Profile editing will be available after login is fixed.");
      return;
    }

    const currentName = profileName.textContent;
    const currentBio = profileBio.textContent;

    const newName = prompt("Enter your display name:", currentName);
    if (newName === null) return;

    const newBio = prompt("Write your profile bio:", currentBio);
    if (newBio === null) return;

    const { error } = await supabaseClient
      .from("profiles")
      .update({
        full_name: newName.trim(),
        bio: newBio.trim()
      })
      .eq("id", data.session.user.id);

    if (error) {
      showMessage("Could not save profile: " + error.message);
      return;
    }

    showMessage("Profile updated successfully!");
    loadMyProfile();
  });
}

/* PROFILE NAVIGATION */
document.querySelectorAll('[data-view="profile"]').forEach(button => {
  button.addEventListener("click", openProfileView);
});

document.querySelectorAll('[data-view="home"]').forEach(button => {
  button.addEventListener("click", returnHomeView);
});



