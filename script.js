 
/* =========================================
   23 SOCIALS
   Supabase Authentication + Frontend
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict"; 

  // SUPABASE CONFIGURATION
  const SUPABASE_URL =
    "https://phtmtidkbyyfqqvykapb.supabase.co";

  const SUPABASE_KEY =
    "sb_publishable_5wqKxLWd3dVYA39xSYxLdg_z5f17_bC";

  if (!window.supabase) {
    alert("Supabase could not load. Check your internet connection.");
    return;
  }

  const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);

  const loginBtn = $("#loginBtn");
  const signupBtn = $("#signupBtn");
  const welcomeJoin = $("#welcomeJoin");
  const creatorBtn = $("#creatorBtn");
  const toast = $("#toast");

  let currentUser = null;
  let authMode = "login";

  // NOTIFICATIONS
  function notify(message) {
    if (!toast) {
      alert(message);
      return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(notify.timer);

    notify.timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  // CREATE AUTHENTICATION WINDOW
  const modal = document.createElement("div");

  modal.id = "authModal";

  modal.innerHTML = `
    <div class="auth-backdrop"></div>

    <div class="auth-box" role="dialog"
         aria-modal="true" aria-labelledby="authTitle">

      <button type="button" class="auth-close"
              aria-label="Close">&times;</button>

      <div class="auth-logo">23<span>.</span></div>

      <h2 id="authTitle">Welcome back</h2>

      <p id="authDescription">
        Log in to continue to 23 Socials.
      </p>

      <form id="authForm">

        <div id="signupFields" hidden>
          <label for="fullName">Full name</label>
          <input id="fullName" type="text"
                 placeholder="Your full name">

          <label for="username">Username</label>
          <input id="username" type="text"
                 placeholder="Choose a username">
        </div>

        <label for="authEmail">Email address</label>
        <input id="authEmail" type="email"
               placeholder="Enter your email"
               autocomplete="email" required>

        <label for="authPassword">Password</label>

        <div class="password-wrap">
          <input id="authPassword" type="password"
                 placeholder="Enter your password"
                 autocomplete="current-password"
                 minlength="6" required>

          <button type="button" id="togglePassword">
            Show
          </button>
        </div>

        <button type="submit" id="authSubmit">
          Log in
        </button>

        <p id="authMessage" role="status"></p>
      </form>

      <p class="auth-switch">
        <span id="authSwitchText">New to 23?</span>
        <button type="button" id="authSwitch">
          Create account
        </button>
      </p>

    </div>
  `;

  document.body.appendChild(modal);

  // AUTH WINDOW STYLES
  const style = document.createElement("style");

  style.textContent = `
    #authModal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 100000;
      font-family: Arial, sans-serif;
    }

    #authModal.open {
      display: grid;
      place-items: center;
    }

    .auth-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0,0,0,.65);
    }

    .auth-box {
      position: relative;
      z-index: 1;
      background: white;
      color: #17251d;
      width: calc(100% - 36px);
      max-width: 420px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 28px;
      border-radius: 20px;
      box-shadow: 0 15px 60px rgba(0,0,0,.2);
    }

    .auth-logo {
      color: #079447;
      font-size: 36px;
      font-weight: 900;
      margin-bottom: 12px;
    }

    .auth-logo span {
      color: #17251d;
    }

    .auth-box h2 {
      margin: 0 0 8px;
    }

    .auth-box p {
      color: #69746d;
      line-height: 1.5;
    }

    .auth-box label {
      display: block;
      margin: 15px 0 7px;
      font-size: 14px;
      font-weight: 600;
    }

    .auth-box input {
      box-sizing: border-box;
      width: 100%;
      padding: 13px;
      border: 1px solid #dce5df;
      border-radius: 10px;
      font-size: 16px;
      background: white;
      color: #17251d;
    }

    .password-wrap {
      display: flex;
      gap: 7px;
    }

    .password-wrap input {
      flex: 1;
      min-width: 0;
    }

    #togglePassword {
      border: 0;
      background: #eef7f1;
      color: #087b3c;
      border-radius: 9px;
      padding: 0 12px;
    }

    #authSubmit {
      width: 100%;
      padding: 14px;
      border: 0;
      border-radius: 10px;
      background: #079447;
      color: white;
      font-weight: bold;
      font-size: 16px;
      margin-top: 22px;
    }

    #authSubmit:disabled {
      opacity: .6;
    }

    .auth-close {
      position: absolute;
      top: 12px;
      right: 15px;
      border: 0;
      background: none;
      font-size: 27px;
      color: #526057;
    }

    .auth-switch {
      text-align: center;
      margin-top: 20px;
    }

    #authSwitch {
      border: 0;
      background: none;
      color: #079447;
      font-weight: bold;
    }

    #authMessage {
      font-size: 14px;
      overflow-wrap: anywhere;
    }

    #authMessage.error {
      color: #c62828;
    }

    #authMessage.success {
      color: #087b3c;
    }
  `;

  document.head.appendChild(style);

  const authForm = $("#authForm");
  const authMessage = $("#authMessage");
  const authSubmit = $("#authSubmit");

  // OPEN AND CLOSE AUTH WINDOW
  function openAuth(mode) {
    authMode = mode;
    authMessage.textContent = "";
    authMessage.className = "";

    $("#authForm").reset();

    const signup = mode === "signup";

    $("#authTitle").textContent =
      signup ? "Create your 23 account" : "Welcome back";

    $("#authDescription").textContent =
      signup
        ? "Join the 23 Socials community."
        : "Log in to continue to 23 Socials.";

    $("#signupFields").hidden = !signup;

    $("#fullName").required = signup;
    $("#username").required = signup;

    $("#authPassword").autocomplete =
      signup ? "new-password" : "current-password";

    authSubmit.textContent =
      signup ? "Create account" : "Log in";

    $("#authSwitchText").textContent =
      signup ? "Already have an account?" : "New to 23?";

    $("#authSwitch").textContent =
      signup ? "Log in" : "Create account";

    modal.classList.add("open");
  }

  function closeAuth() {
    modal.classList.remove("open");
  }

  loginBtn?.addEventListener("click", () => {
    if (currentUser) {
      logoutUser();
    } else {
      openAuth("login");
    }
  });

  [signupBtn, welcomeJoin, creatorBtn].forEach(button => {
    button?.addEventListener("click", () => openAuth("signup"));
  });

  $(".auth-close").addEventListener("click", closeAuth);

  $(".auth-backdrop").addEventListener("click", closeAuth);

  $("#authSwitch").addEventListener("click", () => {
    openAuth(authMode === "login" ? "signup" : "login");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeAuth();
  });

  // SHOW OR HIDE PASSWORD
  $("#togglePassword").addEventListener("click", () => {
    const password = $("#authPassword");
    const visible = password.type === "password";

    password.type = visible ? "text" : "password";
    $("#togglePassword").textContent =
      visible ? "Hide" : "Show";
  });

  // AUTHENTICATION
  authForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = $("#authEmail").value.trim();
    const password = $("#authPassword").value;

    authMessage.textContent = "";
    authMessage.className = "";

    authSubmit.disabled = true;
    authSubmit.textContent = "Please wait...";

    try {
      let result;

      if (authMode === "signup") {
        const fullName = $("#fullName").value.trim();
        const username = $("#username").value
          .trim()
          .toLowerCase()
          .replace(/^@/, "");

        if (!fullName || !username) {
          throw new Error("Please enter your name and username.");
        }

        if (!/^[a-z0-9_]{3,20}$/.test(username)) {
          throw new Error(
            "Username must be 3–20 characters using letters, numbers or underscores."
          );
        }

        result = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin +
              window.location.pathname,
            data: {
              full_name: fullName,
              username: username,
              bio: "Welcome to 23 Socials!"
            }
          }
        });

        if (result.error) throw result.error;

        if (result.data.session) {
          currentUser = result.data.user;
          updateAuthUI(currentUser);
          closeAuth();
          notify("Welcome to 23 Socials!");
        } else {
          authMessage.textContent =
            "Account created! Check your email to confirm your account before logging in.";
          authMessage.className = "success";
        }

      } else {
        result = await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

        if (result.error) throw result.error;

        currentUser = result.data.user;
        updateAuthUI(currentUser);
        closeAuth();
        notify("Welcome back to 23 Socials!");
      }

    } catch (error) {
      console.error("Authentication error:", error);

      authMessage.textContent =
        error.message || "Something went wrong. Please try again.";

      authMessage.className = "error";

    } finally {
      authSubmit.disabled = false;
      authSubmit.textContent =
        authMode === "signup" ? "Create account" : "Log in";
    }
  });

  // UPDATE USER INTERFACE
  function updateAuthUI(user) {
    currentUser = user || null;

    if (loginBtn) {
      loginBtn.textContent = user ? "Log out" : "Log in";
    }

    if (signupBtn) {
      signupBtn.textContent = user ? "My Account" : "Join 23";
    }

    if (user) {
      const emailName = user.email
        ? user.email.split("@")[0]
        : "Member";

      const fullName =
        user.user_metadata?.full_name || emailName;

      const username =
        user.user_metadata?.username || emailName;

      if ($("#profileName")) {
        $("#profileName").textContent = fullName;
      }

      if ($("#profileUsername")) {
        $("#profileUsername").textContent = "@" + username;
      }

      if ($("#profileAvatar")) {
        $("#profileAvatar").textContent =
          fullName.charAt(0).toUpperCase();
      }
    }
  }

  // LOG OUT
  async function logoutUser() {
    try {
      const { error } = await supabaseClient.auth.signOut();

      if (error) throw error;

      currentUser = null;
      updateAuthUI(null);
      notify("You have logged out.");

    } catch (error) {
      notify(error.message || "Could not log out.");
    }
  }

  // RESTORE EXISTING SESSION
  async function restoreSession() {
    try {
      const { data, error } =
        await supabaseClient.auth.getSession();

      if (error) throw error;

      if (data.session) {
        updateAuthUI(data.session.user);
      }
    } catch (error) {
      console.error("Session error:", error);
    }
  }

  restoreSession();

  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (session?.user) {
      updateAuthUI(session.user);
    } else if (event === "SIGNED_OUT") {
      updateAuthUI(null);
    }
  });

  // PROFILE NAVIGATION
  $$("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      const view = button.dataset.view;
      const profile = $("#profileView");
      const main = $("main");
      const rightbar = $(".rightbar");

      if (view === "profile") {
        if (!currentUser) {
          openAuth("login");
          notify("Log in to view your profile.");
          return;
        }

        if (profile) profile.hidden = false;
        if (main) main.style.display = "none";
        if (rightbar) rightbar.style.display = "none";

      } else {
        if (profile) profile.hidden = true;
        if (main) main.style.display = "";
        if (rightbar) rightbar.style.display = "";

        if (view !== "home") {
          notify(view.charAt(0).toUpperCase() +
            view.slice(1) + " is coming soon.");
        }
      }

      $$(".nav-item").forEach(item => {
        item.classList.toggle(
          "active",
          item.dataset.view === view
        );
      });
    });
  });

  // FOLLOW BUTTONS
  document.addEventListener("click", event => {
    const button = event.target.closest(".follow");
    if (!button) return;

    const following = button.textContent.trim() === "Follow";

    button.textContent = following ? "Following" : "Follow";
    button.classList.toggle("following", following);

    notify(following ? "Following creator!" : "Unfollowed creator.");
  });

  // LIKE BUTTONS
  document.addEventListener("click", event => {
    const button = event.target.closest(
      ".like-btn, .like-button"
    );

    if (!button) return;

    const liked = button.classList.toggle("liked");
    button.textContent = liked ? "♥ Liked" : "♡ Like";
  });

  // SEARCH
  $("#searchInput")?.addEventListener("input", event => {
    const query = event.target.value.toLowerCase().trim();

    $$(".post, .person, .trend").forEach(item => {
      item.style.display =
        !query || item.textContent.toLowerCase().includes(query)
          ? ""
          : "none";
    });
  });

  // FEED TABS
  $$(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach(item =>
        item.classList.remove("active")
      );

      tab.classList.add("active");

      if ($("#feedTitle")) {
        $("#feedTitle").textContent =
          tab.dataset.filter === "following"
            ? "Posts from people you follow"
            : "Your feed";
      }
    });
  });

  // CREATE POST
  $("#mobilePost")?.addEventListener("click", () => {
    if (!currentUser) {
      openAuth("login");
      notify("Log in to create a post.");
      return;
    }

    const content = prompt("What would you like to share?");

    if (!content?.trim()) return;

    const post = document.createElement("article");
    post.className = "post";

    const author = document.createElement("strong");
    author.textContent =
      currentUser.user_metadata?.full_name || "You";

    const paragraph = document.createElement("p");
    paragraph.textContent = content.trim();

    post.append(author, paragraph);

    $("#feed")?.prepend(post);

    notify("Post added to this page.");
  });

  console.log("23 Socials loaded.");
  console.log("Supabase authentication is ready.");
});
