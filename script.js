 
/* ========================================
   23 SOCIALS - FRONTEND INTERACTIONS
   Your world. Your people. Your story.
======================================== */

document.addEventListener("DOMContentLoaded", function () {
  console.log("23 Socials JavaScript loaded successfully!");

  // Show simple messages
  function notify(message) {
    let box = document.getElementById("notice23");

    if (!box) {
      box = document.createElement("div");
      box.id = "notice23";

      box.style.position = "fixed";
      box.style.bottom = "85px";
      box.style.left = "50%";
      box.style.transform = "translateX(-50%)";
      box.style.background = "#123c2b";
      box.style.color = "#ffffff";
      box.style.padding = "14px 20px";
      box.style.borderRadius = "12px";
      box.style.zIndex = "99999";
      box.style.maxWidth = "90%";
      box.style.textAlign = "center";
      box.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";

      document.body.appendChild(box);
    }

    box.textContent = message;
    box.style.display = "block";

    clearTimeout(box.hideTimer);

    box.hideTimer = setTimeout(function () {
      box.style.display = "none";
    }, 3000);
  }

  // Login and registration placeholders
  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      "#loginBtn, #signupBtn, #welcomeJoin, .login-btn, .signup-btn"
    );

    if (!button) return;

    event.preventDefault();

    notify("Login and account registration are coming soon!");
  });

  // Search
  const searchInputs = document.querySelectorAll(
    'input[type="search"], #searchInput, .search-input'
  );

  searchInputs.forEach(function (input) {
    input.addEventListener("input", function () {
      const searchText = input.value.trim().toLowerCase();

      const items = document.querySelectorAll(
        ".post, .feed-card, .creator-card, .product-card, .story, article"
      );

      items.forEach(function (item) {
        const content = item.textContent.toLowerCase();

        item.style.display =
          !searchText || content.includes(searchText)
            ? ""
            : "none";
      });
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        notify("Search results updated!");
      }
    });
  });

  // Likes and follows
  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      ".like-btn, .like-button, [data-action='like']"
    );

    if (!button) return;

    event.preventDefault();

    const liked = button.classList.toggle("liked");

    button.style.color = liked ? "#16a34a" : "";

    if (button.tagName === "BUTTON") {
      button.setAttribute("aria-pressed", liked ? "true" : "false");
    }

    notify(liked ? "You liked this post ❤️" : "Like removed");
  });

  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      ".follow-btn, .follow-button, [data-action='follow']"
    );

    if (!button) return;

    event.preventDefault();

    const following = button.classList.toggle("following");

    button.textContent = following ? "Following" : "Follow";

    notify(following ? "You are now following this creator!" : "Unfollowed");
  });

  // Navigation
  document.addEventListener("click", function (event) {
    const link = event.target.closest(
      ".nav-link, .sidebar a, .bottom-nav a, [data-page]"
    );

    if (!link) return;

    const page = (
      link.dataset.page ||
      link.textContent ||
      link.getAttribute("href") ||
      ""
    ).trim().toLowerCase();

    const sections = document.querySelectorAll(
      "[data-section], .page-section"
    );

    let found = false;

    sections.forEach(function (section) {
      const name = (
        section.dataset.section ||
        section.id ||
        ""
      ).toLowerCase();

      if (
        name &&
        (name.includes(page) || page.includes(name))
      ) {
        section.style.display = "";
        found = true;
      } else if (name) {
        section.style.display = "none";
      }
    });

    if (found) {
      event.preventDefault();
      notify("Page opened: " + page);
    }
  });

  // Create post
  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      "#createBtn, #createPostBtn, .create-post-btn, [data-action='create']"
    );

    if (!button) return;

    event.preventDefault();

    const postText = prompt("What's happening on 23 Socials?");

    if (!postText || !postText.trim()) return;

    const feed = document.querySelector(
      "#feed, .feed, .posts, .timeline"
    );

    if (!feed) {
      notify("Post composer works, but your feed container needs connecting.");
      return;
    }

    const post = document.createElement("article");

    post.className = "post";

    const text = document.createElement("p");
    text.textContent = postText.trim();

    const author = document.createElement("strong");
    author.textContent = "You · Just now";

    post.appendChild(author);
    post.appendChild(text);

    feed.prepend(post);

    notify("Your post has been added to the feed!");
  });

  // Shorts and Live placeholders
  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      "[data-action='shorts'], [data-action='live'], .shorts-btn, .live-btn"
    );

    if (!button) return;

    event.preventDefault();

    notify("This feature is coming soon to 23 Socials!");
  });

  // Shop placeholder
  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      ".shop-btn, [data-action='shop']"
    );

    if (!button) return;

    event.preventDefault();

    notify("Welcome to 23 Shop! Marketplace features are coming soon.");
  });

  // Message placeholder
  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      ".message-btn, [data-action='message']"
    );

    if (!button) return;

    event.preventDefault();

    notify("Messaging will be available soon!");
  });

  // Profile placeholder
  document.addEventListener("click", function (event) {
    const button = event.target.closest(
      ".profile-btn, [data-action='profile']"
    );

    if (!button) return;

    event.preventDefault();

    notify("Your 23 Socials profile is coming together!");
  });

  // Make sure the script loaded
  console.log("23 Socials is ready!");
});
