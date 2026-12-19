
const SUPABASE_URL = "https://phtmtidkbyyfqqykapb.supabase.co";

// Paste your Supabase Publishable key below
const SUPABASE_KEY = "sb_publishable_5wqKxLWd3dVYA39xSYxLdg_z5f17_bC";

const supabase = "sb_publishable_5wqKxLWd3dVYA39xSYxLdg_z5f17_bC";
  SUPABASE_URL,
  SUPABASE_KEY
);

// Sign up
document.getElementById("signupBtn").addEventListener("click", async () => {
  const email = prompt("Enter your email:");
  if (!email) return;

  const password = prompt("Create a password (at least 6 characters):");
  if (!password) return;

  const { data, error } = await supabase.auth.signUp({
    email,
    password
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert("Welcome to 23! Check your email to confirm your account.");
});

// Login
document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = prompt("Enter your email:");
  if (!email) return;

  const password = prompt("Enter your password:");
  if (!password) return;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert("Welcome back to 23 Social!");
});

console.log("23 Social connected to Supabase!");

