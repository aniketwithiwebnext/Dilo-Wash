import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Phone, MessageCircle } from "lucide-react";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Namaste! 🌶️ Welcome to **Dilo Wash**. I am your premium AI snacking assistant. Ask me anything about our hand-stirred spices, matching tea combos, free delivery across Canada, or valid coupon codes!"
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);

  const listEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (listEndRef.current) {
      listEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = { role: "user", text: text };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history: [...messages, userMsg] }),
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with proxy backend");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", text: data.text }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "I encountered a minor packing issue. Please ensure your `GEMINI_API_KEY` is loaded in your Secrets panel or try again in a second!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* 1. Closed Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-gradient-to-tr from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-105 duration-200 cursor-pointer border border-white/20 relative group"
          id="dw-chatbot-launcher"
        >
          <MessageCircle size={26} className="animate-pulse" />
          <span className="absolute right-full mr-3 bg-amber-950 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-lg border border-orange-100/15 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Chat with Snack Expert! 🌶️
          </span>
        </button>
      )}

      {/* 2. Expanded Chat Dialog */}
      {isOpen && (
        <div 
          className="w-[320px] sm:w-[380px] h-[480px] bg-white border border-orange-100 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-200"
          id="dw-chatbot-window"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-red-800 to-amber-950 p-4 text-white flex items-center justify-between border-b border-orange-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center font-bold text-sm">
                🌶️
              </div>
              <div>
                <h3 className="font-extrabold text-xs tracking-tight">Dilo Wash Expert</h3>
                <span className="text-[9px] text-amber-300 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-ping" />
                  <span>Online & Ready</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-white/80 hover:text-white hover:bg-white/10 rounded transition-all cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-orange-50/10">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
              >
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed font-light ${
                    msg.role === "user"
                      ? "bg-red-700 text-white rounded-tr-none font-medium"
                      : "bg-white text-amber-950 border border-orange-100 rounded-tl-none shadow-sm"
                  }`}
                >
                  {/* Clean linebreaks formatting */}
                  {msg.text.split("\n").map((para, pIdx) => (
                    <p key={pIdx} className={pIdx > 0 ? "mt-1.5" : ""}>
                      {para.replace(/\*\*(.*?)\*\*/g, "$1")}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Typing status bubble */}
            {loading && (
              <div className="mr-auto flex items-center gap-1.5 bg-white border border-orange-100 px-3 py-2.5 rounded-2xl rounded-tl-none text-xs text-amber-600 shadow-sm animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-red-700 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-red-700 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-red-700 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Interactive Fast Suggestion Chips */}
          <div className="px-3 py-2 bg-orange-50/20 border-t border-orange-100 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            <button
              onClick={() => handleSuggestClick("Suggest a spicy snack pack")}
              className="px-2.5 py-1 bg-white border border-orange-100 text-[10px] text-amber-900 font-bold rounded-full hover:bg-red-50/50 cursor-pointer"
            >
              Recommend spicy! 🌶️
            </button>
            <button
              onClick={() => handleSuggestClick("Is there a coupon code?")}
              className="px-2.5 py-1 bg-white border border-orange-100 text-[10px] text-amber-900 font-bold rounded-full hover:bg-red-50/50 cursor-pointer"
            >
              Coupon codes? 🎫
            </button>
            <button
              onClick={() => handleSuggestClick("What is your support phone number?")}
              className="px-2.5 py-1 bg-white border border-orange-100 text-[10px] text-amber-900 font-bold rounded-full hover:bg-red-50/50 cursor-pointer"
            >
              Contact support 📞
            </button>
          </div>

          {/* Form Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputVal);
            }}
            className="p-3 border-t border-orange-50 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about spices, orders..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-amber-50/40 border border-orange-100 rounded-xl px-3 py-2 text-xs text-amber-950 outline-none focus:border-amber-300"
            />
            <button
              type="submit"
              className="w-8.5 h-8.5 bg-red-700 hover:bg-red-600 text-white rounded-lg flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              <Send size={13} />
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
