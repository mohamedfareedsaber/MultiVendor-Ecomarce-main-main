import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  FiSend,
  FiCpu,
  FiSearch,
  FiShoppingBag,
  FiPackage,
  FiStar,
  FiAlertCircle,
  FiLoader,
  FiShield,
  FiGlobe,
  FiZap,
  FiHeart,
  FiGrid,
} from "react-icons/fi";
import Headers from "../Headers";
import Footer from "../Footer";

const API_BASE =
  process.env.REACT_APP_API_BASE_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://ecommerce.yeniseycloud.com");

const suggestions = [
  { icon: <FiShoppingBag />, text: "اعرض أحدث المنتجات" },
  { icon: <FiSearch />, text: "هات المنتجات اللي عندكم" },
  { icon: <FiGrid />, text: "اعرض الأقسام" },
  { icon: <FiStar />, text: "What are the top rated products?" },
  { icon: <FiPackage />, text: "اعرض طلباتي" },
  { icon: <FiHeart />, text: "اعرض المفضلة" },
];

const initialAssistantMessage = `أهلًا بك 👋

أنا مساعد المتجر الذكي.
اسألني بالعربي العامي، العربية الفصحى، أو English عن:

• المنتجات والأسعار والخصومات
• الأقسام والبراندات
• أفضل الترشيحات والتقييمات
• طلباتك وحالة التوصيل
• سلة الشراء والمفضلة

كل بيانات المتجر تُقرأ من قاعدة البيانات فقط.`;

