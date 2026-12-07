import React, { useState } from 'react';
import { MessageCircle, MessageSquare, Send, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { ChatMessage, Language } from '../types/cafe';

interface ChatSupportWidgetProps {
  lang: Language;
}

export const ChatSupportWidget: React.FC<ChatSupportWidgetProps> = ({ lang }) => {
  const copy = UI_COPY[lang].chat;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'concierge',
      text:
        lang === 'ur'
          ? 'السلام علیکم! دی پویلین کیفے میں خوش آمدید۔ میں آپ کی مینیو، ٹیبل بکنگ یا آرڈر میں کیا مدد کر سکتا ہوں؟'
          : 'Assalam-o-Alaikum! Welcome to The Pavilion Cafe. Ask me about our daily menu, outdoor seating, timing (4:30 PM – 1:00 AM), or delivery.',
      timestamp: 'Now',
    },
  ]);

  const replyFor = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('time') || q.includes('open') || q.includes('hour') || q.includes('ٹائم')) {
      return lang === 'ur'
        ? 'ہم روزانہ شام 4:30 بجے سے رات 1:00 بجے تک کھلے رہتے ہیں۔'
        : 'We are open daily from 4:30 PM until 1:00 AM for lunch, evening coffee, dinner, and late-night delivery.';
    }
    if (q.includes('address') || q.includes('location') || q.includes('where') || q.includes('پتہ')) {
      return lang === 'ur'
        ? CAFE_INFO.addressUr
        : `Find us at ${CAFE_INFO.addressEn}. Call us anytime on ${CAFE_INFO.phoneDisplay}.`;
    }
    if (q.includes('biryani') || q.includes('burger') || q.includes('shake') || q.includes('menu')) {
      return lang === 'ur'
        ? 'ہمارے پاس برگرز، ریپس، ونگز، زعفرانی بریانی، پلاؤ، لوڈڈ فرائز، بیلجین چاکلیٹ شیک اور کافی دستیاب ہیں۔'
        : 'Our kitchen serves Smash Burgers (PKR 790–1,150), Saffron Biryani (PKR 850), Honey BBQ Wings, Loaded Fries, and Belgian Chocolate Shakes (PKR 690).';
    }
    if (q.includes('delivery') || q.includes('whatsapp') || q.includes('ڈیلیوری')) {
      return lang === 'ur'
        ? `گوجرانوالہ کینٹ اور DOHS فیز 2 میں ڈیلیوری دستیاب ہے۔ واٹس ایپ: ${CAFE_INFO.whatsappDisplay}`
        : `Home delivery is active across Phase II Cantt, DOHS & Gujranwala! Reach our live desk on WhatsApp at ${CAFE_INFO.whatsappDisplay}.`;
    }
    return lang === 'ur'
      ? `آپ کا پیغام موصول ہو گیا۔ فوری مدد کے لیے نیچے واٹس ایپ بٹن دبائیں یا ${CAFE_INFO.phoneDisplay} پر کال کریں۔`
      : `Thanks for reaching out! You can book a table, track orders live in-app, or message our team directly on WhatsApp (${CAFE_INFO.whatsappDisplay}).`;
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: now,
    };
    const botMsg: ChatMessage = {
      id: `c-${Date.now() + 1}`,
      sender: 'concierge',
      text: replyFor(trimmed),
      timestamp: now,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={copy.title}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] shadow-lg text-xs font-semibold transition-transform hover:scale-[1.02]"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">{copy.title}</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 rounded-2xl bg-[#F4E4C8] border border-[#C9A472] shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
          <div className="px-4 py-3 bg-[#592B15] text-[#FBF3E6] flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">{copy.title}</p>
              <p className="text-[11px] text-[#DFC296]">{copy.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close concierge chat"
              className="w-7 h-7 rounded-md hover:bg-white/15 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                  m.sender === 'user'
                    ? 'ms-auto bg-[#8E481F] text-[#FBF3E6]'
                    : 'bg-[#FBF3E6] text-[#2A1810] border border-[#C9A472]/50'
                }`}
              >
                <p>{m.text}</p>
              </div>
            ))}
          </div>

          {/* Quick Topic Chips */}
          <div className="px-3 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              lang === 'ur' ? 'ٹائمنگ؟' : 'Timings?',
              lang === 'ur' ? 'لوکیشن؟' : 'Address?',
              lang === 'ur' ? 'ڈیلیوری؟' : 'Delivery?',
            ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="px-2.5 py-1 rounded-md bg-[#DFC49B] hover:bg-[#D1B07F] text-[#3A1B0D] text-[11px] font-semibold whitespace-nowrap shrink-0"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 bg-[#EAD4B2] border-t border-[#C9A472]/50 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder}
              className="flex-1 rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3 py-2 text-xs text-[#2A1810] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={copy.send}
              className="w-8 h-8 rounded-lg bg-[#592B15] text-[#FBF3E6] flex items-center justify-center shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <a
            href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 bg-[#495722] text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#3A461A]"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>
              {copy.whatsappHandoff} ({CAFE_INFO.whatsappDisplay})
            </span>
          </a>
        </div>
      )}
    </div>
  );
};
