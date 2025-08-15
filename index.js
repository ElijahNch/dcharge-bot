// dcharge-bot/index.js
// Reacts with ⚡ when a message containing "DCharge" or "GCharge" is sent in a specific channel.
// Includes a tiny Express server so Replit keeps the app alive.
// Also includes a simple /ping slash command for Active Developer Badge.

require("dotenv").config();
const express = require("express");
const {
  Client,
  GatewayIntentBits,
  Events,
  REST,
  Routes,
  SlashCommandBuilder,
} = require("discord.js");

// --- Keep-alive server (for Replit) ---
const app = express();
const PORT = process.env.PORT || 3000;
app.get("/", (_req, res) => res.send("⚡ DCharge bot is running!"));
app.listen(PORT, () => console.log(`🌐 Web server running on port ${PORT}`));

// --- Discord client ---
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// --- Config constants (from secrets) ---
const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID; // Add your bot's Application ID in Replit secrets
const TARGET_CHANNEL_ID = process.env.TARGET_CHANNEL_ID;

// Emoji and triggers
const EMOJI = "⚡";
const TRIGGERS = ["dcharge", "gcharge"]; // lowercase triggers

// --- Register slash command ---
async function registerCommands() {
  const commands = [
    new SlashCommandBuilder()
      .setName("ping")
      .setDescription("Replies with Pong!"),
  ].map((cmd) => cmd.toJSON());

  const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);

  try {
    console.log("🔄 Refreshing application commands...");
    await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });
    console.log("✅ Successfully registered slash commands.");
  } catch (error) {
    console.error("❌ Failed to register commands:", error);
  }
}

// --- Handle /ping command ---
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("Pong!");
  }
});

// --- Listen for messages ---
client.on(Events.MessageCreate, async (message) => {
  try {
    if (message.author.bot || !message.guild) return;
    if (!TARGET_CHANNEL_ID) {
      console.warn("⚠️ TARGET_CHANNEL_ID is not set.");
      return;
    }
    if (message.channelId !== TARGET_CHANNEL_ID) return;

    const text = message.content.toLowerCase();
    if (TRIGGERS.some((t) => text.includes(t))) {
      await message.react(EMOJI);
    }
  } catch (err) {
    console.error("❌ Failed to process message or react:", err);
  }
});

// --- On ready ---
client.once(Events.ClientReady, async (c) => {
  console.log(`✅ Logged in as ${c.user.tag}`);
  await registerCommands();
});

// --- Start bot ---
client.login(DISCORD_TOKEN);
