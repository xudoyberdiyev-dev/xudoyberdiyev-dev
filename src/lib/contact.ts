import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Contact formasi → Telegram botingizga xabar.
 * Token faqat serverda ishlatiladi, brauzerga chiqmaydi.
 *
 * Sozlash (.env yoki hosting'dagi Environment Variables):
 *   TELEGRAM_BOT_TOKEN=123456:ABC...   (@BotFather dan)
 *   TELEGRAM_CHAT_ID=123456789         (o'zingizning chat ID — @userinfobot dan)
 */

const ContactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  contact: z.string().trim().min(3).max(150),
  type: z.string().trim().max(50).optional(),
  message: z.string().trim().min(5).max(3000),
  /** Honeypot: odam to'ldirmaydi, bot to'ldiradi */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof ContactSchema>;

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const sendContact = createServerFn({ method: "POST" })
  .validator((data: unknown) => ContactSchema.parse(data))
  .handler(async ({ data }) => {
    const token = process.env["TELEGRAM_BOT_TOKEN"];
    const chatId = process.env["TELEGRAM_CHAT_ID"];
    if (!token || !chatId) {
      console.error("Contact form: TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set");
      throw new Error("NOT_CONFIGURED");
    }

    const text = [
      "<b>📩 Portfolio — yangi xabar</b>",
      "",
      `<b>Ism:</b> ${escapeHtml(data.name)}`,
      `<b>Aloqa:</b> ${escapeHtml(data.contact)}`,
      data.type ? `<b>Loyiha turi:</b> ${escapeHtml(data.type)}` : "",
      "",
      escapeHtml(data.message),
    ]
      .filter((l, i, a) => l !== "" || a[i - 1] !== "")
      .join("\n");

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
    });
    if (!res.ok) {
      console.error("Telegram API error", res.status, await res.text().catch(() => ""));
      throw new Error("SEND_FAILED");
    }
    return { ok: true as const };
  });
