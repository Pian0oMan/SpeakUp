// EMOJI: the emoji picker (for the chat) and REACTIONS (in calls and voice rooms).
//
// - Chat: the smiley next to Send opens the picker. Picking one puts it where the cursor is.
// - Calls + rooms: the bar on the side of the call holds MY most-used emoji. One click =
//   a reaction that floats up over the call, for everyone. The last button opens the
//   picker, to search every emoji (in English or Japanese: "cat" or "猫").

// ---------- MY MOST-USED EMOJI (remembered on this device) ----------
const STARTER_EMOJI = ["👍", "😂", "❤️", "😮", "👏", "🔥", "🙏", "🎉"]; // until I've used some myself
let emojiCounts = {}; // emoji -> how many times I used it, e.g. { "😂": 12 }
try {
  emojiCounts = JSON.parse(localStorage.getItem("emojiCounts")) || {};
} catch {} // (private windows can block localStorage: the starters are used then)

function countEmoji(emoji) {
  emojiCounts[emoji] = (emojiCounts[emoji] || 0) + 1;
  try {
    localStorage.setItem("emojiCounts", JSON.stringify(emojiCounts));
  } catch {}
}

// The `count` emoji I use most, topped up with the starters
function mostUsedEmoji(count) {
  const mine = Object.keys(emojiCounts).sort((a, b) => emojiCounts[b] - emojiCounts[a]);
  return [...new Set([...mine, ...STARTER_EMOJI])].slice(0, count);
}


// ---------- REACTIONS ----------
const QUICK_REACTIONS = 5; // on the side bar (phones show 3, see chat.css)

// Draw the side bars (the call's and the voice room's). Not redrawn on every click, so
// the buttons don't jump around while I'm clicking them: only when a call or room starts,
// and after I react with something from the picker.
function drawReactionBars() {
  document.querySelectorAll(".reaction-bar").forEach(bar => {
    bar.innerHTML = "";
    mostUsedEmoji(QUICK_REACTIONS).forEach(emoji => {
      const button = document.createElement("button");
      button.className = "reaction-quick";
      button.textContent = emoji;
      button.title = "React with " + emoji;
      button.onclick = () => sendReaction(emoji);
      bar.appendChild(button);
    });
    const more = document.createElement("button");
    more.className = "reaction-more";
    more.innerHTML = icon("smilePlus");
    more.title = "All emoji";
    more.onclick = () =>
      togglePicker(more, emoji => {
        sendReaction(emoji);
        drawReactionBars(); // it may be one of my most-used now
      });
    bar.appendChild(more);
  });
}
drawReactionBars();
socket.on("matched", drawReactionBars);
socket.on("room_joined", drawReactionBars);

// At most 8 reactions every 3 seconds (the server drops more than that, too)
let myReactionTimes = [];

function sendReaction(emoji) {
  const now = Date.now();
  myReactionTimes = myReactionTimes.filter(time => now - time < 3000);
  if (myReactionTimes.length >= 8) return;
  myReactionTimes.push(now);
  countEmoji(emoji);
  showReaction(null, emoji); // mine shows right away
  socket.emit("reaction", emoji);
}

// Someone reacted: { from: their connection id, emoji: "😂" }
socket.on("reaction", data => {
  if (typeof data.emoji === "string") showReaction(data.from, data.emoji);
});

// The emoji floats up over the call with the person's name under it.
// In a voice room it also pops up on their tile, so you see who it came from.
// from = null: it's mine.
function showReaction(from, emoji) {
  let name = "You";
  if (from && currentRoom) {
    const member = roomMembers[from];
    if (!member || isBlocked(member.user_id)) return; // people I blocked stay quiet
    name = member.name;
  } else if (from) {
    name = partnerName;
  }
  const stage = el(currentRoom ? "roomScreen" : "chatScreen").querySelector(".stage");
  const float = document.createElement("div");
  float.className = "reaction-float";
  float.style.setProperty("--x", Math.round(Math.random() * 180) + "px"); // a bit to the side each time
  const big = document.createElement("span");
  big.className = "reaction-emoji";
  big.textContent = emoji;
  const label = document.createElement("span");
  label.className = "reaction-name";
  label.textContent = name;
  float.append(big, label);
  stage.appendChild(float);
  setTimeout(() => float.remove(), 3200); // when the animation is over

  const tile = currentRoom && el(from ? "tile-" + from : "tile-me");
  if (tile) {
    tile.querySelector(".tile-reaction")?.remove();
    const badge = document.createElement("span");
    badge.className = "tile-reaction";
    badge.textContent = emoji;
    tile.appendChild(badge);
    setTimeout(() => badge.remove(), 2600);
  }
}


