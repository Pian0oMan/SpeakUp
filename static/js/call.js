// VIDEO / VOICE CALLS (WebRTC) and LIVE CAPTIONS (speech to text).

// ---------- VIDEO CALL (WebRTC) ----------
// You join the call automatically when matched, with camera and mic OFF.
// The video and audio go DIRECTLY between the two browsers. Our server only
// passes small "call" messages so the browsers can find each other ("signaling").
let peer = null;      // RTCPeerConnection: the direct browser-to-browser link
let micTrack = null;  // my microphone (null = off)
let camTrack = null;  // my camera (null = off)
let callState = "connecting";                 // connecting | connected | failed | ended
let partnerMedia = { mic: false, cam: false }; // is my partner's mic / camera on?
let callInitiator = false; // did MY browser start this call? (then it also restarts it)
let restartsLeft = 0;      // how many more times to try reconnecting a broken call

// A free public "STUN" server tells each browser its address on the internet.
// When the app starts, the server's list replaces this one: it also has a TURN server
// (if one is set up in .env), which passes the call along on strict networks.
let ICE_SERVERS = [{ urls: "stun:stun.l.google.com:19302" }];

function sendCall(data) {
  socket.emit("call", data);
}

function startCall(initiator) {
  hangUp();
  const connection = new RTCPeerConnection({ iceServers: ICE_SERVERS });
  peer = connection;
  callInitiator = initiator;
  restartsLeft = 2;
  callState = "connecting";
  updatePartnerUI();

  // My partner's audio/video arrives here
  const remoteStream = new MediaStream();
  el("remoteVideo").srcObject = remoteStream;
  connection.ontrack = event => {
    remoteStream.addTrack(event.track);
    el("remoteVideo").play().catch(() => {});
    watchVoice("partner", remoteStream); // their avatar lights up when they talk
  };
  // My browser found a possible route to me: tell my partner about it
  connection.onicecandidate = event => {
    if (event.candidate) sendCall({ type: "candidate", candidate: event.candidate });
  };
  connection.onconnectionstatechange = () => {
    if (connection !== peer) return; // an old call, ignore it
    if (connection.connectionState === "connected") {
      callState = "connected";
      restartsLeft = 2; // it works again: allow new tries if it breaks later
    }
    if (connection.connectionState === "failed") {
      callState = "failed";
      repairCall(); // e.g. someone's network changed: try finding a new route
    }
    updatePartnerUI();
  };

  if (initiator) {
    // Reserve one audio + one video "slot" now. They stay empty until the mic or
    // camera is turned on, so switching them on later needs no new connection.
    connection.addTransceiver("audio", { direction: "sendrecv" });
    connection.addTransceiver("video", { direction: "sendrecv" });
    attachMyMedia();
    connection.createOffer()
      .then(offer => connection.setLocalDescription(offer))
      .then(() => {
        sendCall({ type: "offer", description: connection.localDescription });
        sendMediaState();
      });
  }
}

// The call broke (or one of us reconnected after losing the connection): find a new
// route between the browsers, without starting the whole call again. ("ICE restart":
// only the browser that started the call does it, so they don't both try at once.)
function repairCall() {
  if (!peer || !callInitiator || peer.connectionState === "connected" || restartsLeft <= 0) return;
  restartsLeft--;
  callState = "connecting";
  updatePartnerUI();
  const connection = peer;
  connection.createOffer({ iceRestart: true })
    .then(offer => connection.setLocalDescription(offer))
    .then(() => sendCall({ type: "offer", description: connection.localDescription }))
    .catch(error => console.error("Couldn't restart the call:", error));
}

// Messages from my partner's browser, passed along by the server
async function handleCall(data) {
  if (data.type === "media") {
    partnerMedia = { mic: data.mic, cam: data.cam };
    updatePartnerUI();
  }
  if (!peer) return;
  if (data.type === "offer") {
    await peer.setRemoteDescription(data.description);
    peer.getTransceivers().forEach(transceiver => (transceiver.direction = "sendrecv"));
    attachMyMedia();
    await peer.setLocalDescription(await peer.createAnswer());
    sendCall({ type: "answer", description: peer.localDescription });
    sendMediaState();
  } else if (data.type === "answer") {
    await peer.setRemoteDescription(data.description);
  } else if (data.type === "candidate") {
    await peer.addIceCandidate(data.candidate);
  }
}

