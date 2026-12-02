// THE APP SHELL: home page, profile, and the sidebar buttons.

// ---------- MAIN MENU, PROFILE, DECK ----------
async function enterApp() {
  loggedIn = true;
  profile = await api("/api/profile");
  // First time here, or I haven't answered the welcome questions yet: ask them first.
  // (No "fluency" in the profile at all = 09_onboarding.sql hasn't been run: skip them)
  if (!profile || (profile.fluency === null && "fluency" in profile)) return startOnboarding();
  await loadDeck();
  sayHello();     // so my friends see me online
  markSeen();     // for "Last online 5 min ago"
  loadSocial();   // friends + recent people
  loadProgress(); // level, XP, streak
  loadSpeaking(); // minutes spoken this week
  openMenu();
}

// Show the app (sidebar + content) with one view: homeView, deckView or profileView
function showView(id) {
  // Leaving study mode (with Exit OR a sidebar button): redraw my progress
  if (!el("studyView").hidden && id !== "studyView") leaveStudy();
  showScreen("appScreen");
  document.querySelectorAll(".view").forEach(view => (view.hidden = view.id !== id));
  // Highlight the sidebar button for this view
  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.dataset.view === id);
  });
}

function openMenu() {
  if (!profile) return openProfile("Save your profile first.");
  el("greeting").textContent = `Hi, ${profile.username}`;
  socket.emit("list_rooms"); // for "3 people talking in Japanese" on the voice room card
  socket.emit("list_queue"); // for "2 people are waiting for a partner like you" on Quick Match
  updateRoomsLive();
  updateQueueLive();
  updateTalkPanel();
  showView("homeView");
}

// ---------- TALK NOW: one panel, two ways to talk ----------
// "1-on-1" = Quick Match (a partner who speaks what I'm learning), "Group room" = a random
// voice room in that language. The switch changes the text, the color and the Start button.
let talkMode = "match";

function setTalkMode(mode) {
  talkMode = mode;
  [["modeMatch", "match"], ["modeRoom", "room"]].forEach(([id, value]) => {
    el(id).classList.toggle("on", mode === value);
    el(id).setAttribute("aria-pressed", mode === value);
  });
  updateTalkPanel();
}
el("modeMatch").onclick = () => setTalkMode("match");
el("modeRoom").onclick = () => setTalkMode("room");

function updateTalkPanel() {
  if (!profile) return;
  const room = talkMode === "room";
  el("talkPanel").classList.toggle("room", room);
  el("talkTitle").textContent = room
    ? `Jump into a ${profile.learning} voice room`
    : `Talk to someone who speaks ${profile.learning}`;
  el("talkText").textContent = room
    ? "A group conversation with up to 10 people. Talk, or just listen and use the side chat."
    : `Video, voice or text. They're learning ${profile.native}, so you help each other.`;
  el("matchLive").hidden = room;
  el("roomsLive").hidden = !room;
  el("talkStartBtn").innerHTML = (room ? "Join a room" : "Start talking") + icon("next");
  el("talkMascot").innerHTML = mascot(room ? "excited" : "wave", 150);
}

el("talkStartBtn").onclick = () => {
  if (!okToLeaveCall(talkMode === "room" ? "join a voice room" : "find a new partner")) return;
  if (talkMode === "room") socket.emit("join_random_room", { token, language: profile.learning });
  else findPartner();
};

function openProfile(message) {
  if (profile) {
    el("profName").value = profile.username;
    el("profNative").value = profile.native;
    el("profLearning").value = profile.learning;
    el("profTranslate").value = profile.translate_to;
    el("profCountry").value = profile.country || "";
    el("profFluency").value = profile.fluency || "";
    el("profStudying").value = profile.studying_for || "";
    fillInterestPicker(el("profInterests"), profile.interests || []);
    rememberLanguages(["profNative", "profLearning"]);
    nativeShown = profile.native;
    drawMyPicture();
  }
  el("profileStatus").textContent = message;
  showView("profileView");
}

// "Show translations in" is usually the language I speak: when "I speak" changes (or
// gets swapped), it comes along. Unless I picked a different one on purpose.
let nativeShown = null;
function translationsFollowNative() {
  if (el("profTranslate").value === nativeShown) el("profTranslate").value = el("profNative").value;
  nativeShown = el("profNative").value;
}
el("profNative").addEventListener("change", translationsFollowNative);
el("profLearning").addEventListener("change", translationsFollowNative); // a swap changes "I speak" too

// ---------- PROFILE PICTURE ----------
function drawMyPicture() {
  setAvatar(el("profAvatar"), profile.id, profile.username);
  pictureOf(profile.id).then(picture => (el("profRemovePicture").hidden = !picture));
}

// Shrunk in the browser to a small square (a few KB), then saved right away
el("profPictureFile").onchange = async () => {
  const file = el("profPictureFile").files[0];
  el("profPictureFile").value = ""; // so picking the same file again still works
  if (!file) return;
  let picture;
  try {
    picture = await shrinkPicture(file, 192);
  } catch {
    el("profileStatus").textContent = "That picture couldn't be opened.";
    return;
  }
  saveMyPicture(picture);
};
el("profRemovePicture").onclick = () => saveMyPicture(null);

async function saveMyPicture(picture) {
  el("profileStatus").textContent = picture ? "Saving your picture..." : "Removing your picture...";
  let result;
  try {
    result = await api("/api/avatar", { method: "PUT", body: JSON.stringify({ image: picture }) });
  } catch {
    result = { error: "Couldn't save it. Check your connection and try again." };
  }
  if (result.error) {
    el("profileStatus").textContent = result.error;
    return;
  }
  avatarPictures[profile.id] = Promise.resolve(picture);
  el("profileStatus").textContent = picture ? "Picture saved. Everyone sees it now." : "Picture removed.";
  drawMyPicture();
}

// Sidebar buttons
el("navHome").onclick = openMenu;
el("navDeck").onclick = () => showView("deckView");
el("navProfile").onclick = () => openProfile("");

el("profileForm").onsubmit = async event => {
  event.preventDefault();
  const newProfile = readProfileForm("prof");
  if (newProfile.native === newProfile.learning) {
    el("profileStatus").textContent = "Pick two different languages!";
    return;
  }
  const result = await api("/api/profile", { method: "PUT", body: JSON.stringify(newProfile) }); // save to database
  if (result.error) {
    el("profileStatus").textContent = result.error;
    return;
  }
  profile = { ...profile, ...newProfile }; // (keeps what the form doesn't have, like my id)
  openMenu();
};
