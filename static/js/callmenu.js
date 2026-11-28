// STAYING IN A CALL WHILE USING THE REST OF THE APP.
// In a call (1-on-1 or voice room), "Menu" opens a dropdown with every page of the app
// and "Leave call". Opening a page does NOT end the call: you keep talking, and a small
// call bar in the corner shows who you're with, new messages, your mic, "Back to call"
// and hang up.

// ---------- THE DROPDOWN ----------
// Its pages are the sidebar's buttons, so it always matches the sidebar
function buildCallMenu(listId, leave) {
  const list = el(listId);
  list.innerHTML = "";
  document.querySelectorAll(".sidebar .nav-item:not(.logout)").forEach(navButton => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "call-menu-item";
    item.innerHTML = navButton.innerHTML; // the same icon + name
    item.querySelector(".badge")?.remove(); // (no request counts in here)
    item.onclick = () => {
      closeCallMenus();
      navButton.click(); // opens the page, the call keeps going
    };
    list.appendChild(item);
  });
  const divider = document.createElement("div");
  divider.className = "call-menu-divider";
  const leaveItem = document.createElement("button");
  leaveItem.type = "button";
  leaveItem.className = "call-menu-item leave";
  leaveItem.innerHTML = icon("hangUp") + "<span>Leave call</span>";
  leaveItem.onclick = () => {
    closeCallMenus();
    leave();
  };
  list.append(divider, leaveItem);
}

function toggleCallMenu(buttonId, listId) {
  const list = el(listId);
  const open = list.hidden;
  closeCallMenus();
  list.hidden = !open;
  el(buttonId).setAttribute("aria-expanded", open);
}

function closeCallMenus() {
  ["callMenu", "roomMenu"].forEach(id => (el(id).hidden = true));
  ["menuBtn", "roomMenuBtn"].forEach(id => el(id).setAttribute("aria-expanded", "false"));
}

buildCallMenu("callMenu", leaveChat);
buildCallMenu("roomMenu", leaveRoom);
el("menuBtn").onclick = event => {
  event.stopPropagation();
  toggleCallMenu("menuBtn", "callMenu");
};
el("roomMenuBtn").onclick = event => {
  event.stopPropagation();
  toggleCallMenu("roomMenuBtn", "roomMenu");
};
// A click anywhere else, or Esc, closes it
document.addEventListener("click", event => {
  if (!event.target.closest(".call-menu")) closeCallMenus();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCallMenus();
});


// ---------- THE CALL BAR (while I'm on another page) ----------
let unreadInCall = 0; // messages that came in while I was on another page

function isInCall() {
  return inChat || !!currentRoom;
}

function callScreenShowing() {
  return !el("chatScreen").hidden || !el("roomScreen").hidden;
}

function updateCallPill() {
  if (!isInCall()) unreadInCall = 0;
  const pill = el("callPill");
  pill.hidden = !isInCall() || callScreenShowing() || el("appScreen").hidden;
  if (pill.hidden) return;
  el("callPillText").textContent = currentRoom ? `In ${currentRoom.name}` : `In a call with ${partnerName}`;
  el("callPillUnread").hidden = unreadInCall === 0;
  el("callPillUnread").textContent = `${unreadInCall} new`;
  el("callPillMic").classList.toggle("off", !micTrack);
  el("callPillMic").innerHTML = icon(micTrack ? "mic" : "micOff");
  el("callPillMic").title = micTrack ? "Mute" : "Unmute";
}

// A message arrived: count it if I'm not looking at the call
function noteCallMessage(fromMe) {
  if (fromMe || callScreenShowing()) return;
  unreadInCall++;
  updateCallPill();
}

function backToCall() {
  unreadInCall = 0;
  closeCallMenus();
  showScreen(currentRoom ? "roomScreen" : "chatScreen");
  const list = el(currentRoom ? "roomMessages" : "messages");
  list.scrollTop = list.scrollHeight; // show the newest messages
}

el("callPillBack").onclick = backToCall;
el("callPillText").onclick = backToCall;
el("callPillMic").onclick = toggleMic;
// Hang up from the call bar: I stay on the page I'm on (leaving normally goes back to Home / Rooms)
el("callPillLeave").onclick = () => {
  const page = [...document.querySelectorAll(".view")].find(view => !view.hidden);
  if (currentRoom) leaveRoom();
  else leaveChat();
  if (page) showView(page.id);
};

// Starting something new while I'm still in a call: ask first, then leave the call.
// Returns true when it's fine to go ahead.
function okToLeaveCall(whatNext) {
  if (!isInCall()) return true;
  const where = currentRoom ? currentRoom.name : `your call with ${partnerName}`;
  if (!confirm(`You're still in ${where}. Leave it and ${whatNext}?`)) return false;
  if (currentRoom) leaveRoom();
  else leaveChat();
  return true;
}
