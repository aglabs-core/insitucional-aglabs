import { WHATSAPP_CONTACT } from "./content";
import { requestChatReply } from "./chat-reply";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  offerContact?: boolean;
}

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Olá! 👋 Sou o assistente virtual da AG LABS. Como posso ajudar você hoje?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Quando o input recebe foco (ex: teclado mobile abriu), rola as mensagens
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const onFocus = () => setTimeout(() => scrollToBottom(), 300);
    el.addEventListener("focus", onFocus);
    return () => el.removeEventListener("focus", onFocus);
  }, [scrollToBottom]);

  // Ajuste para dispositivos móveis: observa visualViewport para reposicionar
  // o chat quando o teclado virtual aparece, evitando ficar escondido.
  useEffect(() => {
    const applyViewport = () => {
      const el = chatRef.current;
      const vv = (window as any).visualViewport;

      if (!el) return;

      if (vv) {
        const viewportHeight = vv.height;
        const offsetTop = vv.offsetTop || 0;
        // espaço inferior estimado (distância entre visualViewport.bottom e window.innerHeight)
        const keyboardOverlap = Math.max(0, window.innerHeight - (viewportHeight + offsetTop));

        // Detecta se é mobile
        const isMobileDevice = window.innerWidth < 640;

        if (isMobileDevice && keyboardOverlap > 50) {
          // Teclado aberto em mobile: ocupa toda a área visível
          el.style.position = 'fixed';
          el.style.top = `${offsetTop + 8}px`;
          el.style.bottom = 'auto';
          el.style.height = `${viewportHeight - 16}px`;
          el.style.left = '8px';
          el.style.right = '8px';
        } else if (isMobileDevice) {
          // Mobile sem teclado: altura quase completa
          el.style.position = 'fixed';
          el.style.top = '12px';
          el.style.bottom = '12px';
          el.style.height = 'auto';
          el.style.left = '16px';
          el.style.right = '16px';
        } else {
          // Desktop: limpa estilos inline para usar CSS padrão
          el.style.position = '';
          el.style.top = '';
          el.style.bottom = '';
          el.style.height = '';
          el.style.left = '';
          el.style.right = '';
        }
      } else {
        // limpa estilos quando não há visualViewport
        el.style.position = '';
        el.style.top = '';
        el.style.bottom = '';
        el.style.height = '';
        el.style.left = '';
        el.style.right = '';
      }
    };

    // aplica ao abrir
    if (isOpen) applyViewport();

    (window as any).visualViewport?.addEventListener?.("resize", applyViewport);
    (window as any).visualViewport?.addEventListener?.("scroll", applyViewport);
    window.addEventListener("resize", applyViewport);

    return () => {
      (window as any).visualViewport?.removeEventListener?.("resize", applyViewport);
      (window as any).visualViewport?.removeEventListener?.("scroll", applyViewport);
      window.removeEventListener("resize", applyViewport);
    };
  }, [isOpen]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading || sending.current) return;
    sending.current = true;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const content = await requestChatReply(signal => fetch("https://webhook.aglabs.api.br/webhook/siteaglabs", {
        method: "POST",
        signal,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
          sessionId: sessionId,
          timestamp: new Date().toISOString(),
        }),
      }));

      const assistantMessage: Message = {
        id: `assistant_${Date.now()}`,
        role: "assistant",
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        role: "assistant",
        content: "Não consegui confirmar a resposta. Se preferir, fale com a equipe pelo WhatsApp. O texto desta conversa fica fora do link.",
        offerContact: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      sending.current = false;
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="lp-widget">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="lp-widget-backdrop"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            ref={chatRef}
            className="lp-widget-window"
          >
            <div className="lp-widget-head">
              <span className="lp-widget-avatar">
                <img src="/atendente/logo-ag.png" alt="" width={48} height={30} />
              </span>
              <div>
                <h3>Assistente AG LABS</h3>
                <p>
                  {isLoading
                    ? "digitando..."
                    : messages[messages.length - 1]?.offerContact
                      ? "Resposta não confirmada"
                      : "Atendimento virtual"}
                </p>
              </div>
              <button type="button" onClick={onClose} aria-label="Fechar chat">
                <X aria-hidden="true" />
              </button>
            </div>

            <div className="lp-widget-messages">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`lp-widget-bubble ${message.role === "user" ? "lp-widget-sent" : "lp-widget-received"}`}
                >
                  <p role={message.offerContact ? "status" : undefined}>{message.content}</p>
                  {message.offerContact && (
                    <a href={WHATSAPP_CONTACT} target="_blank" rel="noopener noreferrer">
                      Abrir WhatsApp da AG LABS
                    </a>
                  )}
                  <small>
                    {message.timestamp.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                  </small>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="lp-widget-bubble lp-widget-received lp-widget-typing"
                  role="status"
                  aria-label="Digitando"
                >
                  <span /><span /><span />
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="lp-widget-form">
              <div>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-label="Mensagem para o assistente"
                  placeholder="Digite sua mensagem..."
                  disabled={isLoading}
                />
                <button type="button" onClick={sendMessage} disabled={!input.trim() || isLoading} aria-label="Enviar mensagem">
                  <Send aria-hidden="true" />
                </button>
              </div>
              <p>Pressione Enter para enviar • AG LABS AI</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// Context for global chatbot state
// Chatbot UI is exported as default from this file.
