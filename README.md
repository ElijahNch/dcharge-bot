# DCharge ⚡️ Bot

A tiny Discord bot that reacts with ⚡️ whenever **anyone** sends `DCharge` in your dedicated `#GCharge` channel.

---

## What you need
- A Discord account and a server where you can add a bot.
- Node.js 18+ installed on your computer (download from nodejs.org).

---

## 1) Create your bot in Discord Developer Portal
1. Go to https://discord.com/developers/applications and click **New Application**.
2. Give it a name (e.g., `DChargeBot`) and create it.
3. In the left sidebar, click **Bot** → click **Add Bot** (or **Build a Bot** → **Add Bot**).
4. Under **Privileged Gateway Intents**, enable:
   - **MESSAGE CONTENT INTENT**
   - (The others are optional for this bot.)  
5. Click **Reset Token** or **Reveal Token** and copy the **Bot Token** safely. You’ll paste it into your `.env` file later.

---

## 2) Invite the bot to your server
1. In the left sidebar, go to **OAuth2 → URL Generator**.
2. Under **Scopes**, tick **bot**.
3. Under **Bot Permissions**, tick:
   - **Read Messages/View Channels**
   - **Read Message History**
   - **Add Reactions**
4. Copy the generated URL, open it in your browser, pick your server, and **Authorize**.

---

## 3) Get the channel ID of `#GCharge`
1. In Discord, open **Settings → Advanced** and turn on **Developer Mode**.
2. Right‑click your `#GCharge` channel → **Copy Channel ID**.
3. Save that long number; you’ll put it in `.env`.

---

## 4) Set up the project locally
```bash
# Unzip the project, then in a terminal inside the folder:
npm install
```

Create a file named `.env` (next to `index.js`) by copying `.env.example` and filling in your values:
```env
DISCORD_TOKEN=YOUR_BOT_TOKEN_HERE
TARGET_CHANNEL_ID=THE_NUMBER_YOU_COPIED
```

---

## 5) Run the bot
```bash
npm start
```

You should see a log like:
```
✅ Logged in as YourBotName#1234. Listening in channel 123456789012345678 for "dcharge"...
```

Now, in your `#GCharge` channel, send exactly:
```
DCharge
```
The bot will react to that message with ⚡️.

---

## Notes / Tweaks
- The match is **exact** and **case-insensitive**. `DCharge` or `dcharge` works, but `DCharge!` does not.
- To accept phrases like `DCharge!` or `hey DCharge`, replace the equality check with:
  ```js
  if (text.includes(TRIGGER)) { /* react */ }
  ```
- If the bot doesn’t react, double‑check:
  - The **channel ID** in `.env` matches your `#GCharge` channel.
  - The bot has **Add Reactions** permission in that channel.
  - **Message Content Intent** is enabled for the bot in the Developer Portal.
  - You restarted the bot after changing `.env`.

---

## 24/7 hosting later (optional)
You can run this on your own PC, or deploy to a small VPS. Free platforms come and go; if you want options, ask and we’ll pick one that fits your needs.