// ---------- THE EMOJI PICKER ----------
// One picker for the whole app. It opens next to the button that opened it, and picking an
// emoji calls that button's onPick(emoji). It closes after a pick (hold Shift to pick more).
let pickerAnchor = null; // the button that opened it
let pickerOnPick = null;
let emojiGroups = null;  // a promise of [{ name, icon, emojis: [{ emoji, name, jaName, search }] }]
let pickerDrawn = false; // every group is in the picker already (drawn once, it's ~1,800 buttons)

// Katakana -> hiragana, so searching "ねこ" finds ネコ (and the other way around)
function hiraganaOf(text) {
  return text.toLowerCase().replace(/[ァ-ヶ]/g, letter => String.fromCharCode(letter.charCodeAt(0) - 0x60));
}

// The full list is big, so it's only loaded the first time the picker opens
function loadEmojiGroups() {
  emojiGroups ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/static/js/emoji-data.js";
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  })
    .then(() =>
      EMOJI_GROUPS.map(group => ({
        name: group.name,
        icon: group.icon,
        emojis: group.list.split("\n").map(line => {
          const [emoji, name, jaName, words] = line.split("\t");
          return { emoji, name, jaName, search: hiraganaOf(`${name} ${jaName} ${words}`) };
        }),
      })),
    )
    .catch(error => {
      emojiGroups = null; // no connection: try again next time
      throw error;
    });
  return emojiGroups;
}

function togglePicker(anchor, onPick) {
  if (!el("emojiPicker").hidden && pickerAnchor === anchor) return closePicker();
  openPicker(anchor, onPick);
}

async function openPicker(anchor, onPick) {
  pickerAnchor = anchor;
  pickerOnPick = onPick;
  el("emojiSearch").value = "";
  el("emojiResults").hidden = true;
  el("emojiAll").hidden = false;
  drawEmojiButtons(el("emojiMostUsed"), mostUsedEmoji(16).map(emoji => ({ emoji })));
  el("emojiPicker").hidden = false;
  el("emojiGrid").scrollTop = 0;
  placePicker();
  // Ready to type a search (not on phones: the keyboard would cover the picker)
  if (matchMedia("(pointer: fine)").matches) el("emojiSearch").focus();
  if (pickerDrawn) return;
  try {
    const groups = await loadEmojiGroups();
    if (pickerDrawn) return;
    pickerDrawn = true;
    el("emojiLoading").hidden = true;
    groups.forEach((group, index) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.textContent = group.icon;
      tab.title = group.name;
      tab.onclick = () => {
        el("emojiSearch").value = "";
        searchEmoji();
        const heading = el("emojiAll").querySelectorAll("h4")[index + 1]; // (+1: "Most used" comes first)
        el("emojiGrid").scrollTop = heading.offsetTop;
      };
      el("emojiTabs").appendChild(tab);
      const heading = document.createElement("h4");
      heading.textContent = group.name;
      const cells = document.createElement("div");
      cells.className = "emoji-cells";
      drawEmojiButtons(cells, group.emojis);
      el("emojiAll").append(heading, cells);
    });
  } catch {
    el("emojiLoading").textContent = "Couldn't load every emoji. Check your connection and open it again.";
  }
}

function closePicker() {
  el("emojiPicker").hidden = true;
  pickerAnchor = null;
}

function drawEmojiButtons(box, emojis) {
  box.innerHTML = "";
  const buttons = document.createDocumentFragment(); // all at once: much faster than one by one
  emojis.forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.emoji;
    button.dataset.emoji = item.emoji;
    if (item.name) button.title = item.jaName ? `${item.name} · ${item.jaName}` : item.name;
    buttons.appendChild(button);
  });
  box.appendChild(buttons);
}