// Handle call messages ONE AT A TIME, in the order they arrived
// (e.g. a "candidate" must never be handled before the "offer" it belongs to)
let callQueue = Promise.resolve();
socket.on("call", data => {
  callQueue = callQueue.then(() => handleCall(data)).catch(error => console.error("Call error:", error));
});

// End the link with my partner (my own camera/mic are NOT switched off here)
function hangUp() {
  stopWatchingVoice("partner");
  if (peer) peer.close();
  peer = null;
  el("remoteVideo").srcObject = null;
  partnerMedia = { mic: false, cam: false };
}

// The audio or video "slot" in the connection
function senderFor(kind) {
  if (!peer) return null;
  const transceiver = peer.getTransceivers().find(t => t.receiver.track.kind === kind);
  return transceiver ? transceiver.sender : null;
}

// Put my current mic/camera (or nothing) into the connection
function attachMyMedia() {
  senderFor("audio")?.replaceTrack(micTrack).catch(() => {});
  senderFor("video")?.replaceTrack(camTrack).catch(() => {});
}

// Tell my partner whether my mic / camera is on
function sendMediaState() {
  sendCall({ type: "media", mic: !!micTrack, cam: !!camTrack });
}

// The mic button works the same in a 1-on-1 call and in a voice room
async function toggleMic() {
  if (micTrack) {
    micTrack.stop();
    micTrack = null;
  } else {
    try {
      micTrack = (await navigator.mediaDevices.getUserMedia({ audio: true })).getAudioTracks()[0];
    } catch {
      notice("Couldn't use your microphone. Check your browser permissions.");
      return;
    }
  }
  if (micTrack) {
    startCaptions(); // mic on = live captions on
    watchVoice("me", new MediaStream([micTrack])); // my own tile lights up when I talk
  } else {
    stopCaptions();
    stopWatchingVoice("me");
  }
  attachMyMedia();                               // 1-on-1 call
  Object.values(roomPeers).forEach(attachRoomMic); // everyone in my voice room
  updateMyButtons();
  if (currentRoom) {
    socket.emit("room_media", { mic: !!micTrack });
    renderMembers();
  } else {
    sendMediaState();
  }
}
el("micBtn").onclick = toggleMic;
el("roomMicBtn").onclick = toggleMic;

// A grey notice in whichever chat I'm in (the 1-on-1 chat or the room's side chat)
function notice(text) {
  if (currentRoom) roomNotice(text);
  else addSystemMessage(text);
}

el("camBtn").onclick = async () => {
  if (camTrack) {
    camTrack.stop(); // this also turns off the camera light
    camTrack = null;
  } else {
    try {
      camTrack = (await navigator.mediaDevices.getUserMedia({ video: true })).getVideoTracks()[0];
    } catch {
      addSystemMessage("Couldn't use your camera. Check your browser permissions.");
      return;
    }
  }
  attachMyMedia();
  updateMyButtons();
  sendMediaState();
};

function stopMyMedia() {
  stopCaptions();
  stopWatchingVoice("me");
  if (micTrack) micTrack.stop();
  if (camTrack) camTrack.stop();
  micTrack = camTrack = null;
  updateMyButtons();
}

// Red buttons = off. Show my own camera in the corner when it's on.
function updateMyButtons() {
  el("micBtn").classList.toggle("off", !micTrack);
  el("roomMicBtn").classList.toggle("off", !micTrack);
  el("camBtn").classList.toggle("off", !camTrack);
  // Crossed-out icons when they're off
  el("micBtn").innerHTML = el("roomMicBtn").innerHTML = icon(micTrack ? "mic" : "micOff");
  el("camBtn").innerHTML = icon(camTrack ? "camera" : "cameraOff");
  el("localVideo").srcObject = camTrack ? new MediaStream([camTrack]) : null;
  el("localVideo").hidden = !camTrack;
  if (typeof updateCallPill === "function") updateCallPill(); // its mic button too
}

