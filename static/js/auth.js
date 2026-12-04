// LANDING PAGE + LOG IN + CREATE ACCOUNT (Supabase).

// ---------- LOG IN + CREATE ACCOUNT (Supabase) ----------
async function start() {
  const config = await (await fetch("/api/config")).json();
  sb = supabase.createClient(config.url, config.anonKey);
  if (config.iceServers) ICE_SERVERS = config.iceServers; // with a TURN server, if one is set up

  // Runs whenever login state changes: page load, log in, log out, token refresh
  sb.auth.onAuthStateChange((event, session) => {
    token = session ? session.access_token : null;
    if (session && !loggedIn && !registering) {
      enterApp();
    } else if (session && event === "TOKEN_REFRESHED") {
      sayHello(); // the login token changes every hour: give the server the new one
    } else if (!session) {
      loggedIn = false;
      showScreen("landingScreen"); // visitors start on the landing page
    }
  });
}

// LANDING PAGE buttons (there are several of each, so we use classes instead of ids)
document.querySelectorAll(".to-login").forEach(button => (button.onclick = () => showScreen("loginScreen")));
document.querySelectorAll(".to-register").forEach(button => (button.onclick = () => showScreen("registerScreen")));
document.querySelectorAll(".to-landing").forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    showScreen("landingScreen");
  };
});
el("howItWorksBtn").onclick = () => el("howItWorks").scrollIntoView({ behavior: "smooth" });

// The scrolling belt of everyday phrases, in English and Japanese.
// It holds the list TWICE in a row and slides left by exactly one list, then starts
// over: because the second copy is identical, the jump back is invisible. One copy
// must be wider than the screen, or there's an empty gap: that's why the list is long.
const GREETINGS = [
  "Hello", "こんにちは", "Nice to meet you", "はじめまして", "How are you?", "元気？",
  "Thank you", "ありがとう", "Good morning", "おはよう", "Let's talk", "話そう",
  "Really?", "本当？", "Me too!", "私も！", "Sounds good", "いいね",
  "Delicious!", "おいしい！", "Let's be friends", "友達になろう", "Good night", "おやすみ",
  "See you!", "またね",
];
[...GREETINGS, ...GREETINGS].forEach(word => {
  const span = document.createElement("span");
  span.textContent = word;
  el("marqueeTrack").appendChild(span);
});

el("toRegister").onclick = event => {
  event.preventDefault(); // it's a link: don't jump to "#"
  showScreen("registerScreen");
};
el("toLogin").onclick = event => {
  event.preventDefault();
  showScreen("loginScreen");
};

el("loginForm").onsubmit = async event => {
  event.preventDefault();
  el("loginStatus").textContent = "Logging in...";
  const { error } = await sb.auth.signInWithPassword({
    email: el("loginEmail").value,
    password: el("loginPassword").value,
  });
  el("loginStatus").textContent = error ? error.message : "";
};

// Create account: just name, email and password. The welcome questions come next.
el("registerForm").onsubmit = async event => {
  event.preventDefault();
  const status = el("registerStatus");
  if (el("regPassword").value !== el("regConfirm").value) {
    status.textContent = "The passwords don't match.";
    return;
  }

  status.textContent = "Creating your account...";
  registering = true;
  const { data, error } = await sb.auth.signUp({
    email: el("regEmail").value,
    password: el("regPassword").value,
    // Remember the name with the account, so the welcome questions can use it
    // (even if they first have to confirm their email and log in later)
    options: { data: { username: el("regName").value.trim() } },
  });
  if (error || !data.session) {
    registering = false;
    status.textContent = error ? error.message : "Check your email to confirm your account, then log in.";
    return;
  }
  token = data.session.access_token;
  registering = false;
  status.textContent = "";
  enterApp(); // no profile yet, so this starts the welcome questions
};

// "Log out" first asks if I'm sure
el("logoutBtn").onclick = () => {
  const call = currentRoom ? currentRoom.name : `your call with ${partnerName}`;
  el("logoutText").textContent = isInCall()
    ? `You're still in ${call}. Logging out ends it.`
    : "You can log back in any time.";
  el("logoutDialog").returnValue = "";
  el("logoutDialog").showModal();
};

// The dialog closes by itself (method="dialog"): returnValue says which button it was.
// I stay on the page I'm on until I'm logged out, then the landing page shows.
el("logoutDialog").onclose = async () => {
  if (el("logoutDialog").returnValue !== "logout") return;
  const label = el("logoutBtn").lastElementChild;
  el("logoutBtn").disabled = el("obLogout").disabled = true; // greyed out while it's busy
  label.textContent = "Logging out...";
  try {
    discardSession(); // no conversation recap when logging out
    if (currentRoom) exitRoom();
    endChat();
    updateCallPill(); // the call is over: hide its bar
    if (!el("studyView").hidden) leaveStudy();
  } finally { // whatever happens above, still log out
    await logOut();
    el("logoutBtn").disabled = el("obLogout").disabled = false;
    label.textContent = "Log out";
  }
};

// Supabase only logs out AFTER its server answers. If that request fails, is blocked (e.g. by
// a browser extension) or never comes back, it would keep me logged in without saying so.
// Then this device forgets the login by itself, and the page starts over.
async function logOut() {
  const tooSlow = new Promise(resolve => setTimeout(() => resolve({ error: "no answer" }), 3000));
  const { error } = await Promise.race([sb.auth.signOut().catch(error => ({ error })), tooSlow]);
  if (!error) return; // onAuthStateChange (above) shows the landing page
  console.warn("Supabase couldn't log out, so the login was removed from this device:", error);
  Object.keys(localStorage)
    .filter(key => key.startsWith("sb-") && key.includes("-auth-token")) // where Supabase keeps the login
    .forEach(key => localStorage.removeItem(key));
  location.reload();
}