// Next to the button that opened it: to the right of the call's side bar, otherwise
// above the button (or below it, if there's no room above). Always fully on the screen.
function placePicker() {
  const picker = el("emojiPicker");
  const spot = pickerAnchor.getBoundingClientRect();
  const width = picker.offsetWidth, height = picker.offsetHeight;
  let left, top;
  if (pickerAnchor.closest(".reaction-bar") && innerWidth > 760) {
    const bar = pickerAnchor.closest(".reaction-bar").getBoundingClientRect();
    left = bar.right + 12;
    top = bar.top; // level with the top of the bar
  } else {
    left = spot.right - width;
    top = spot.top - height - 8;
    if (top < 8) top = spot.bottom + 8;
  }
  picker.style.left = Math.min(Math.max(8, left), innerWidth - width - 8) + "px";
  picker.style.top = Math.min(Math.max(8, top), innerHeight - height - 8) + "px";
}

// Pick: a click on any emoji in the picker
el("emojiGrid").onclick = event => {
  const button = event.target.closest("button[data-emoji]");
  if (!button || !pickerOnPick) return;
  const onPick = pickerOnPick;
  if (!event.shiftKey) closePicker();
  onPick(button.dataset.emoji);
};
// (Clicking an emoji shouldn't take the cursor away from the search box)
el("emojiGrid").onmousedown = event => event.preventDefault();

// SEARCH: every word typed must match (English or Japanese). Best matches first:
// the name itself, then names starting with it, then everything else.
async function searchEmoji() {
  const query = hiraganaOf(el("emojiSearch").value.trim());
  el("emojiAll").hidden = !!query;
  el("emojiResults").hidden = !query;
  if (!query) return;
  let groups;
  try {
    groups = await loadEmojiGroups();
  } catch {
    return;
  }
  if (hiraganaOf(el("emojiSearch").value.trim()) !== query) return; // typed more meanwhile
  const terms = query.split(/\s+/);
  const rank = item => {
    const name = item.name.toLowerCase(), jaName = hiraganaOf(item.jaName);
    if (name === query || jaName === query) return 0;
    if (name.startsWith(query) || jaName.startsWith(query)) return 1;
    return 2;
  };
  const found = groups
    .flatMap(group => group.emojis)
    .filter(item => terms.every(term => item.search.includes(term)))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 160);
  const cells = el("emojiResultCells");
  drawEmojiButtons(cells, found);
  el("emojiNoResults").hidden = found.length > 0;
}
el("emojiSearch").oninput = searchEmoji;

el("emojiSearch").onkeydown = event => {
  if (event.key === "Escape") {
    const anchor = pickerAnchor;
    closePicker();
    anchor?.focus(); // back to the button (or the message box) I came from
  }
  // Enter: pick the first result
  if (event.key === "Enter") {
    event.preventDefault();
    el("emojiResultCells").querySelector("button")?.click();
  }
};

// Clicking anywhere else, or pressing Escape, closes it
document.addEventListener("mousedown", event => {
  if (el("emojiPicker").hidden || el("emojiPicker").contains(event.target)) return;
  if (pickerAnchor && pickerAnchor.contains(event.target)) return; // (its own button toggles it)
  closePicker();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !el("emojiPicker").hidden) closePicker();
});
addEventListener("resize", () => {
  if (!el("emojiPicker").hidden) placePicker();
});


// ---------- EMOJI IN THE CHAT ----------
// The smiley next to Send: the emoji goes where the cursor is in the message box
function insertEmoji(input, emoji) {
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;
  input.setRangeText(emoji, start, end, "end");
  input.focus();
  input.dispatchEvent(new Event("input")); // (so "typing..." still shows for my partner)
}

document.querySelectorAll(".emoji-btn").forEach(button => {
  const input = el(button.dataset.for);
  button.onclick = () =>
    togglePicker(button, emoji => {
      countEmoji(emoji);
      insertEmoji(input, emoji);
    });
});