// Show my partner's video, or their avatar + a status line when their camera is off
function updatePartnerUI() {
  el("partnerPlaceholder").hidden = callState === "connected" && partnerMedia.cam;
  const mic = partnerMedia.mic ? "Mic on" : "Muted";
  el("callStatus").textContent = {
    connecting: "Connecting...",
    connected: `Camera off · ${mic}`,
    failed: "Couldn't connect the call. Text chat still works.",
    ended: "Your partner left.",
  }[callState];
}


// ---------- LIVE CAPTIONS (speech to text) ----------
// The browser's built-in speech recognition turns what I say into text.
// (Chrome and Edge have it. In Chrome, the audio is processed by Google.)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const SPEECH_LOCALES = {
  English: "en-US", Spanish: "es-ES", French: "fr-FR", German: "de-DE",
  Japanese: "ja-JP", Chinese: "zh-CN", Russian: "ru-RU",
};
let recognizer = null;       // the speech recognizer while it's running
let captionsWanted = false;  // should captions be running? (= my mic is on)
let lastCaptionSent = 0;
let retryDelay = 300;        // wait before restarting the recognizer (grows while it keeps failing)
let recognizerWorks = false; // has it ever sent words back on this page? (then a silent one is just stuck)

// ---------- THE LIVE TRANSCRIPT ----------
// A panel at the bottom of the call (1-on-1 and voice rooms): every finished sentence
// becomes a line with the speaker's name ("Yuki: ..."), and words still being said show
// as a faded line. Spoken words go here and typed ones go to the chat, so the two never mix.
// The status line says what's going on: listening, mic off, or what went wrong.
const transcripts = {
  chat: { box: "transcript", lines: "transcriptLines", status: "transcriptStatus",
          options: "speakSwitch", select: "speakLang", cc: "ccBtn", done: [], live: {} },
  room: { box: "roomTranscript", lines: "roomTranscriptLines", status: "roomTranscriptStatus",
          options: "roomSpeakSwitch", select: "roomSpeakLang", cc: "roomCcBtn", done: [], live: {} },
};
const MAX_TRANSCRIPT_LINES = 60;

// The transcript of the conversation I'm in right now
function currentTranscript() {
  return currentRoom ? transcripts.room : transcripts.chat;
}

// A finished sentence. who = "me", "partner" (1-on-1) or the speaker's connection id (rooms)
function addTranscriptLine(t, who, name, text, language, mine) {
  dropLiveLine(t, who);
  t.done.push({ name, text, language, mine });
  t.done.splice(0, t.done.length - MAX_TRANSCRIPT_LINES);
  drawTranscript(t);
}

// Words that are still being said (gone after 4 seconds of quiet, or when the sentence ends)
function setLiveLine(t, who, name, text, language, mine) {
  dropLiveLine(t, who);
  if (text) {
    t.live[who] = { name, text, language, mine, timer: setTimeout(() => {
      dropLiveLine(t, who);
      drawTranscript(t);
    }, 4000) };
  }
  drawTranscript(t);
}

function dropLiveLine(t, who) {
  if (t.live[who]) clearTimeout(t.live[who].timer);
  delete t.live[who];
}

function clearTranscript(t) {
  Object.keys(t.live).forEach(who => dropLiveLine(t, who));
  t.done = [];
  drawTranscript(t);
  setTranscriptStatus(t);
}

