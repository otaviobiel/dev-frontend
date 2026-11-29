import type { Handler, HandlerEvent } from "@netlify/functions";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  captchaToken?: string | null;
}

const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? "";
const corsHeaders = (origin: string) => ({
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN || origin || "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
});

function response(statusCode: number, origin: string, body: object) {
  return { statusCode, headers: corsHeaders(origin), body: JSON.stringify(body) };
}

const handler: Handler = async (event: HandlerEvent) => {
  const origin = event.headers.origin ?? event.headers.Origin ?? "";

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders(origin), body: "" };
  }
  if (event.httpMethod !== "POST") {
    return response(405, origin, { error: "Método não permitido." });
  }

  let payload: ContactPayload;
  try {
    payload = JSON.parse(event.body ?? "{}") as ContactPayload;
  } catch {
    return response(400, origin, { error: "Body inválido." });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const message = payload.message?.trim() ?? "";
  const captchaToken = payload.captchaToken ?? "";

  if (!name || !email || !message) {
    return response(422, origin, { error: "Preencha nome, e-mail e mensagem." });
  }
  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return response(422, origin, { error: "Um ou mais campos excedem o limite permitido." });
  }
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
    return response(422, origin, { error: "E-mail inválido." });
  }

  // Quando as chaves do reCAPTCHA estão configuradas, a validação é obrigatória no servidor.
  if (process.env.RECAPTCHA_SECRET_KEY) {
    if (!captchaToken) return response(422, origin, { error: "Confirme o reCAPTCHA." });
    try {
      const captchaResponse = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET_KEY,
          response: captchaToken,
        }),
      });
      const captchaResult = await captchaResponse.json() as { success?: boolean };
      if (!captchaResult.success) return response(422, origin, { error: "Validação do reCAPTCHA falhou." });
    } catch {
      return response(502, origin, { error: "Não foi possível validar o reCAPTCHA." });
    }
  }

  const required = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "CONTACT_EMAIL"];
  if (required.some((key) => !process.env[key])) {
    return response(500, origin, { error: "O serviço de e-mail ainda não foi configurado no Netlify." });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `Musical Riff <${process.env.SMTP_USER}>`,
      replyTo: email,
      to: process.env.CONTACT_EMAIL,
      subject: "[Musical Riff] Nova mensagem da Landing Page",
      text: `Nome: ${name}\\nE-mail: ${email}\\n\\nMensagem:\\n${message}`,
      html: `<h2>Nova mensagem de contato — Musical Riff</h2><p><strong>Nome:</strong> ${escapeHtml(name)}</p><p><strong>E-mail:</strong> ${escapeHtml(email)}</p><p><strong>Mensagem:</strong></p><p>${escapeHtml(message).replace(/\\n/g, "<br>")}</p>`,
    });
    return response(200, origin, { message: "E-mail enviado com sucesso." });
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    return response(500, origin, { error: "Falha ao enviar o e-mail. Tente novamente mais tarde." });
  }
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[char] ?? char);
}

export { handler };
