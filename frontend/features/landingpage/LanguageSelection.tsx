'use client';

import { useRouter } from "next/navigation";
import { useLanguage, Language } from "@/context/LanguageContext";
import { motion } from "motion/react";
import { Globe, Languages, Hand } from "lucide-react";

const LANG_OPTIONS = [
  {
    code: "vi" as Language,
    label: "Tiếng Việt",
    sub: "Vietnamese",
    icon: Globe,
    accent: "#8B1A00",
    bg: "from-red-900/90 to-amber-800/90",
    border: "border-amber-700/60",
    flag: "🇻🇳",
  },
  {
    code: "en" as Language,
    label: "English",
    sub: "International",
    icon: Languages,
    accent: "#1A3A7A",
    bg: "from-blue-900/90 to-indigo-800/90",
    border: "border-blue-700/60",
    flag: "🌐",
  },
  {
    code: "sign" as Language,
    label: "Ngôn ngữ ký hiệu",
    sub: "Sign Language",
    icon: Hand,
    accent: "#1A5A35",
    bg: "from-green-900/90 to-teal-800/90",
    border: "border-green-700/60",
    flag: "🤟",
  },
];

export default function LanguageSelection() {
  const router = useRouter();
  const { setLanguage } = useLanguage();

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    router.push("/home");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-amber-950"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1705823637026-92c0ef6d6222?w=1600&h=900&fit=crop&auto=format)`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      />
      {/* Layered overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Decorative pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #C07A25 0, #C07A25 1px, transparent 0, transparent 50%)`,
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-12 flex flex-col items-center">
        {/* Title block */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-4"
        >
          <div className="inline-flex items-center gap-2 bg-amber-700/40 border border-amber-600/40 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
            <span className="text-amber-300 text-sm font-medium tracking-wider uppercase" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              Di sản văn hóa Huế • Hue Cultural Heritage
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Hành Trình
            <br />
            <span className="text-amber-400">Thực Tế Ảo</span>
          </h1>
          <h2
            className="text-xl md:text-2xl text-amber-200/90 mb-3"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Khám phá Làng Nghề Truyền Thống Huế
          </h2>
          <p className="text-base text-white/60" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Virtual Reality Journey Through Hue Traditional Craft Villages
          </p>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-32 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mb-10"
        />

        {/* Language prompt */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-white/80 text-lg mb-8"
          style={{ fontFamily: "'Lora', serif" }}
        >
          Chọn ngôn ngữ của bạn / Select your language
        </motion.p>

        {/* Language cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
          {LANG_OPTIONS.map((lang, i) => {
            const Icon = lang.icon;
            return (
              <motion.button
                key={lang.code}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.6 }}
                onClick={() => handleSelect(lang.code)}
                className={`group relative overflow-hidden rounded-2xl border ${lang.border} backdrop-blur-md bg-gradient-to-b ${lang.bg} p-8 flex flex-col items-center gap-4 text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-black/50`}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl"
                  style={{ background: `radial-gradient(circle at center, ${lang.accent}, transparent)` }}
                />

                {/* Icon container */}
                <div
                  className="relative w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-2"
                  style={{ background: `${lang.accent}60`, border: `2px solid ${lang.accent}80` }}
                >
                  <span className="text-3xl">{lang.flag}</span>
                </div>

                <div className="text-center">
                  <p className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {lang.label}
                  </p>
                  <p className="text-white/60 text-sm" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                    {lang.sub}
                  </p>
                </div>

                <div
                  className="mt-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 group-hover:opacity-100 opacity-80"
                  style={{ background: `${lang.accent}99`, fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  Chọn / Select →
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12 text-center text-white/40 text-sm"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
        >
          Trải nghiệm văn hóa Huế qua công nghệ thực tế ảo • UNESCO Intangible Cultural Heritage
        </motion.p>
      </div>
    </div>
  );
}