function drawTranscript(t) {
  const box = el(t.lines);
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
  box.innerHTML = "";
  const lines = [...t.done, ...Object.values(t.live).map(line => ({ ...line, live: true }))];
  if (!lines.length) {
    box.innerHTML = `<p class="transcript-empty">What you say out loud shows up here, with names. Hover any word to translate it.</p>`;
    return;
  }
  lines.forEach(line => {
    const div = document.createElement("div");
    div.className = "transcript-line" + (line.mine ? " mine" : "") + (line.live ? " live" : "");
    const name = document.createElement("span");
    name.className = "transcript-name";
    name.textContent = line.name;
    const words = document.createElement("span");
    appendWords(words, line.text, line.language); // hover popup + deck highlights
    div.append(name, words);
    box.appendChild(div);
  });
  if (nearBottom) box.scrollTop = box.scrollHeight; // follow along, unless I scrolled up to read
}

// The status line: state = "off" | "listening" | "hearing" | "problem"
let captionState = { state: "off", text: "" };
function setTranscriptStatus(t, state = captionState.state, text = captionState.text) {
  captionState = { state, text };
  const language = el(t.select).value;
  const status = el(t.status);
  status.className = "transcript-status " + state;
  status.textContent = text || {
    off: "Mic off. Turn it on and your words appear here.",
    listening: `Listening for ${language}... start talking`,
    hearing: `Listening for ${language}`,
    problem: "",
  }[state];
}

// "I'm speaking [Japanese] [English]": buttons for the hidden <select> (other code reads its value)
function renderSpeakSwitch(t) {
  const select = el(t.select);
  const box = el(t.options);
  box.innerHTML = "";
  [...select.options].forEach(option => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option.value;
    button.className = option.value === select.value ? "active" : "";
    button.onclick = () => {
      if (select.value === option.value) return;
      select.value = option.value;
      select.dispatchEvent(new Event("change")); // restarts the recognizer in the new language
      renderSpeakSwitch(t);
      setTranscriptStatus(t, recognizer ? "listening" : captionState.state, "");
    };
    box.appendChild(button);
  });
}

// CC: hide / show the transcript (remembered in this browser)
function setTranscriptOpen(open) {
  Object.values(transcripts).forEach(t => {
    el(t.box).hidden = !open;
    el(t.cc).classList.toggle("dim", !open);
  });
  try { localStorage.setItem("transcriptOpen", open ? "yes" : "no"); } catch {}
}
el("ccBtn").onclick = el("roomCcBtn").onclick = () => setTranscriptOpen(el(transcripts.chat.box).hidden);
try {
  setTranscriptOpen(localStorage.getItem("transcriptOpen") !== "no");
} catch {
  setTranscriptOpen(true);
}
Object.values(transcripts).forEach(t => drawTranscript(t));


// ---------- SPEECH RECOGNITION (my mic -> text) ----------
// Note: browsers can't detect the language by themselves: the recognizer has to be told
// which one to listen for. It starts with the language I'm learning, and "I'm speaking"
// switches it with one click.
// Some browsers HAVE speech recognition but never send any words back (and don't say so)
const SILENT_RECOGNIZER = window.opr || /OPR\//.test(navigator.userAgent) ? "Opera"
  : navigator.brave ? "Brave" : null;

