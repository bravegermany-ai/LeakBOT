import { Telegraf, Markup } from "telegraf";

if (!process.env.BOT_TOKEN) {
  throw new Error("BOT_TOKEN fehlt");
}

const bot = new Telegraf(process.env.BOT_TOKEN);

/* =========================
   KONSTANTEN
========================= */
const VIP_STARS = 2500;
const VIP_CALLBACK = "VIP_2500";
const INFO_CALLBACK = "INFO";

/* =========================
   AGGRESSIVER/PERVERSER INFO-TEXT
========================= */
const INFO_TEXT = `
🔥 *Exklusive Influencer Leaks – nur für echte Freaks!* 🔥

Willst du die schmutzigen Geheimnisse, Nacktbilder und heißen Szenen deiner Lieblings-Influencer sehen? 😈
Hier gibt’s alles, was sonst niemand bekommt – behind-the-scenes, privat & unzensiert!

💥 Nur für Fans, die kein Blatt vor den Mund nehmen!
`;

/* =========================
   START
========================= */
bot.start(async (ctx) => {
  await ctx.reply(
    `👋 Willkommen! Dein VIP-Zugang wartet! ⭐️\n\nPreis: *${VIP_STARS} Telegram-Sterne*`,
    {
      parse_mode: "Markdown",
      reply_markup: Markup.inlineKeyboard([
        [Markup.button.callback("⭐️ VIP kaufen – 2.500 Stars", VIP_CALLBACK)],
        [Markup.button.callback("ℹ️ Info", INFO_CALLBACK)]
      ])
    }
  );
});

/* =========================
   VIP-ZAHLUNG
========================= */
bot.action(VIP_CALLBACK, async (ctx) => {
  await ctx.answerCbQuery("💳 Zahlung wird vorbereitet...");

  await ctx.replyWithInvoice({
    title: "VIP Zugang – 2.500 Stars",
    description: "VIP Zugang per Telegram-Sterne",
    payload: `VIP_2500_${ctx.from.id}`,
    provider_token: "", // Provider Token von BotFather
    currency: "XTR",
    prices: [
      { label: "VIP – 2.500 Stars", amount: VIP_STARS }
    ]
  });
});

/* =========================
   INFO-TEXT
========================= */
bot.action(INFO_CALLBACK, async (ctx) => {
  await ctx.answerCbQuery();
  await ctx.reply(INFO_TEXT, { parse_mode: "Markdown" });
});

/* =========================
   PAYMENT EVENTS
========================= */
bot.on("pre_checkout_query", (ctx) =>
  ctx.answerPreCheckoutQuery(true)
);

bot.on("successful_payment", async (ctx) => {
  await ctx.reply("✅ *Zahlung erfolgreich!* Willkommen im VIP-Bereich!", { parse_mode: "Markdown" });
});

/* =========================
   START BOT
========================= */
bot.launch({ dropPendingUpdates: true });
console.log("🤖 BOT GESTARTET");

/* =========================
   SHUTDOWN
========================= */
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));

bot.catch((err) => {
  console.error("BOT FEHLER:", err);
});
