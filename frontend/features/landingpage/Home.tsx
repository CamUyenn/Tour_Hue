'use client';

import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { villages } from "@/data/villages";
import { Button } from "@/components/ui/button";
import { CheckCircle2, PlayCircle, Gift, ChevronRight, Scroll, Star } from "lucide-react";
import { motion } from "motion/react";

const VILLAGE_IMAGES: Record<string, string> = {
  "sinh-painting":
    "https://images.unsplash.com/photo-1574614366831-900f959788c9?w=600&h=380&fit=crop&auto=format",
  "thanh-tien-paper-flower":
    "https://images.unsplash.com/photo-1578409682213-e27b3355cad7?w=600&h=380&fit=crop&auto=format",
  "thuy-xuan-incense":
    "https://images.unsplash.com/photo-1480742440191-ab4ea2aac8e7?w=600&h=380&fit=crop&auto=format",
  "non-la-conical-hat":
    "https://images.unsplash.com/photo-1472087982327-49192446ed6b?w=600&h=380&fit=crop&auto=format",
  "phap-lam-enamel":
    "https://images.unsplash.com/photo-1668184599395-14e6a15fadcb?w=600&h=380&fit=crop&auto=format",
  "phuoc-tich-pottery":
    "https://images.unsplash.com/photo-1760894192884-37a7037200ba?w=600&h=380&fit=crop&auto=format",
  "a-luoi-weaving":
    "https://images.unsplash.com/photo-1676294990266-f6283e77ee48?w=600&h=380&fit=crop&auto=format",
  "kim-long-woodwork":
    "https://images.unsplash.com/photo-1679108229360-8b6e996d9034?w=600&h=380&fit=crop&auto=format",
};

const VILLAGE_ACCENT: Record<string, { from: string; to: string; badge: string }> = {
  "sinh-painting": { from: "#8B1A00", to: "#C05010", badge: "#FFD700" },
  "thanh-tien-paper-flower": { from: "#1A5A30", to: "#4A9A60", badge: "#FFB3D1" },
  "thuy-xuan-incense": { from: "#1E1640", to: "#3D2870", badge: "#C8AAFF" },
  "non-la-conical-hat": { from: "#1A3A70", to: "#3A70B0", badge: "#D4B860" },
  "phap-lam-enamel": { from: "#0E1060", to: "#2830D0", badge: "#FFD700" },
  "phuoc-tich-pottery": { from: "#5A2A10", to: "#A05020", badge: "#E8C09A" },
  "a-luoi-weaving": { from: "#1A3A10", to: "#3A7A20", badge: "#C8180A" },
  "kim-long-woodwork": { from: "#3A1A08", to: "#7A3A18", badge: "#D4A800" },
};

