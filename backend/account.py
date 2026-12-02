# ACCOUNT: the web page itself, the login settings, and the user's profile.
import os
import re
from datetime import datetime, timezone

from flask import request, jsonify, send_from_directory
from postgrest.exceptions import APIError

from backend.setup import (app, db_for, token_from_request, my_profile, SUPABASE_URL, SUPABASE_ANON_KEY,
                           TURN_URLS, TURN_USERNAME, TURN_CREDENTIAL)
from backend import social
from backend.translation import ACTIVE_LANGUAGES, DEEPL_CODES


# Visiting http://localhost:5000/ sends the HTML page.
# __SITE__ in it becomes this site's address (e.g. https://speakup.onrender.com), so the
# link preview picture works wherever the app runs. Render serves the site over https but
# talks to the app over plain http, so anything that isn't localhost gets https.
@app.route("/")
def home():
    with open(os.path.join(app.static_folder, "index.html"), encoding="utf-8") as file:
        page = file.read()
    site = request.host_url.rstrip("/")
    if not request.host.startswith(("localhost", "127.0.0.1")):
        site = site.replace("http://", "https://", 1)
    return page.replace("__SITE__", site), 200, {"Content-Type": "text/html; charset=utf-8"}


# The service worker: what makes Speak Up installable as an app (see static/sw.js).
# It has to come from "/" (not "/static/"), so it's allowed to handle the whole site.
@app.route("/sw.js")
def service_worker():
    response = send_from_directory(app.static_folder, "sw.js")
    response.headers["Cache-Control"] = "no-cache"  # so a new version is picked up right away
    return response


# The browser needs these values to log in with Supabase and to connect calls.
# (The anon key is safe to share: the security rules protect the data.
# The TURN password is shared too: that's how TURN works with a fixed password,
# so use a TURN service with a monthly limit.)
@app.route("/api/config")
def config():
    ice_servers = [{"urls": "stun:stun.l.google.com:19302"}]  # free: tells each browser its address
    if TURN_URLS:
        ice_servers.append({"urls": TURN_URLS, "username": TURN_USERNAME, "credential": TURN_CREDENTIAL})
    return jsonify({"url": SUPABASE_URL, "anonKey": SUPABASE_ANON_KEY, "iceServers": ice_servers})


# ---------- PROFILE ----------
# The answers the welcome questions can save (keep these in sync with core.js)
FLUENCY = ["beginner", "elementary", "intermediate", "advanced"]
STUDYING_FOR = ["just_started", "under_6_months", "6_to_12_months", "1_to_3_years", "over_3_years"]
INTERESTS = [
    "anime", "music", "gaming", "movies", "books", "travel", "food", "sports", "fitness", "art",
    "photography", "tech", "science", "history", "fashion", "nature", "kpop", "business", "languages", "memes",
]
MAX_INTERESTS = 10
MAX_NAME = 20  # same as maxlength on the name boxes in index.html

@app.route("/api/profile", methods=["GET"])
def get_profile():
    rows = db_for(token_from_request()).table("profiles").select("*").execute().data
    return jsonify(rows[0] if rows else None)  # None = hasn't set up a profile yet


@app.route("/api/profile", methods=["PUT"])
def save_profile():
    data = request.get_json()
    # The languages to speak + learn must be open (ACTIVE_LANGUAGES in translation.py)
    if data.get("native") not in ACTIVE_LANGUAGES or data.get("learning") not in ACTIVE_LANGUAGES:
        return jsonify({"error": "Pick English or Japanese."}), 400
    if data["native"] == data["learning"]:
        return jsonify({"error": "Pick a language you're learning that you don't already speak."}), 400
    if data.get("translate_to") not in DEEPL_CODES:
        return jsonify({"error": "That translation language isn't available."}), 400
    # A name is needed: avatars show its first letter, so a blank one breaks them
    username = str(data.get("username") or "").strip()[:MAX_NAME]
    if not username:
        return jsonify({"error": "Pick a name."}), 400
    changes = {
        "username": username,
        "native": data["native"],
        "learning": data["learning"],
        "translate_to": data["translate_to"],
    }
    # Where I'm from: a 2-letter country code like "JP" (only saved once one is picked,
    # so saving still works before 08_friends_discover.sql adds the column)
    country = str(data.get("country") or "").upper()
    if re.fullmatch(r"[A-Z]{2}", country):
        changes["country"] = country
    # The welcome questions: only answers from the lists above are saved
    extras = {}
    if data.get("fluency") in FLUENCY:
        extras["fluency"] = data["fluency"]
    if data.get("studying_for") in STUDYING_FOR:
        extras["studying_for"] = data["studying_for"]
    if isinstance(data.get("interests"), list):
        extras["interests"] = [topic for topic in INTERESTS if topic in data["interests"]][:MAX_INTERESTS]

    saved = db_for(token_from_request()).table("profiles").upsert({**changes, **extras}).execute().data
    if saved:
        social.profile_changed(saved[0])  # matching uses my new languages right away
    return jsonify({"ok": True})


# ---------- PROFILE PICTURE ----------
# Profiles are private, but everyone needs to see each other's pictures (calls, rooms,
# friends, Discover). So pictures have their own small table that every logged-in user
# can read, and only I can change mine (sql/16_avatars.sql).
# The browser shrinks the picture to a small square first: a few KB of text,
# "data:image/jpeg;base64,...", the same way deck pictures are saved.
MAX_PICTURE = 60_000  # characters (the table refuses anything bigger, too)
PICTURE = re.compile(r"data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*")
ACCOUNT_ID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")


@app.route("/api/avatar", methods=["PUT"])
def save_avatar():
    """{"image": "data:image/jpeg;base64,..."} sets my picture, {"image": null} removes it."""
    image = (request.get_json() or {}).get("image")
    if image is not None and (not isinstance(image, str) or len(image) > MAX_PICTURE
                              or not PICTURE.fullmatch(image)):
        return jsonify({"error": "That picture can't be used. Try a different one."}), 400
    db = db_for(token_from_request())
    my_id = my_profile(db)["id"]
    try:
        if image is None:
            db.table("avatars").delete().eq("user_id", my_id).execute()
        else:
            db.table("avatars").upsert({"user_id": my_id, "image": image,
                                        "updated_at": datetime.now(timezone.utc).isoformat()}).execute()
    except APIError as error:
        print("Saving a profile picture failed:", error)
        return jsonify({"error": "Profile pictures aren't set up yet (run sql/16_avatars.sql in Supabase)."}), 500
    return jsonify({"ok": True})


@app.route("/api/avatars", methods=["POST"])
def avatars():
    """Pictures for many people at once: {"ids": [account ids]} -> {"<id>": "data:image/...", ...}
    People without a picture are left out (they keep their letter)."""
    ids = (request.get_json() or {}).get("ids")
    ids = [i for i in ids if isinstance(i, str) and ACCOUNT_ID.fullmatch(i)][:100] if isinstance(ids, list) else []
    if not ids:
        return jsonify({})
    try:
        rows = db_for(token_from_request()).table("avatars").select("user_id, image") \
            .in_("user_id", ids).execute().data
    except APIError:  # e.g. sql/16_avatars.sql hasn't been run yet: everyone keeps their letter
        return jsonify({})
    return jsonify({row["user_id"]: row["image"] for row in rows})