function startCaptions() {
  const t = currentTranscript();
  if (!SpeechRecognition || SILENT_RECOGNIZER) {
    setTranscriptStatus(t, "problem", (SILENT_RECOGNIZER ? `${SILENT_RECOGNIZER} doesn't turn speech into text. ` : "") +
      "Use Chrome or Edge for live transcripts. Your voice still works here.");
    return;
  }
  captionsWanted = true;
  if (recognizer) return; // already running

  const language = el(t.select).value;
  recognizer = new SpeechRecognition();
  recognizer.lang = SPEECH_LOCALES[language];
  recognizer.continuous = true;      // keep listening, don't stop after one sentence
  recognizer.interimResults = true;  // give me words WHILE I'm still talking
  // (After a problem the message stays up until words come back, so it doesn't flicker
  // between red and yellow while it keeps retrying)
  if (captionState.state === "off") setTranscriptStatus(t, "listening", "");

  recognizer.onresult = event => {
    talkingWithoutWords = 0; // words came back: it works
    retryDelay = 300;
    recognizerWorks = true;
    let unfinished = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const text = event.results[i][0].transcript.trim();
      if (!text) continue;
      if (event.results[i].isFinal) {
        // A finished sentence: it's in MY transcript right away, and the server
        // passes it to everyone else's
        addTranscriptLine(currentTranscript(), "me", "You", text, language, true);
        socket.emit("caption", { text, final: true, language });
      } else {
        unfinished += text + " ";
      }
    }
    unfinished = unfinished.trim();
    // Words so far (sent at most ~3 times a second, so we don't flood the server)
    if (unfinished && Date.now() - lastCaptionSent > 300) {
      lastCaptionSent = Date.now();
      socket.emit("caption", { text: unfinished, final: false, language });
    }
    setLiveLine(currentTranscript(), "me", "You", unfinished, language, true);
    if (captionState.state !== "hearing") setTranscriptStatus(currentTranscript(), "hearing", "");
  };

  // Chrome stops listening after a few seconds of silence: just start again
  recognizer.onend = () => {
    recognizer = null;
    setLiveLine(currentTranscript(), "me", "You", "", language, true);
    if (captionsWanted) setTimeout(startCaptions, retryDelay);
  };
  recognizer.onerror = event => {
    // These won't fix themselves: stop, and say why (turning the mic off and on tries again)
    const lasting = {
      "not-allowed": "The transcript needs microphone permission (click the lock in the address bar).",
      "service-not-allowed": "This browser blocks speech recognition. Try Chrome or Edge.",
      "language-not-supported": `This browser can't transcribe ${language}.`,
    };
    // These usually pass (a network hiccup, the mic busy for a moment): keep retrying,
    // waiting a bit longer each time (up to 15 seconds). Words coming back turns it green again.
    const passing = {
      "audio-capture": "Couldn't use your microphone for the transcript (another app may be using it).",
      "network": "Couldn't reach the speech service.",
    };
    if (lasting[event.error]) {
      captionsWanted = false;
      setTranscriptStatus(currentTranscript(), "problem", lasting[event.error] + " Your voice still works.");
    } else if (passing[event.error]) {
      retryDelay = Math.min(Math.max(retryDelay * 2, 2000), 15000);
      setTranscriptStatus(currentTranscript(), "problem",
        passing[event.error] + " Trying again... Your voice still works.");
    }
    // "no-speech" (silence) and "aborted" (I switched language) are normal: it just restarts
  };
  recognizer.start();
}

// talking.js tells me how long I've been talking. 8 seconds of talking without a single word:
// - it worked before on this page: Chrome's recognizer got stuck (it does that in long calls,
//   without any error), so quietly start a fresh one
// - it never worked: this browser doesn't turn speech into text, so say so (and still retry)
let talkingWithoutWords = 0;
function noteTalkingForTranscript(ms) {
  if (!recognizer) return;
  talkingWithoutWords += ms;
  if (talkingWithoutWords < 8000) return;
  talkingWithoutWords = 0;
  if (!recognizerWorks) {
    setTranscriptStatus(currentTranscript(), "problem",
      "Your mic hears you, but this browser isn't turning speech into text. Try Chrome or Edge.");
  }
  recognizer.stop(); // onend starts a fresh one
}

function stopCaptions() {
  talkingWithoutWords = 0;
  retryDelay = 300;
  captionsWanted = false;
  if (recognizer) recognizer.stop();
  Object.values(transcripts).forEach(t => setTranscriptStatus(t, "off", ""));
}

// Switching "I'm speaking": restart the recognizer with the new language
el("speakLang").onchange = el("roomSpeakLang").onchange = () => {
  if (recognizer) recognizer.stop(); // onend starts it again, with the new language
};

// My partner is talking (1-on-1): their words in progress...
socket.on("caption", caption => {
  setLiveLine(transcripts.chat, "partner", partnerName || "Partner", caption.text, caption.language, false);
});
// ...and their finished sentences
socket.on("transcript_line", line => {
  addTranscriptLine(transcripts.chat, "partner", line.name, line.text, line.language, false);
});