export default function Home() {
  const router = useRouter();
  const { language } = useLanguage();
  const { villageProgress, getCompletedVillagesCount } = useProgress();

  const lang = language === "sign" ? "vi" : language;

  const t = {
    vi: {
      title: "Khám Phá Làng Nghề Huế",
      subtitle: "Hành trình văn hóa số qua các làng nghề truyền thống",
      progress: "Tiến độ hành trình",
      completed: "đã hoàn thành",
      explore: "Khám phá",
      completed_badge: "Hoàn thành",
      rewards_btn: "Xem Phần Thưởng",
      start: "Bắt đầu hành trình",
      revisit: "Xem lại",
      villages: "làng nghề",
      journey_complete: "Hành trình hoàn thành",
    },
    en: {
      title: "Explore Hue Craft Villages",
      subtitle: "Digital cultural journey through traditional craft villages",
      progress: "Journey Progress",
      completed: "completed",
      explore: "Explore",
      completed_badge: "Completed",
      rewards_btn: "View Rewards",
      start: "Begin Journey",
      revisit: "Revisit",
      villages: "villages",
      journey_complete: "Journey complete",
    },
    sign: {
      title: "🏘️ Khám Phá Làng Nghề",
      subtitle: "👁️ Hành trình văn hóa qua thực tế ảo",
      progress: "📊 Tiến độ",
      completed: "✅ hoàn thành",
      explore: "🔍",
      completed_badge: "✅ Hoàn thành",
      rewards_btn: "🎁 Phần thưởng",
      start: "▶️ Bắt đầu",
      revisit: "🔄 Xem lại",
      villages: "làng nghề",
      journey_complete: "✅ Đã hoàn thành",
    },
  };

  const copy = t[language];
  const completedCount = getCompletedVillagesCount();
  const pct = Math.round((completedCount / villages.length) * 100);

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", background: "var(--background)" }}>
      {/* Header */}
      <header className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1A0800 0%, #5A1A00 50%, #8B3010 100%)" }}>
        {/* Pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #C07A25 0, #C07A25 1px, transparent 0, transparent 40%)`,
            backgroundSize: "14px 14px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-10">
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1
                  className="text-4xl md:text-5xl font-bold text-white mb-2 leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {copy.title}
                </h1>
                <p className="text-amber-300/80 text-lg" style={{ fontFamily: "'Lora', serif" }}>
                  {copy.subtitle}
                </p>
              </div>
              <Button
                onClick={() => router.push("/rewards")}
                className="flex items-center gap-2 bg-amber-600/20 hover:bg-amber-600/40 border border-amber-500/50 text-amber-200 rounded-xl"
              >
                <Gift className="w-4 h-4" />
                {copy.rewards_btn}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Progress bar */}
            <div className="mt-8 max-w-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-amber-200/80 text-sm">
                  {completedCount}/{villages.length} {copy.villages} {copy.completed}
                </span>
                <span className="text-amber-400 font-bold text-sm">{pct}%</span>
              </div>
              <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #C07A25, #F5B842)" }}
                />
              </div>
              {completedCount === villages.length && (
                <p className="mt-2 text-amber-300 text-sm flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {copy.journey_complete}!
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Villages grid */}
      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {villages.map((village, index) => {
            const prog = villageProgress[village.id];
            const isCompleted = prog?.completed || false;
            const hasActivity = prog?.activityCompleted || false;
            const quizScore = prog?.quizScore;
            const accent = VILLAGE_ACCENT[village.id];
            const imgUrl = VILLAGE_IMAGES[village.id];

            return (
              <motion.div
                key={village.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.12, duration: 0.6 }}
              >
                <div
                  className="group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                  style={{ background: "var(--card)", borderColor: "var(--border)" }}
                >
                  {/* Image area */}
                  <div className="relative h-56 overflow-hidden bg-amber-900">
                    <img
                      src={imgUrl}
                      alt={village.name[lang]}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(to top, ${accent.from}EE 0%, transparent 60%)` }}
                    />
                    {/* Village name on image */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h2
                        className="text-2xl font-bold text-white leading-tight"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {village.name[lang]}
                      </h2>
                    </div>
                    {/* Completion badge */}
                    {isCompleted && (
                      <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {copy.completed_badge}
                      </div>
                    )}
                  </div>

                  {/* Card body */}
                  <div className="p-5">
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted-foreground)", fontFamily: "'Lora', serif" }}>
                      {village.description[lang]}
                    </p>

                    {/* Progress indicators */}
                    <div className="flex gap-2 mb-5 flex-wrap">
                      {hasActivity && (
                        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-green-100 text-green-800 font-medium">
                          <CheckCircle2 className="w-3 h-3" />
                          {lang === "vi" ? "Hoạt động" : "Activity"}
                        </span>
                      )}
                      {quizScore !== undefined && (
                        <span
                          className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium"
                          style={{ background: `${accent.badge}30`, color: accent.from }}
                        >
                          <Scroll className="w-3 h-3" />
                          Quiz {quizScore}/5
                        </span>
                      )}
                    </div>

                    <Button
                      onClick={() => router.push(`/village/${village.id}`)}
                      className="w-full flex items-center justify-center gap-2 py-6 rounded-xl font-semibold text-white transition-all duration-200"
                      style={{
                        background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                        boxShadow: `0 4px 20px ${accent.from}40`,
                      }}
                    >
                      <PlayCircle className="w-5 h-5" />
                      {isCompleted ? copy.revisit : copy.start}
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
