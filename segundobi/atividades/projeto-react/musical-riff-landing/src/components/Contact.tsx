import { FormEvent, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import Button from "./Button";

const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;

export default function Contact() {
  const captchaRef = useRef<ReCAPTCHA>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");

    if (siteKey && !captchaToken) {
      setStatus("Confirme que você não é um robô antes de enviar.");
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, captchaToken }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error ?? "Não foi possível enviar sua mensagem.");

      setStatus("Mensagem enviada! Obrigado por entrar em contato.");
      setName("");
      setEmail("");
      setMessage("");
      setCaptchaToken(null);
      captchaRef.current?.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Erro inesperado ao enviar.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-layout">
        <div className="contact-intro">
          <span className="section-kicker">CONTATO</span>
          <h2>Tem um projeto em mente?</h2>
          <p>Conta pra gente o que você está imaginando. Vamos transformar sua ideia em algo que tenha ritmo, identidade e personalidade.</p>
          <div className="contact-note">
            <span className="note-icon">✉</span>
            <div><strong>Vamos começar uma conversa</strong><span>Preencha o formulário e retornaremos assim que possível.</span></div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Seu nome</label>
          <input id="contact-name" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Como podemos te chamar?" required maxLength={100} />
          <label htmlFor="contact-email">Seu e-mail</label>
          <input id="contact-email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" required maxLength={254} />
          <label htmlFor="contact-message">Sua mensagem</label>
          <textarea id="contact-message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Escreva um pouco sobre sua ideia..." rows={5} required maxLength={5000} />
          {siteKey ? (
            <div className="captcha-wrap">
              <ReCAPTCHA
                ref={captchaRef}
                sitekey={siteKey}
                onChange={(token) => setCaptchaToken(token)}
                onExpired={() => setCaptchaToken(null)}
              />
            </div>
          ) : (
            <p className="captcha-hint">Configure VITE_RECAPTCHA_SITE_KEY e RECAPTCHA_SECRET_KEY para ativar o reCAPTCHA v2.</p>
          )}
          <Button text={isSending ? "Enviando..." : "Enviar mensagem"} type="submit" disabled={isSending} />
          {status && <p className="form-status" role="status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
