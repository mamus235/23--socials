 
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  const toast = $("#toast");

  function showMessage(message) {
    if (toast) {
      toast.textContent = message;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    } else {
      alert(message);
    }
  }

  // LOGIN AND SIGNUP TEMPORARILY
  $("#loginBtn")?.addEventListener("click", () => {
    showMessage("Login feature is being connected.");
  });

  $("#signupBtn")?.addEventListener("click", () => {
    showMessage("Welcome! Registration is coming soon.");
  });

  $("#welcomeJoin")?.addEventListener("click", () => {
    showMessage("Welcome to 23 Socials!");
  });

  $("#creatorBtn")?.addEventListener("click", () => {
    showMessage("Creator tools are coming soon!");
  });

  // NAVIGATION
  $$("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      const view = button.dataset.view;

      $$(".nav-item").forEach(item => {
        item.classList.toggle("active", item.dataset.view === view);
      });

      const profile = $("#profileView");
      const main = $("main");
      const rightbar = $(".rightbar");
      const sidebar = $(".sidebar");

      if (view === "profile") {
        if (profile) profile.hidden = false;
        if (main) main.style.display = "none";
        if (rightbar) rightbar.style.display = "none";
        showMessage("Your profile");
        return;
      }

      if (profile) profile.hidden = true;
      if (main) main.style.display = "";
      if (rightbar) rightbar.style.display = "";

      if (view === "home") {
        $(".welcome")?.scrollIntoView({ behavior: "smooth" });
        showMessage("Home feed");
      } else if (view === "explore") {
        $("#searchInput")?.focus();
        showMessage("Explore 23");
      } else {
        showMessage(view.charAt(0).toUpperCase() + view.slice(1) +
          " feature is coming soon!");
      }
    });
  });

  // FOLLOW BUTTONS
  $$(".follow").forEach(button => {
    button.addEventListener("click", () => {
      const following = button.textContent.trim() === "Follow";
      button.textContent = following ? "Following" : "Follow";
      button.classList.toggle("following", following);
      showMessage(following ? "You are now following this creator!" :
        "You unfollowed this creator.");
    });
  });

  // SEARCH CREATORS AND FEED
  $("#searchInput")?.addEventListener("input", event => {
    const query = event.target.value.toLowerCase().trim();

    $$(".person, .trend, #feed article, #stories > *").forEach(item => {
      item.style.display =
        !query || item.textContent.toLowerCase().includes(query)
          ? ""
          : "none";
    });
  });

  // FEED TABS
  $$(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach(item => item.classList.remove("active"));
      tab.classList.add("active");

      $("#feedTitle").textContent =
        tab.dataset.filter === "following"
          ? "Posts from people you follow"
          : "Your feed";

      showMessage("Feed changed");
    });
  });

  // CREATE POST
  function createPost() {
    const text = prompt("What would you like to share on 23?");

    if (!text || !text.trim()) return;

    const feed = $("#feed");
    if (!feed) return;

    const post = document.createElement("article");
    post.className = "post";

    const heading = document.createElement("strong");
    heading.textContent = "You · Just now";

    const paragraph = document.createElement("p");
    paragraph.textContent = text.trim();

    const like = document.createElement("button");
    like.textContent = "♡ Like";
    like.className = "like-button";

    like.addEventListener("click", () => {
      const liked = like.classList.toggle("liked");
      like.textContent = liked ? "♥ Liked" : "♡ Like";
    });

    post.append(heading, paragraph, like);
    feed.prepend(post);

    const count = $("#postCount");
    if (count) count.textContent =
      Number(count.textContent || 0) + 1;

    showMessage("Your post has been added!");
  }

  $("#mobilePost")?.addEventListener("click", createPost);

  // EDIT PROFILE
  $("#editProfileBtn")?.addEventListener("click", () => {
    const name = prompt("Enter your display name:",
      $("#profileName")?.textContent || "Your Name");

    if (name && $("#profileName")) {
      $("#profileName").textContent = name;
    }

    const bio = prompt("Write your profile bio:",
      $("#profileBio")?.textContent || "");

    if (bio && $("#profileBio")) {
      $("#profileBio").textContent = bio;
    }

    showMessage("Profile updated on this page.");
  });

  // LOG SCRIPT STATUS
  console.log("23 Socials script loaded successfully.");
});
