import { Telegraf } from "@sanzope/sanzgram";

const DEFAULT_CHAT_ID = process.env.CHAT_ID;
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!DEFAULT_CHAT_ID) {
  console.warn("[Telegram Bot] WARNING: CHAT_ID is missing. Default chat messaging may fail.");
}

if (!TELEGRAM_BOT_TOKEN) {
  console.error("[Telegram Bot] FATAL: TELEGRAM_BOT_TOKEN is missing in environment variables.");
  process.exit(1);
}

const client = new Telegraf(TELEGRAM_BOT_TOKEN);

try {
  console.log("[Telegram Bot] Verifying bot credentials with Telegram API...");
  const me = await client.telegram.getMe();
  console.log(`[Telegram Bot] Successfully connected! Bot username: @${me.username} (ID: ${me.id})`);
} catch (error) {
  const errorDetails = error.response?.description || error.message || "Unknown network or authorization error";
  console.error("[Telegram Bot] FATAL: Unable to start Telegram bot.");
  console.error(`[Telegram Bot] Error details: ${errorDetails}`);
  process.exit(1);
}

// 1. Save the original sendMessage function
const originalSendMessage = client.telegram.sendMessage.bind(client.telegram);

// 2. Override it to inject the default CHAT_ID if it's omitted
client.telegram.sendMessage = (chatIdOrText, textOrOptions, options) => {
  // Case 1: sendMessage("Hello World")
  if (typeof chatIdOrText === "string" && chatIdOrText.length > 15) {
    // Note: Chat IDs are usually numbers or long strings (e.g. "-100123456789").
    // If it's a short string, it's likely the text, but to be perfectly safe,
    // we check if the second argument is an object (options) or undefined.
  }

  // Better approach: Check if the second argument is an object or undefined.
  // If so, the first argument MUST be the text.
  const isFirstArgText = typeof textOrOptions === "object" || textOrOptions === undefined;

  if (isFirstArgText) {
    // User called: sendMessage("text") OR sendMessage("text", options)
    return originalSendMessage(DEFAULT_CHAT_ID, chatIdOrText, textOrOptions);
  } else {
    // User called: sendMessage(chatId, "text") OR sendMessage(chatId, "text", options)
    return originalSendMessage(chatIdOrText, textOrOptions, options);
  }
};

export default client;
