'use client';

import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { rewards } from "@/data/villages";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowLeft, Gift, Lock, Hotel, ShoppingBag, Coffee, MapPin, Copy, CheckCircle2, Star, Unlock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const REWARD_ICONS: Record<string, React.ElementType> = {
  homestay: Hotel,
  souvenir: ShoppingBag,
  cafe: Coffee,
  tour: MapPin,
  restaurant: Coffee,
  spa: Gift,
};

const REWARD_COLORS: Record<string, { from: string; to: string }> = {
  homestay: { from: "#8B1A00", to: "#C05010" },
  souvenir: { from: "#1A5A30", to: "#4A9A60" },
  cafe: { from: "#5A3800", to: "#A07020" },
  tour: { from: "#1A3A7A", to: "#3A70B0" },
  restaurant: { from: "#4A1A5A", to: "#8A3AAA" },
  spa: { from: "#1A4A5A", to: "#3A8AAA" },
};

export default function Rewards() {
  const router = useRouter();
  const { language } = useLanguage();
  const { unlockedRewards, getCompletedVillagesCount } = useProgress();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "mine">("all");

  const lang = language === "sign" ? "vi" : (language as "vi" | "en");

  const t = {
    vi: { back: "Quay lại", title: "Phần Thưởng", subtitle: "Voucher và ưu đãi từ đối tác địa phương Huế", completed: "Đã hoàn thành", villages: "làng nghề", unlocked: "Đã mở khóa", locked: "Chưa mở khóa", lockedDesc: "Hoàn thành thêm làng nghề để mở khóa", copy: "Sao chép mã", copied: "Đã sao chép!", all: "Tất cả", mine: "Của tôi", noMine: "Chưa có phần thưởng nào. Hoàn thành các làng nghề để nhận voucher!", voucher: "Mã voucher" },
    en: { back: "Back", title: "Rewards", subtitle: "Vouchers & offers from local Hue partners", completed: "Completed", villages: "villages", unlocked: "Unlocked", locked: "Locked", lockedDesc: "Complete more villages to unlock", copy: "Copy Code", copied: "Copied!", all: "All Rewards", mine: "My Rewards", noMine: "No rewards yet. Complete villages to earn vouchers!", voucher: "Voucher code" },
    sign: { back: "⬅️", title: "🎁 Phần Thưởng", subtitle: "🎟️ Voucher từ đối tác địa phương", completed: "✅", villages: "làng", unlocked: "🔓", locked: "🔒", lockedDesc: "⚠️ Hoàn thành thêm làng nghề", copy: "📋 Sao chép", copied: "✅ Đã copy!", all: "📦 Tất cả", mine: "🎁 Của tôi", noMine: "⚠️ Chưa có phần thưởng!", voucher: "🎫 Mã voucher" },
  };
  const copy = t[language];

  const completedCount = getCompletedVillagesCount();
  const unlockedList = rewards.filter((r) => unlockedRewards[r.id]);
  const displayList = filter === "mine" ? unlockedList : rewards;

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(copy.copied);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {/* Header */}
      <header
        className="relative overflow-hidden py-10 px-4 shadow-lg"
        style={{ background: "linear-gradient(135deg, #1A0840 0%, #3A1A7A 50%, #6A3AA8 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `repeating-linear-gradient(45deg, #C07A25 0, #C07A25 1px, transparent 0, transparent 40%)`, backgroundSize: "14px 14px" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <Button variant="ghost" className="text-white/70 hover:text-white hover:bg-white/10 mb-5 gap-2"
            onClick={() => router.push("/home")}>
            <ArrowLeft className="w-5 h-5" />
            {copy.back}
          </Button>
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              {copy.title}
            </h1>
            <p className="text-purple-200/80" style={{ fontFamily: "'Lora', serif" }}>{copy.subtitle}</p>
          </motion.div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {[
            { label: `${copy.completed} ${copy.villages}`, value: completedCount, color: "#8B1A00" },
            { label: copy.unlocked, value: unlockedList.length, color: "#22c55e" },
            { label: copy.locked, value: rewards.length - unlockedList.length, color: "#6B5232" },
          ].map((stat, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 text-center border"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <p className="text-4xl font-black mb-1" style={{ color: stat.color, fontFamily: "'Playfair Display', serif" }}>
                {stat.value}
              </p>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 bg-black/5 p-1 rounded-xl w-fit">
          {(["all", "mine"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f ? "bg-white shadow text-purple-900" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {f === "all" ? `${copy.all} (${rewards.length})` : `${copy.mine} (${unlockedList.length})`}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {filter === "mine" && unlockedList.length === 0 ? (
          <div className="rounded-2xl border p-16 text-center" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <Gift className="w-16 h-16 mx-auto mb-4" style={{ color: "var(--muted-foreground)" }} />
            <p className="text-lg" style={{ fontFamily: "'Lora', serif", color: "var(--muted-foreground)" }}>{copy.noMine}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayList.map((reward, index) => {
              const isUnlocked = unlockedRewards[reward.id];
              const Icon = REWARD_ICONS[reward.type] ?? Gift;
              const col = REWARD_COLORS[reward.type] ?? { from: "#6B5232", to: "#A07A40" };

              return (
                <motion.div
                  key={reward.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div
                    className={`rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                      isUnlocked ? "hover:-translate-y-1 hover:shadow-2xl" : "opacity-60"
                    }`}
                    style={{
                      background: "var(--card)",
                      borderColor: isUnlocked ? `${col.from}40` : "var(--border)",
                    }}
                  >
                    {/* Image/Icon band */}
                    <div
                      className="relative h-28 flex items-center justify-center"
                      style={{ background: isUnlocked ? `linear-gradient(135deg, ${col.from}, ${col.to})` : "var(--muted)" }}
                    >
                      <Icon className="w-14 h-14 text-white/80" />
                      {isUnlocked ? (
                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-green-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                          <Unlock className="w-3 h-3" />
                          {copy.unlocked}
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-t-2xl">
                          <Lock className="w-10 h-10 text-white/60" />
                        </div>
                      )}
                      {/* Discount badge */}
                      <div
                        className="absolute -bottom-4 left-4 px-3 py-1.5 rounded-full text-sm font-bold text-white shadow-lg"
                        style={{ background: `linear-gradient(135deg, ${col.from}, ${col.to})` }}
                      >
                        {reward.discount}
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5 pt-7">
                      <span
                        className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2 border"
                        style={{ color: col.from, borderColor: `${col.from}40`, background: `${col.from}10` }}
                      >
                        {reward.partner}
                      </span>
                      <h3 className="font-bold text-base mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {reward.title[lang]}
                      </h3>
                      <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted-foreground)", fontFamily: "'Lora', serif" }}>
                        {reward.description[lang]}
                      </p>

                      {isUnlocked ? (
                        <div className="space-y-2">
                          <div
                            className="p-3 rounded-xl"
                            style={{ background: `${col.from}0F`, border: `1.5px dashed ${col.from}60` }}
                          >
                            <p className="text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>{copy.voucher}</p>
                            <p className="text-xl font-mono font-bold tracking-widest" style={{ color: col.from }}>
                              {reward.code}
                            </p>
                          </div>
                          <button
                            onClick={() => handleCopy(reward.code)}
                            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all hover:bg-black/5"
                            style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
                          >
                            {copiedCode === reward.code ? (
                              <><CheckCircle2 className="w-4 h-4 text-green-600" />{copy.copied}</>
                            ) : (
                              <><Copy className="w-4 h-4" />{copy.copy}</>
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className="p-3 rounded-xl text-center" style={{ background: "var(--muted)" }}>
                          <Lock className="w-5 h-5 mx-auto mb-1" style={{ color: "var(--muted-foreground)" }} />
                          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{copy.lockedDesc}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