const AiAssistant = () => {
  const chatBoxRef = useRef(null);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: initialAssistantMessage,
      source: "system",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    const box = chatBoxRef.current;
    if (!box) return;

    box.scrollTo({
      top: box.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length, loading]);

  const sendMessage = async (e, customText) => {
    if (e) e.preventDefault();

    const text = (customText || message).trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setMessage("");
    setServerError("");
    setLoading(true);

    try {
      // قراءة التوكن مباشرة للحصول على أحدث توكن مخزن بالـ Storage
      const currentToken = localStorage.getItem("customerToken") || localStorage.getItem("token");
      console.log("Sending Request with Authorization Token:", currentToken);

      const { data } = await axios.post(
        `${API_BASE}/api/ai/assistant`,
        { message: text },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: currentToken ? `Bearer ${currentToken}` : "",
          },
          withCredentials: true,
          timeout: 35000,
        }
      );

      if (!data?.success) {
        throw new Error(data?.error || data?.message || "AI request failed");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data?.reply || "لم أجد رد مناسب حالياً.",
          source: data?.source,
          intent: data?.intent,
          meta: data?.meta,
        },
      ]);
    } catch (error) {
      const errorMessage =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Connection error";

      setServerError(errorMessage);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "حصل خطأ في الاتصال بالمساعد.\n\nراجع السيرفر أو رابط API.\nReason: " +
            errorMessage,
          source: "error",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Headers />

      <main className="min-h-screen bg-[#F5F7FB] overflow-hidden">
        <section className="relative bg-[#0B1020] text-white">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full bg-[#FF6B35]/25 blur-3xl" />
            <div className="absolute bottom-0 left-10 w-[300px] h-[300px] rounded-full bg-[#059473]/25 blur-3xl" />
          </div>

          <div className="relative max-w-[1250px] mx-auto px-4 sm:px-6 py-12 md:py-16">
            <div className="grid lg:grid-cols-[1fr_420px] gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm text-white/80">
                  <FiCpu className="text-[#FF6B35]" />
                  Database-only Commerce Assistant
                </span>

                <h1 className="mt-5 text-3xl md:text-5xl font-black leading-tight">
                  مساعد ذكي يفهم العميل ويقرأ من قاعدة البيانات فقط
                </h1>

                <p className="mt-4 max-w-2xl text-white/70 leading-8">
                  اسأله بأي صيغة: عامية، فصحى، أو إنجليزي. يرد على المنتجات،
                  الأقسام، الطلبات، السلة، المفضلة والتقييمات بدون اختراع بيانات.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 border border-white/10 text-sm">
                    <FiGlobe /> Arabic + English + عامية
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 border border-white/10 text-sm">
                    <FiShield /> No Fake Products
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 border border-white/10 text-sm">
                    <FiZap /> Direct MongoDB Data
                  </span>
                </div>
              </div>

              <div className="hidden lg:block rounded-3xl bg-white/10 border border-white/10 p-5 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF6B35] flex items-center justify-center">
                    <FiCpu size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold">Yensey Commerce AI</h3>
                    <p className="text-sm text-white/60">
                      Production-ready shopping assistant
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-sm">
                  <div className="bg-white text-[#111827] rounded-2xl rounded-bl-sm p-4">
                    اعرض أحدث المنتجات
                  </div>
                  <div className="bg-[#059473] text-white rounded-2xl rounded-br-sm p-4 mr-8">
                    What are the top rated products?
                  </div>
                  <div className="bg-white text-[#111827] rounded-2xl rounded-bl-sm p-4">
                    هات طلباتي وحالة التوصيل
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1250px] mx-auto px-4 sm:px-6 -mt-7 relative z-10 pb-14">
          <div className="grid lg:grid-cols-[330px_1fr] gap-6">
            <aside className="bg-white rounded-3xl shadow-xl border border-slate-100 p-5 h-fit">
              <h2 className="text-lg font-black text-[#111827]">Quick Actions</h2>

              <p className="text-sm text-slate-500 mt-2 leading-6">
                جرّب أسئلة جاهزة أو اكتب سؤالك بأي لغة.
              </p>

              <div className="mt-5 space-y-3">
                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => sendMessage(null, item.text)}
                    disabled={loading}
                    className="w-full text-right flex items-center gap-3 p-4 rounded-2xl bg-[#F8FAFC] hover:bg-[#FFF1EB] border border-slate-100 transition group disabled:opacity-60"
                  >
                    <span className="w-10 h-10 rounded-xl bg-white text-[#FF6B35] flex items-center justify-center shadow-sm group-hover:bg-[#FF6B35] group-hover:text-white transition">
                      {item.icon}
                    </span>
                    <span className="text-sm font-bold text-[#111827]">
                      {item.text}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-100">
                <h3 className="font-black text-sm text-[#111827] mb-2">
                  Data Rules
                </h3>
                <p className="text-xs text-slate-500 leading-6">
                  المساعد لا يخترع منتجات أو أقسام أو أسعار. أي رد متعلق بالمتجر
                  مبني على البيانات المتاحة من الـ API والـ database فقط.
                </p>
              </div>

              {serverError && (
                <div className="mt-5 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-700 text-sm leading-6 flex gap-2">
                  <FiAlertCircle className="mt-1 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}
            </aside>

            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden min-h-[700px] flex flex-col">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#059473] text-white flex items-center justify-center">
                    <FiCpu size={24} />
                  </div>

                  <div>
                    <h2 className="font-black text-[#111827]">
                      AI Conversation
                    </h2>
                    <p className="text-xs text-slate-500">
                      Database-only answers for store data
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold">
                  Online
                </span>
              </div>

              <div
                ref={chatBoxRef}
                className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#F8FAFC] space-y-4"
              >
                {messages.map((m, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      m.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] md:max-w-[72%] px-5 py-4 rounded-3xl text-sm md:text-base leading-8 shadow-sm whitespace-pre-line ${
                        m.role === "user"
                          ? "bg-[#059473] text-white rounded-br-md"
                          : "bg-white border border-slate-100 text-[#111827] rounded-bl-md"
                      }`}
                    >
                      {m.text}

                      {m.role === "assistant" && m.source && m.source !== "system" && (
                        <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] leading-5 text-slate-400">
                          Source: {m.source}
                          {m.intent ? ` • Intent: ${m.intent}` : ""}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-100 text-[#111827] rounded-3xl rounded-bl-md px-5 py-4 shadow-sm flex items-center gap-3">
                      <FiLoader className="animate-spin text-[#059473]" />
                      <span>Loading real store data...</span>
                    </div>
                  </div>
                )}
              </div>

              <form
                onSubmit={sendMessage}
                className="p-4 border-t border-slate-100 bg-white"
              >
                <div className="flex gap-3">
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتب سؤالك هنا... مثال: اعرض أحدث المنتجات"
                    className="flex-1 h-[56px] rounded-2xl bg-[#F8FAFC] border border-slate-200 px-4 outline-none focus:border-[#059473] transition text-right"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-[56px] h-[56px] rounded-2xl bg-[#FF6B35] text-white flex items-center justify-center disabled:opacity-60 hover:bg-[#e85f2f] transition shadow-lg shadow-orange-500/20"
                  >
                    <FiSend size={22} />
                  </button>
                </div>

                <p className="mt-3 text-xs text-slate-400 text-center">
                  Store answers are database-only. Login is required for orders, cart, and wishlist.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default AiAssistant;