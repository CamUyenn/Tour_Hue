'use client';

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { villages } from "@/data/villages";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Hand, X, BookOpen, Workflow, Palette, CheckCircle2, MessageCircle, Volume2, VolumeX, CalendarDays, Clock3, Users, ChevronRight, SquareCheckBig } from "lucide-react";
import { motion } from "framer-motion";
import PaintingActivity from "@/features/activities/PaintingActivity";
import SequencingActivity from "@/features/activities/SequencingActivity";
import IncenseActivity from "@/features/activities/IncenseActivity";
import CraftingActivity from "@/features/activities/CraftingActivity";
// Đảm bảo bạn đã có các file EnamelActivity, PotteryActivity, WeavingActivity, WoodworkActivity
// Nếu chưa có, hãy tạm thời comment lại các import và renderActivity bên dưới
import EnamelActivity from "@/features/activities/EnamelActivity";
import PotteryActivity from "@/features/activities/PotteryActivity";
import WeavingActivity from "@/features/activities/WeavingActivity";
import WoodworkActivity from "@/features/activities/WoodworkActivity";

// ─── Scene configurations ──────────────────────────────────────────────────
type LangKey = "vi" | "en";

interface SceneConfig {
  bgStyle: React.CSSProperties;
  clothingColor: string;
  isFemale: boolean;
  greeting: Record<LangKey, string>;
  signGreeting: string;
  particles: string[];
}

const round = (value: number) => Math.round(value);

const SCENES: Record<string, SceneConfig> = {
  "sinh-painting": {
    bgStyle: { background: "linear-gradient(180deg, #120600 0%, #5A1500 45%, #B03008 80%, #D05010 100%)" },
    clothingColor: "#7A1800",
    isFemale: false,
    greeting: {
      vi: "Xin chào! Tôi là nghệ nhân Lê Văn Sửu — 72 tuổi, hơn 50 năm gắn bó với tranh dân gian Sình. Mỗi nét vẽ, mỗi màu sắc đều mang tâm hồn của người nghệ nhân. Tranh Sình không chỉ là hình vẽ mà còn là câu chuyện văn hóa ngàn năm của cha ông để lại.",
      en: "Hello! I am artisan Le Van Suu — 72 years old, devoted over 50 years to Sinh folk painting. Each stroke and colour carries the craftsman's soul. Sinh paintings are not mere images — they are thousand-year cultural stories from our ancestors.",
    },
    signGreeting: "👋 Xin chào!\n🎨 Nghệ nhân Lê Văn Sửu\n👴 72 tuổi • 50+ năm nghề\n🖌️ Tranh dân gian Sình\n📜 Di sản UNESCO 2021",
    particles: ["🖌️", "📜", "✨", "🔴", "🖌️"],
  },
  "thanh-tien-paper-flower": {
    bgStyle: { background: "linear-gradient(180deg, #050F0A 0%, #0F3D20 45%, #2A7A40 80%, #4AAA65 100%)" },
    clothingColor: "#1A5A2A",
    isFemale: true,
    greeting: {
      vi: "Chào mừng đến làng Thanh Tiên! Tôi là nghệ nhân Phan Thị Tuyết — thế hệ thứ năm làm hoa giấy. Mỗi cánh hoa được tạo hình từ đôi bàn tay khéo léo, mang đến niềm vui và may mắn cho mọi nhà mỗi dịp Tết đến xuân về.",
      en: "Welcome to Thanh Tien village! I am artisan Phan Thi Tuyet — 5th generation paper flower maker. Each petal shaped by skilled hands brings joy and luck to every home at Tet.",
    },
    signGreeting: "👋 Chào mừng!\n🌸 Phan Thị Tuyết\n👵 65 tuổi • Thế hệ thứ 5\n🌺 Hoa giấy Thanh Tiên\n🎊 Biểu tượng Tết Huế",
    particles: ["🌸", "🌺", "🌷", "🌸", "✿"],
  },
  "thuy-xuan-incense": {
    bgStyle: { background: "linear-gradient(180deg, #060410 0%, #12093A 45%, #2A1868 80%, #3D2880 100%)" },
    clothingColor: "#1E2A7A",
    isFemale: false,
    greeting: {
      vi: "Xin chào! Tôi là nghệ nhân Nguyễn Văn Hải — 58 tuổi, kế thừa nghề từ ông nội. Mùi hương Thủy Xuân không chỉ là hương thơm mà là sự thanh tịnh, kết nối con người với tâm linh. Mỗi cây hương chứa đựng tâm huyết và tình yêu với nghề truyền thống.",
      en: "Hello! I am artisan Nguyen Van Hai — 58 years old, inheriting the craft from my grandfather. Thuy Xuan incense is not just fragrance — it is purity, connecting people with spirituality. Each stick holds dedication and love for our traditional craft.",
    },
    signGreeting: "👋 Xin chào!\n🕯️ Nguyễn Văn Hải\n👨 58 tuổi • Kế thừa ông nội\n🌿 Hương thảo mộc tự nhiên\n🏛️ Dùng trong đình chùa",
    particles: ["✨", "💜", "🌫️", "⭐", "🌿"],
  },
  "non-la-conical-hat": {
    bgStyle: { background: "linear-gradient(180deg, #040D1A 0%, #0F2F60 45%, #2060A0 80%, #3A88C8 100%)" },
    clothingColor: "#4A3820",
    isFemale: true,
    greeting: {
      vi: "Kính chào! Tôi là nghệ nhân Trần Thị Mai — 68 tuổi, cả đời gắn bó với nghề nón lá. Mỗi chiếc nón bài thơ là một tác phẩm nghệ thuật. Khi ánh nắng chiếu qua, những vần thơ ẩn hiện như lời ru của đất trời Huế.",
      en: "Greetings! I am artisan Tran Thi Mai — 68 years old, devoted a lifetime to hat making. Each poem hat is a work of art. When sunlight shines through, verses shimmer like lullabies from Hue's ancient land and sky.",
    },
    signGreeting: "🙏 Kính chào!\n👒 Trần Thị Mai\n👵 68 tuổi • Cả đời nghề\n🌿 Nón bài thơ truyền thống\n☀️ Thơ hiện khi soi nắng",
    particles: ["🍃", "🌿", "🎋", "🍃", "☀️"],
  },
  "phap-lam-enamel": {
    bgStyle: { background: "linear-gradient(180deg, #080520 0%, #0E1060 45%, #1A1AB0 80%, #2830D0 100%)" },
    clothingColor: "#1A108A",
    isFemale: true,
    greeting: {
      vi: "Xin chào! Tôi là nghệ nhân Nguyễn Thị Kim Hoa — 60 tuổi, thế hệ thứ ba của gia đình làm pháp lam tại Huế. Sau khi nung trong lò ở nhiệt độ hơn 800 độ, màu men mới hiện ra đúng sắc — đó là khoảnh khắc kỳ diệu nhất trong nghề. Mỗi tác phẩm pháp lam là sự kết hợp giữa lửa, kim loại và nghệ thuật.",
      en: "Hello! I am artisan Nguyen Thi Kim Hoa — 60 years old, third generation phap lam family in Hue. After firing at over 800 degrees, the enamel colors finally reveal their true shade — that is the most magical moment in this craft. Each phap lam piece is the union of fire, metal, and art.",
    },
    signGreeting: "👋 Xin chào!\n✨ Nguyễn Thị Kim Hoa\n👩 60 tuổi • Thế hệ thứ 3\n🎨 Nghề pháp lam triều Nguyễn\n🔥 Nung 800°C để màu hiện",
    particles: ["✨", "💎", "🔵", "⭐", "💙"],
  },
  "phuoc-tich-pottery": {
    bgStyle: { background: "linear-gradient(180deg, #1A0A04 0%, #5A2A10 45%, #8B4818 80%, #B06030 100%)" },
    clothingColor: "#7A3A18",
    isFemale: false,
    greeting: {
      vi: "Xin chào! Tôi là nghệ nhân Hoàng Tấn Đức — 65 tuổi, thế hệ thứ 15 làm gốm tại làng Phước Tích. Khi tôi đặt tay lên khối đất xoay, tôi cảm nhận được sự kết nối với 14 thế hệ trước. Đất sét Phước Tích có hồn — mỗi chiếc lu gốm là cuộc đối thoại giữa đôi tay, đất và lửa.",
      en: "Hello! I am artisan Hoang Tan Duc — 65 years old, 15th generation potter at Phuoc Tich village. When I place my hands on the spinning clay, I feel connected to 14 previous generations. Phuoc Tich clay has a soul — each jar is a dialogue between hands, earth, and fire.",
    },
    signGreeting: "👋 Xin chào!\n🏺 Hoàng Tấn Đức\n👨 65 tuổi • Thế hệ thứ 15\n🏛️ Gốm cung đình Nguyễn\n🔥 Nung lò củi 1000°C",
    particles: ["🏺", "🌿", "🔥", "💧", "🟤"],
  },
  "a-luoi-weaving": {
    bgStyle: { background: "linear-gradient(180deg, #030A04 0%, #0A2A10 45%, #1A5A20 80%, #2A8030 100%)" },
    clothingColor: "#3A1A60",
    isFemale: true,
    greeting: {
      vi: "Chào bạn! Tôi là Kăn Noan — 55 tuổi, người Pa Kô làng Ra Lin, A Lưới. Tôi học dệt Zèng từ năm 15 tuổi trên chiếc khung cửi của bà nội. Mỗi tấm Zèng là bức thư gửi cho con cháu — hoa văn kể chuyện rừng núi, thần linh và lòng người phụ nữ Pa Kô.",
      en: "Hello! I am Kan Noan — 55 years old, Pa Ko woman from Ra Lin village, A Luoi. I learned Zeng weaving at age 15 on my grandmother's loom. Each Zeng cloth is a letter to our descendants — the patterns tell stories of mountains, deities, and the Pa Ko woman's heart.",
    },
    signGreeting: "👋 Chào bạn!\n🧵 Kăn Noan — Pa Kô\n👩 55 tuổi • 40 năm nghề\n🌿 Dệt Zèng UNESCO 2016\n🎨 30+ hoa văn cổ truyền",
    particles: ["🧵", "🌿", "🎨", "🦋", "🌺"],
  },
  "kim-long-woodwork": {
    bgStyle: { background: "linear-gradient(180deg, #0A0600 0%, #3A1A08 45%, #6A3010 80%, #A05020 100%)" },
    clothingColor: "#4A2808",
    isFemale: false,
    greeting: {
      vi: "Chào mừng đến làng mộc Kim Long! Tôi là nghệ nhân Trần Văn Lâm — 70 tuổi, Nghệ nhân Ưu tú quốc gia. Gỗ cũng có hồn như người. Người thợ giỏi phải lắng nghe hồn gỗ, hiểu thớ gỗ, rồi mới biết nên chạm khắc hình gì. Mỗi tác phẩm là cuộc đối thoại giữa người và gỗ.",
      en: "Welcome to Kim Long woodcarving village! I am artisan Tran Van Lam — 70 years old, National Excellent Artisan. Wood has a soul like people. A skilled craftsman must listen to the wood's soul, understand its grain, before knowing what to carve. Each piece is a dialogue between person and wood.",
    },
    signGreeting: "👋 Chào mừng!\n🪵 Trần Văn Lâm\n👴 70 tuổi • 52 năm nghề\n🏆 Nghệ nhân Ưu tú 2015\n🎨 Chạm khắc và sơn mài",
    particles: ["🪵", "✨", "🎨", "⭐", "🌿"],
  },
};

// ─── SVG Artisan Figure ────────────────────────────────────────────────────
const ArtisanSVG = ({ villageId, clothingColor, isFemale }: { villageId: string; clothingColor: string; isFemale: boolean }) => {
  const skin = "#E8C09A";
  const hair = "#0D0400";
  const hat = "#D4B460";
  const hatStroke = "#8B6914";

  const Tool = () => {
    switch (villageId) {
      case "sinh-painting": return (
        <g>
          <rect x="140" y="200" width="42" height="54" rx="4" fill="#F5EDD0" stroke="#C8A840" strokeWidth="2" />
          <line x1="140" y1="200" x2="140" y2="254" stroke="#8B6914" strokeWidth="3.5" />
          <line x1="182" y1="200" x2="182" y2="254" stroke="#8B6914" strokeWidth="3.5" />
          <path d="M150 215 L174 215" stroke="#8B1A00" strokeWidth="3" strokeLinecap="round" />
          <path d="M150 224 L168 224" stroke="#C8873A" strokeWidth="2" strokeLinecap="round" />
          <path d="M150 233 L172 233" stroke="#8B1A00" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="16" y="208" width="6" height="44" rx="3" fill="#6B4A00" transform="rotate(-22 16 208)" />
          <path d="M4 255 Q12 260 17 252 L10 250 Z" fill="#1A0A00" />
        </g>
      );
      case "thanh-tien-paper-flower": return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
            const rad = (a * Math.PI) / 180;
            const cx = round(100 + Math.cos(rad) * 22);
            const cy = round(232 + Math.sin(rad) * 22);
            return <ellipse key={i} cx={cx} cy={cy} rx="11" ry="17" fill={i % 2 === 0 ? "#FF5D9E" : "#FF8CC4"} transform={`rotate(${a} ${cx} ${cy})`} opacity="0.92" />;
          })}
          <circle cx="100" cy="232" r="12" fill="#FFD700" />
          <circle cx="100" cy="232" r="6" fill="#FF9500" />
          <rect x="97" y="248" width="6" height="28" rx="3" fill="#3A7A20" />
        </g>
      );
      case "thuy-xuan-incense": return (
        <g>
          <path d="M70 254 Q100 246 130 254 L126 268 Q100 260 74 268 Z" fill="#5A3010" />
          {[80, 88, 96, 104, 112, 120].map((x, i) => (
            <g key={i}>
              <rect x={x} y={184 - i * 2} width="5" height={68 + i * 2} rx="2.5" fill={i % 2 === 0 ? "#C8522A" : "#D4703A"} />
              <circle cx={x + 2.5} cy={184 - i * 2} r="4" fill="#FF8A00" opacity="0.85" />
            </g>
          ))}
          {[82, 97, 112].map((x, i) => (
            <path key={i} d={`M${x} ${176 - i * 3} Q${x + 9} ${162 - i * 3} ${x - 5} ${148 - i * 3}`} stroke="rgba(255,255,255,0.38)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          ))}
        </g>
      );
      case "non-la-conical-hat": return (
        <g>
          <path d="M100 208 L60 252 L140 252 Z" fill={hat} stroke={hatStroke} strokeWidth="2.5" />
          <ellipse cx="100" cy="252" rx="40" ry="10" fill="#B89A40" />
          <path d="M58 243 Q36 232 42 216" stroke="#5A8A30" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="45" cy="210" rx="15" ry="8" fill="#6AAA40" transform="rotate(-32 45 210)" />
          <line x1="130" y1="196" x2="137" y2="252" stroke="#E0D8C8" strokeWidth="1.8" />
          <circle cx="130" cy="193" r="4.5" fill="#B0A898" stroke="#888" strokeWidth="1.2" />
        </g>
      );
      case "phap-lam-enamel": return (
        <g>
          {/* Phap lam vase */}
          <path d="M85 210 L80 175 Q82 158 100 150 Q118 142 135 150 Q153 158 155 175 L150 210 Q135 218 118 218 Q100 218 85 210 Z" fill="#1E4ADB" stroke="#D4A800" strokeWidth="2" />
          <ellipse cx="117" cy="183" rx="18" ry="20" fill="#D40C0C" stroke="#D4A800" strokeWidth="1.5" />
          <ellipse cx="117" cy="183" rx="10" ry="12" fill="#1E4ADB" />
          <path d="M100 148 L134 148 L130 135 Q117 128 104 135 Z" fill="#1E4ADB" stroke="#D4A800" strokeWidth="1.5" />
          <ellipse cx="117" cy="133" rx="16" ry="5" fill="#D4A800" />
        </g>
      );
      case "phuoc-tich-pottery": return (
        <g>
          {/* Clay jar */}
          <path d="M82 215 L76 175 Q78 148 100 140 Q122 132 140 140 Q158 148 160 175 L154 215 Q138 225 118 225 Q98 225 82 215 Z" fill="#A0703A" stroke="#6A4020" strokeWidth="2" />
          <path d="M88 215 L83 177 Q85 152 100 145 Q120 138 136 145 Q152 152 154 177 L149 215" fill="#B07840" />
          <path d="M100 140 L136 140 L132 128 Q118 122 104 128 Z" fill="#A0703A" stroke="#6A4020" strokeWidth="1.5" />
          <ellipse cx="118" cy="126" rx="18" ry="6" fill="#B07840" />
          <path d="M88 175 Q118 170 149 175" stroke="#6A4020" strokeWidth="2" fill="none" />
        </g>
      );
      case "a-luoi-weaving": return (
        <g>
          {/* Loom / fabric being woven */}
          <rect x="60" y="180" width="80" height="65" rx="4" fill="#C8180A" stroke="#8B0A00" strokeWidth="2" />
          {/* Weave pattern */}
          {[185, 193, 201, 209, 217, 225, 233].map((y, i) => (
            <rect key={i} x="62" y={y} width="76" height="5"
              fill={i % 3 === 0 ? "#D4A800" : i % 3 === 1 ? "#1A2A7A" : "#F0EDE0"} opacity="0.8" />
          ))}
          {[62, 70, 78, 86, 94, 102, 110, 118, 126, 134].map((x, i) => (
            <rect key={i} x={x} y="180" width="5" height="65" fill="rgba(0,0,0,0.15)" />
          ))}
          {/* Loom frame */}
          <rect x="55" y="175" width="90" height="6" rx="2" fill="#3A1A60" />
          <rect x="55" y="242" width="90" height="6" rx="2" fill="#3A1A60" />
          <rect x="55" y="175" width="6" height="73" rx="2" fill="#3A1A60" />
          <rect x="139" y="175" width="6" height="73" rx="2" fill="#3A1A60" />
        </g>
      );
      case "kim-long-woodwork": return (
        <g>
          {/* Wood panel being carved */}
          <rect x="62" y="190" width="76" height="70" rx="6" fill="#6B3A18" stroke="#3A1808" strokeWidth="2" />
          {/* Carved patterns */}
          <path d="M100 205 Q110 198 118 205 Q110 212 100 205 Z" fill="#D4A800" />
          <path d="M82 215 Q100 208 118 215 Q100 222 82 215 Z" fill="#D4A800" />
          <ellipse cx="100" cy="232" rx="20" ry="15" fill="none" stroke="#D4A800" strokeWidth="2" />
          <ellipse cx="100" cy="232" rx="12" ry="9" fill="none" stroke="#D4A800" strokeWidth="1.5" />
          <text x="100" y="237" textAnchor="middle" fill="#D4A800" fontSize="10" fontFamily="serif">龍</text>
          {/* Chisel in hand */}
          <rect x="16" y="215" width="5" height="32" rx="2" fill="#8B6020" transform="rotate(-15 16 215)" />
          <path d="M10 246 L18 250 L14 244 Z" fill="#444" />
        </g>
      );
      default: return null;
    }
  };

  return (
    <svg viewBox="0 0 200 285" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
      <ellipse cx="100" cy="282" rx="64" ry="10" fill="rgba(0,0,0,0.4)" />
      <path d="M40 226 Q22 265 68 274 L100 266 L132 274 Q178 265 160 226 Z" fill={clothingColor} />
      <ellipse cx="60" cy="275" rx="26" ry="10" fill="#160900" />
      <ellipse cx="140" cy="275" rx="26" ry="10" fill="#160900" />
      <path d="M46 150 L154 150 L168 234 L32 234 Z" fill={clothingColor} />
      <path d="M85 150 L100 175 L115 150" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />
      <line x1="100" y1="175" x2="100" y2="234" stroke="rgba(255,255,255,0.13)" strokeWidth="2" />
      <path d="M50 166 Q25 200 22 237" stroke={clothingColor} strokeWidth="30" fill="none" strokeLinecap="round" />
      <ellipse cx="20" cy="240" rx="16" ry="13" fill={skin} />
      <path d="M150 166 Q175 200 178 237" stroke={clothingColor} strokeWidth="30" fill="none" strokeLinecap="round" />
      <ellipse cx="180" cy="240" rx="16" ry="13" fill={skin} />
      <rect x="85" y="135" width="30" height="22" rx="9" fill={skin} />
      <ellipse cx="100" cy="106" rx="38" ry="38" fill={hair} />
      <ellipse cx="100" cy="104" rx="32" ry="33" fill={skin} />
      <path d="M82 89 Q89 85 95 88" stroke="#2A1200" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M105 88 Q111 85 118 89" stroke="#2A1200" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="89" cy="98" rx="5.5" ry="6" fill="#0A0300" />
      <ellipse cx="111" cy="98" rx="5.5" ry="6" fill="#0A0300" />
      <ellipse cx="90.8" cy="95.5" rx="2.2" ry="2.2" fill="white" />
      <ellipse cx="112.8" cy="95.5" rx="2.2" ry="2.2" fill="white" />
      <path d="M83.5 95 Q89 91 94.5 95" stroke="#0A0300" strokeWidth="1.8" fill="none" />
      <path d="M105.5 95 Q111 91 116.5 95" stroke="#0A0300" strokeWidth="1.8" fill="none" />
      <path d="M96 112 Q100 118 104 112" stroke="#C08060" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M87 123 Q100 134 113 123" stroke="#B06048" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="78" cy="114" rx="10" ry="6" fill="#ECA090" opacity="0.32" />
      <ellipse cx="122" cy="114" rx="10" ry="6" fill="#ECA090" opacity="0.32" />
      <path d="M100 0 L4 88 L196 88 Z" fill={hat} />
      {[18, 36, 55, 73, 100, 127, 145, 164, 182].map((x, i) => (
        <path key={i} d={`M100 0 L${x} 88`} stroke="rgba(0,0,0,0.09)" strokeWidth="0.9" />
      ))}
      <ellipse cx="100" cy="88" rx="96" ry="16" fill="#B89A40" />
      <ellipse cx="100" cy="88" rx="89" ry="12" fill={hat} opacity="0.55" />
      <path d="M48 97 Q100 124 152 97" stroke={hatStroke} strokeWidth="2" fill="none" />
      <Tool />
    </svg>
  );
};

// ─── Scene background SVG per village ─────────────────────────────────────
const SceneBg = ({ villageId }: { villageId: string }) => {
  if (villageId === "sinh-painting") return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {[0, 160, 320, 480, 640, 800].map((x, i) => <rect key={i} x={x} y="0" width="2.5" height="270" fill="rgba(0,0,0,0.35)" />)}
      <rect x="0" y="265" width="800" height="8" fill="rgba(0,0,0,0.4)" />
      {[100, 280, 460, 650].map((x, i) => (<g key={i}><rect x={x - 2} y="0" width="4" height="6" fill="#8B6914" /><rect x={x - 14} y="5" width="28" height="90" rx="3" fill="#F5EDD0" opacity="0.88" /><path d={`M${x - 10} 24 L${x + 10} 24`} stroke="#8B1A00" strokeWidth="1.8" /><path d={`M${x - 10} 34 L${x + 6} 34`} stroke="#C8873A" strokeWidth="1.2" /></g>))}
      {[60, 210, 380, 560, 740].map((x, i) => (<g key={i}><ellipse cx={x} cy="250" rx="25" ry="35" fill="#FF8800" opacity="0.08" /><rect x={x - 3} y="228" width="6" height="26" rx="3" fill="#E8C060" /><ellipse cx={x} cy="226" rx="4" ry="6" fill="#FF9900" opacity="0.7" /></g>))}
      <rect x="0" y="270" width="800" height="130" fill="#1A0800" />
    </svg>
  );
  if (villageId === "thanh-tien-paper-flower") return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {[30, 110, 200, 650, 720, 760].map((x, i) => (<g key={i}><rect x={x} y="0" width="16" height="280" rx="8" fill="#1A4A20" opacity="0.7" />{[40, 90, 140, 190].map((y, j) => <ellipse key={j} cx={x + 8} cy={y} rx="6" ry="4" fill="#2A6A30" opacity="0.5" />)}</g>))}
      {[280, 360, 440, 520, 600].map((x, i) => { const y = 160 + (i % 3) * 30; const col = ["#FF5D9E", "#FF9A5C", "#A0E060", "#FFD700", "#C87AFF"][i]; return (<g key={i}><line x1={x} y1={y} x2={x} y2="280" stroke="#3A7A20" strokeWidth="3" />{[0, 60, 120, 180, 240, 300].map((a, j) => { const rad = (a * Math.PI) / 180; return <ellipse key={j} cx={x + Math.cos(rad) * 16} cy={y + Math.sin(rad) * 16} rx="10" ry="15" fill={col} transform={`rotate(${a} ${x + Math.cos(rad) * 16} ${y + Math.sin(rad) * 16})`} opacity="0.85" />; })}<circle cx={x} cy={y} r="8" fill="#FFD700" /></g>); })}
      <rect x="0" y="278" width="800" height="122" fill="#0A2A12" />
    </svg>
  );
  if (villageId === "thuy-xuan-incense") return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 193) % 800} cy={(i * 57 + 20) % 200} r={0.8 + (i % 3) * 0.6} fill="white" opacity={0.3 + (i % 4) * 0.15} />)}
      <circle cx="680" cy="60" r="30" fill="#F5E8B0" opacity="0.9" />
      <circle cx="695" cy="54" r="24" fill="#1E1040" />
      <path d="M280 280 L280 200 L320 180 L360 200 L360 280 Z" fill="#120830" opacity="0.8" />
      <path d="M260 200 L320 170 L380 200 Z" fill="#120830" opacity="0.8" />
      <path d="M270 175 L320 148 L370 175 Z" fill="#120830" opacity="0.8" />
      <rect x="300" y="220" width="40" height="60" fill="#120830" opacity="0.8" />
      {[120, 220, 470, 580, 680].map((x, i) => <path key={i} d={`M${x} 270 Q${x + 12} 230 ${x - 8} 190 Q${x + 10} 150 ${x} 110`} stroke="rgba(200,160,255,0.5)" strokeWidth="2" fill="none" strokeLinecap="round" />)}
      <rect x="0" y="278" width="800" height="122" fill="#060310" />
    </svg>
  );
  if (villageId === "non-la-conical-hat") return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {[80, 300, 550, 720].map((x, i) => (<g key={i} opacity="0.6"><ellipse cx={x} cy={30 + (i % 2) * 20} rx="60" ry="22" fill="white" /><ellipse cx={x - 30} cy={30 + (i % 2) * 20 + 5} rx="40" ry="18" fill="white" /><ellipse cx={x + 35} cy={30 + (i % 2) * 20 + 8} rx="45" ry="16" fill="white" /></g>))}
      {[20, 80, 640, 700, 760].map((x, i) => (<g key={i}><rect x={x + 2} y="0" width="18" height="285" rx="9" fill="#2A6A10" opacity="0.75" />{[30, 80, 130, 180, 230].map((y, j) => (<g key={j}><ellipse cx={x + 11} cy={y} rx="7" ry="4" fill="#3A8820" opacity="0.5" /><path d={`M${x + 11} ${y} Q${x - 20} ${y - 15} ${x - 35} ${y - 8}`} stroke="#4AAA30" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.6" /><path d={`M${x + 11} ${y} Q${x + 38} ${y - 18} ${x + 52} ${y - 6}`} stroke="#4AAA30" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.6" /></g>))}</g>))}
      <rect x="0" y="278" width="800" height="122" fill="#0D2A0A" />
    </svg>
  );
  if (villageId === "phap-lam-enamel") return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 233) % 800} cy={(i * 67 + 10) % 220} r={1 + (i % 4) * 0.8} fill={["#4A8AFF", "#FFD700", "#FF4040", "#40E060"][i % 4]} opacity={0.4 + (i % 3) * 0.2} />)}
      {[80, 200, 340, 500, 650, 720].map((x, i) => (<g key={i}><rect x={x} y="0" width="3" height="260" fill="rgba(100,140,255,0.2)" />{[40, 90, 140, 190].map((y, j) => <ellipse key={j} cx={x + 1.5} cy={y} rx="12" ry="4" fill="#1A4AFF" opacity="0.15" />)}</g>))}
      <path d="M300 240 L320 200 L360 200 L380 240 L360 280 L320 280 Z" fill="#1A1AB0" opacity="0.6" />
      <path d="M310 250 L326 216 L354 216 L370 250 L354 274 L326 274 Z" fill="#2828D0" opacity="0.5" />
      <rect x="0" y="272" width="800" height="128" fill="#05030F" />
      {[140, 310, 490, 660].map((x, i) => <ellipse key={i} cx={x} cy="285" rx="22" ry="28" fill="#2020A0" opacity="0.5" />)}
    </svg>
  );
  if (villageId === "phuoc-tich-pottery") return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {[60, 180, 300, 550, 680, 740].map((x, i) => (<g key={i}><rect x={x - 1} y="0" width="2" height="260" fill="rgba(0,0,0,0.25)" />{[50, 110, 170].map((y, j) => <rect key={j} x={x - 15} y={y} width="30" height="40" rx="3" fill="#6B3010" opacity="0.6" />)}</g>))}
      {[120, 250, 440, 600].map((x, i) => (<g key={i}><path d={`M${x} 210 Q${x + 20} 180 ${x + 40} 200 Q${x + 60} 180 ${x + 80} 210 L${x + 80} 275 Q${x + 40} 280 ${x} 275 Z`} fill="#7A3A18" opacity="0.6" /><ellipse cx={x + 40} cy="212" rx="40" ry="14" fill="#9A5A28" opacity="0.5" /></g>))}
      <rect x="0" y="265" width="800" height="135" fill="#1A0A04" />
      <ellipse cx="400" cy="265" rx="400" ry="12" fill="#2A1008" />
    </svg>
  );
  if (villageId === "a-luoi-weaving") return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 25 }, (_, i) => <circle key={i} cx={(i * 211) % 800} cy={(i * 73 + 15) % 180} r={1.2 + (i % 3) * 0.8} fill="white" opacity={0.4 + (i % 4) * 0.1} />)}
      {[30, 90, 660, 730, 780].map((x, i) => (<g key={i}><rect x={x} y="0" width="20" height="280" rx="10" fill="#1A3A10" opacity="0.8" />{[50, 110, 170].map((y, j) => (<g key={j}><path d={`M${x + 10} ${y} Q${x - 20} ${y - 15} ${x - 38} ${y - 8}`} stroke="#3A7A20" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.7" /><path d={`M${x + 10} ${y} Q${x + 40} ${y - 18} ${x + 58} ${y - 6}`} stroke="#3A7A20" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.7" /></g>))}</g>))}
      {[200, 350, 500].map((x, i) => [0, 30, 60].map((dy, j) => <rect key={`${i}-${j}`} x={x + j * 5} y={80 + i * 40 + dy} width="60" height="8" rx="3" fill={["#C8180A", "#D4A800", "#1A2A7A"][j]} opacity="0.5" />))}
      <rect x="0" y="272" width="800" height="128" fill="#030A04" />
    </svg>
  );
  /* kim-long-woodwork */
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {[0, 180, 360, 540, 720].map((x, i) => (<g key={i}><rect x={x + 2} y="0" width="3" height="270" fill="rgba(0,0,0,0.4)" />{[40, 120, 200].map((y, j) => <rect key={j} x={x - 10} y={y} width="26" height="50" rx="4" fill="#5A2808" opacity="0.65" />)}</g>))}
      {[80, 220, 400, 580, 680].map((x, i) => (<g key={i}><rect x={x} y="50" width="60" height="180" rx="6" fill="#6B3010" opacity="0.5" /><ellipse cx={x + 30} cy="52" rx="30" ry="10" fill="#8B4A20" opacity="0.5" /><path d={`M${x + 10} 90 L${x + 50} 90`} stroke="#D4A800" strokeWidth="2" opacity="0.5" /><path d={`M${x + 8} 110 L${x + 52} 110`} stroke="#D4A800" strokeWidth="1.5" opacity="0.4" /></g>))}
      <rect x="0" y="265" width="800" height="135" fill="#0A0600" />
      <rect x="0" y="265" width="800" height="8" fill="#3A1808" />
    </svg>
  );
};

// ─── Floating particles ────────────────────────────────────────────────────
const FloatingParticle = ({ emoji, index }: { emoji: string; index: number }) => {
  const left = 8 + (index * 71 + 13) % 84;
  const delay = (index * 0.7) % 3;
  const dur = 3 + (index % 3);
  return (
    <motion.div className="absolute text-xl pointer-events-none select-none"
      style={{ left: `${left}%`, bottom: "15%" }}
      animate={{ y: [0, -60 - index * 10, 0], opacity: [0.6, 1, 0], x: [0, (index % 2 === 0 ? 12 : -12), 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}>
      {emoji}
    </motion.div>
  );
};

// ─── Main Component ────────────────────────────────────────────────────────
export default function VillageTour() {
  const params = useParams<{ villageId?: string }>() ?? {};
  const villageId = Array.isArray(params.villageId) ? params.villageId[0] : params.villageId ?? "";
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const { completeActivity, villageProgress } = useProgress();

  const [showBubble, setShowBubble] = useState(false);
  const [artisanTapped, setArtisanTapped] = useState(false);
  const [activeTab, setActiveTab] = useState<"story" | "process" | "activity">("story");
  const [activityCompleted, setActivityCompleted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("09:00");
  const [bookingGuests, setBookingGuests] = useState(2);
  const [bookingNote, setBookingNote] = useState("");
  const [selectedWorkshopArtisans, setSelectedWorkshopArtisans] = useState<string[]>([]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const village = villages.find((v) => v.id === villageId);
  const scene = SCENES[villageId] ?? SCENES["sinh-painting"];
  const lang: LangKey = language === "sign" ? "vi" : (language as LangKey);
  const isSign = language === "sign";

  if (!village) {
    return <div className="min-h-screen flex items-center justify-center"><p className="text-xl">Village not found</p></div>;
  }

  const isActivityDone = villageProgress[villageId]?.activityCompleted || activityCompleted;
  const workshopArtisans = village.workshopArtisans?.length ? village.workshopArtisans : [village.artisan];

  const handleArtisanClick = () => {
    setShowBubble((p) => !p);
    if (!artisanTapped) setArtisanTapped(true);
  };

  const handleActivityComplete = () => {
    setActivityCompleted(true);
    completeActivity(villageId);
  };

  const openBookingModal = () => {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 7);

    if (!bookingDate) {
      setBookingDate(nextDate.toISOString().slice(0, 10));
    }

    setBookingGuests(2);
    setBookingTime("09:00");
    setBookingNote("");
    setSelectedWorkshopArtisans((current) => {
      if (current.length > 0) {
        const validNames = current.filter((name) => workshopArtisans.some((artisan) => artisan.name === name));
        return validNames.length > 0 ? validNames : [workshopArtisans[0].name];
      }
      return [workshopArtisans[0].name];
    });
    setBookingConfirmed(false);
    setIsBookingOpen(true);
  };

  const toggleWorkshopArtisan = (artisanName: string) => {
    setSelectedWorkshopArtisans((current) => {
      if (current.includes(artisanName)) {
        if (current.length === 1) {
          return current;
        }
        return current.filter((name) => name !== artisanName);
      }

      return [...current, artisanName];
    });
  };

  const handleBookingSubmit = () => {
    if (!bookingDate || !bookingTime) {
      return;
    }

    const nextSelectedArtisans = selectedWorkshopArtisans.length > 0 ? selectedWorkshopArtisans : [workshopArtisans[0].name];
    setSelectedWorkshopArtisans(nextSelectedArtisans);
    setBookingConfirmed(true);
  };

  const handleSignToggle = () => {
    if (isSpeaking) { window.speechSynthesis?.cancel(); setIsSpeaking(false); }
    setLanguage(isSign ? "vi" : "sign");
    setShowBubble(false);
  };

  // Text-to-Speech đã được cập nhật giọng chuẩn
  const handleSpeak = () => {
    if (!window.speechSynthesis) return;
    
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    
    const text = isSign ? scene.signGreeting.replace(/\n/g, ". ") : scene.greeting[lang];
    const utterance = new SpeechSynthesisUtterance(text);
    
    const voices = window.speechSynthesis.getVoices();
    let selectedVoice;

    if (lang === "en") {
      selectedVoice = voices.find(v => v.name.includes("Google US English")) ||
                      voices.find(v => v.lang.startsWith("en-US")) ||
                      voices.find(v => v.lang.startsWith("en"));
    } else {
      selectedVoice = voices.find(v => v.name.includes("Google") && v.name.includes("Việt")) ||
                      voices.find(v => v.name === "Linh") || 
                      voices.find(v => v.lang === "vi-VN" || v.lang === "vi");
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    utterance.lang = lang === "en" ? "en-US" : "vi-VN";
    utterance.rate = lang === "en" ? 0.9 : 0.85; 
    utterance.pitch = 1.0; 
    utterance.volume = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const renderActivity = () => {
    switch (village.activity.type) {
      case "painting": return <PaintingActivity onComplete={handleActivityComplete} />;
      case "sequencing": return <SequencingActivity steps={village.process.steps[lang]} onComplete={handleActivityComplete} />;
      case "incense": return <IncenseActivity onComplete={handleActivityComplete} />;
      case "crafting": return <CraftingActivity onComplete={handleActivityComplete} />;
      case "enamel": return <EnamelActivity onComplete={handleActivityComplete} />;
      case "pottery": return <PotteryActivity onComplete={handleActivityComplete} />;
      case "weaving": return <WeavingActivity onComplete={handleActivityComplete} />;
      case "woodwork": return <WoodworkActivity onComplete={handleActivityComplete} />;
      default: return null;
    }
  };

  const t = {
    vi: { back: "Quay lại", story: "Câu chuyện", process: "Quy trình", activity: "Hoạt động", workshop: "Đặt lịch workshop", workshopHint: "Chọn ngày, giờ và nghệ nhân để hẹn làm workshop", tap: "Chạm vào nghệ nhân để lắng nghe", signBtn: "Ký hiệu", quiz: "Làm bài kiểm tra", done: "Hoạt động hoàn thành!", quizHint: "Bạn đã sẵn sàng làm bài kiểm tra để nhận phần thưởng", artisan: "Nghệ nhân", speak: "Nghe", stop: "Dừng", confirmBooking: "Xác nhận lịch hẹn", cancelBooking: "Hủy", guestCount: "Số khách", note: "Ghi chú", selectedArtisans: "Chọn nghệ nhân", date: "Ngày", time: "Giờ", bookingSuccess: "Đã gửi yêu cầu đặt lịch", bookingSuccessHint: "Chúng tôi sẽ liên hệ để xác nhận workshop với các nghệ nhân bạn đã chọn.", singleArtisanNote: "Làng này hiện chỉ có 1 nghệ nhân trong dữ liệu mẫu, nhưng hệ thống đã hỗ trợ chọn nhiều người khi làng có thêm nghệ nhân.", },
    en: { back: "Back", story: "Story", process: "Process", activity: "Activity", workshop: "Book workshop", workshopHint: "Choose a date, time, and artisan(s) for a craft workshop", tap: "Tap the artisan to listen", signBtn: "Sign", quiz: "Take Quiz", done: "Activity complete!", quizHint: "You are ready to take the quiz for your reward", artisan: "Master Artisan", speak: "Listen", stop: "Stop", confirmBooking: "Confirm booking", cancelBooking: "Cancel", guestCount: "Guests", note: "Note", selectedArtisans: "Select artisan(s)", date: "Date", time: "Time", bookingSuccess: "Booking request sent", bookingSuccessHint: "We will contact you to confirm the workshop with the artisan(s) you selected.", singleArtisanNote: "This village currently has only one artisan in the sample data, but the system already supports selecting multiple artisans once more are added.", },
    sign: { back: "⬅️", story: "📖 Câu chuyện", process: "⚙️ Quy trình", activity: "🎨 Hoạt động", workshop: "📅 Đặt lịch", workshopHint: "🗓️ Chọn ngày giờ và nghệ nhân", tap: "👆 Chạm nghệ nhân", signBtn: "🤟 ON", quiz: "📝 Kiểm tra", done: "✅ Xong!", quizHint: "📝 Làm bài kiểm tra", artisan: "👤 Nghệ nhân", speak: "🔊 Nghe", stop: "⏹ Dừng", confirmBooking: "✅ Xác nhận", cancelBooking: "Hủy", guestCount: "👥 Khách", note: "📝 Ghi chú", selectedArtisans: "👤 Nghệ nhân", date: "📅 Ngày", time: "⏰ Giờ", bookingSuccess: "✅ Đã gửi yêu cầu", bookingSuccessHint: "Chúng tôi sẽ liên hệ xác nhận workshop.", singleArtisanNote: "📌 Dữ liệu mẫu hiện mới có 1 nghệ nhân, nhưng hệ thống đã hỗ trợ chọn nhiều người khi có thêm dữ liệu.", },
  };
  const copy = t[language];

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", background: "var(--background)" }}>
      {/* Header */}
      <header className="relative py-5 px-4 shadow-lg" style={{ background: "linear-gradient(135deg, #1A0800 0%, #5A1A00 60%, #8B3010 100%)" }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 gap-2" onClick={() => router.push("/home")}>
            <ArrowLeft className="w-5 h-5" />
            {copy.back}
          </Button>
          <div className="text-center">
            <h1 className="text-xl md:text-2xl font-bold text-white leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              {village.name[lang]}
            </h1>
            <p className="text-amber-300/60 text-xs mt-0.5">{village.artisan.name} • {village.artisan.age} tuổi</p>
          </div>
          <button onClick={handleSignToggle}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${isSign ? "bg-green-500 text-white border-green-400" : "bg-white/10 text-white/70 border-white/20 hover:bg-white/20"}`}>
            <Hand className="w-4 h-4" />
            <span className="hidden sm:inline">{isSign ? "🤟 ON" : copy.signBtn}</span>
          </button>
        </div>
      </header>

      {/* Scene */}
      <div className="relative w-full overflow-hidden" style={{ height: "540px", ...scene.bgStyle }}>
        <SceneBg villageId={villageId} />
        {isSign && (
          <div className="absolute top-0 left-0 right-0 flex items-center justify-center py-2 bg-green-900/60 backdrop-blur-sm z-20">
            <span className="text-green-200 text-sm font-medium">🤟 Ngôn ngữ ký hiệu đang bật / Sign Language Mode Active</span>
          </div>
        )}
        <div className="absolute inset-0 pointer-events-none z-10">
          {scene.particles.map((e, i) => <FloatingParticle key={i} emoji={e} index={i} />)}
        </div>

        {/* Artisan */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20" style={{ width: "180px", height: "280px" }}>
          {showBubble && (
            <motion.div initial={{ opacity: 0, y: 10, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.25 }}
              className={`absolute bottom-full mb-4 left-1/2 -translate-x-1/2 rounded-2xl shadow-2xl z-30 ${isSign ? "bg-gray-950 text-white border-2 border-green-500" : "bg-white text-gray-900"}`}
              style={{ minWidth: "270px", maxWidth: "310px" }}>
              <div className="p-4">
                {/* Header row */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: scene.clothingColor }}>
                    {village.artisan.name.split(" ").pop()?.[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold leading-tight">{village.artisan.name}</p>
                    <p className="text-xs opacity-60">{copy.artisan} • {village.artisan.age} tuổi</p>
                  </div>
                  {/* TTS button */}
                  <button onClick={handleSpeak}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isSpeaking ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-700 hover:bg-amber-200"}`}
                    title={isSpeaking ? copy.stop : copy.speak}>
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); setShowBubble(false); if (isSpeaking) { window.speechSynthesis?.cancel(); setIsSpeaking(false); } }}
                    className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                    <X className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                </div>
                {/* Speaking indicator */}
                {isSpeaking && (
                  <div className="flex items-center gap-1.5 mb-2 px-2 py-1 rounded-lg" style={{ background: isSign ? "#052a1a" : "#FFF3CD" }}>
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div key={i} className="w-1 rounded-full" style={{ height: "12px", background: isSign ? "#4ADE80" : "#C07A25" }}
                        animate={{ scaleY: [0.4, 1, 0.4] }} transition={{ duration: 0.6, delay: i * 0.1, repeat: Infinity }} />
                    ))}
                    <span className="text-xs ml-1" style={{ color: isSign ? "#4ADE80" : "#C07A25" }}>Đang đọc...</span>
                  </div>
                )}
                {/* Greeting text */}
                {isSign ? (
                  <pre className="text-sm leading-relaxed whitespace-pre-wrap font-sans text-green-300">{scene.signGreeting}</pre>
                ) : (
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'Lora', serif" }}>{scene.greeting[lang]}</p>
                )}
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0"
                style={{ borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: isSign ? "12px solid #111827" : "12px solid white" }} />
            </motion.div>
          )}

          <motion.div onClick={handleArtisanClick} className="cursor-pointer w-full h-full"
            animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <ArtisanSVG villageId={villageId} clothingColor={scene.clothingColor} isFemale={scene.isFemale} />
          </motion.div>
        </div>

        {/* Tap hint */}
        {!artisanTapped && (
          <motion.div className="absolute bottom-5 left-0 right-0 flex justify-center z-20 pointer-events-none"
            animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <div className="flex items-center gap-2 bg-black/50 text-white text-sm px-4 py-2 rounded-full backdrop-blur-sm">
              <MessageCircle className="w-4 h-4 text-amber-400" />
              {copy.tap}
            </div>
          </motion.div>
        )}
      </div>

      {/* Content tabs */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-stretch">
          <div className="flex flex-1 gap-1 bg-black/5 p-1 rounded-xl">
            {(["story", "process", "activity"] as const).map((tab) => {
              const icons = { story: BookOpen, process: Workflow, activity: Palette };
              const labels = { story: copy.story, process: copy.process, activity: copy.activity };
              const Icon = icons[tab];
              return (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === tab ? "bg-white shadow text-amber-900" : "text-gray-500 hover:text-gray-800"}`}>
                  <Icon className="w-4 h-4" />
                  <span>{labels[tab]}</span>
                  {tab === "activity" && isActivityDone && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                </button>
              );
            })}
          </div>
          <button
            onClick={openBookingModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-900/15 bg-white px-4 py-3 text-sm font-semibold text-amber-900 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md lg:min-w-[220px]"
          >
            <CalendarDays className="w-4 h-4" />
            <span>{copy.workshop}</span>
          </button>
        </div>

        {activeTab === "story" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <div className="rounded-2xl overflow-hidden mb-6 border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <div className="px-6 py-5 flex items-center gap-4" style={{ background: `${scene.clothingColor}18` }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold text-white"
                  style={{ background: `linear-gradient(135deg, ${scene.clothingColor}, ${scene.clothingColor}99)` }}>
                  {village.artisan.name.split(" ").pop()?.[0]}
                </div>
                <div>
                  <p className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>{village.artisan.name}</p>
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    {lang === "vi" ? `Nghệ nhân ưu tú • ${village.artisan.age} tuổi` : `Master Artisan • Age ${village.artisan.age}`}
                  </p>
                </div>
              </div>
              <div className="px-6 py-5">
                <p className="text-base leading-relaxed italic border-l-4 pl-4" style={{ fontFamily: "'Lora', serif", borderColor: scene.clothingColor }}>
                  "{village.artisan.story[lang]}"
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-6 border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                {lang === "vi" ? "Lịch sử làng nghề" : "Village History"}
              </h3>
              <p className="text-base leading-relaxed whitespace-pre-line" style={{ fontFamily: "'Lora', serif" }}>{village.history[lang]}</p>
            </div>
          </motion.div>
        )}

        {activeTab === "process" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <div className="rounded-2xl p-6 border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>{village.process.title[lang]}</h3>
              <div className="space-y-4">
                {village.process.steps[lang].map((step, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-4 p-4 rounded-xl" style={{ background: `${scene.clothingColor}12`, border: `1px solid ${scene.clothingColor}25` }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: scene.clothingColor }}>{i + 1}</div>
                    <p className="text-base pt-1 leading-snug" style={{ fontFamily: "'Lora', serif" }}>{step}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "activity" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <div className="rounded-2xl p-6 border mb-4" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{village.activity.title[lang]}</h3>
              <p className="mb-6" style={{ color: "var(--muted-foreground)", fontFamily: "'Lora', serif" }}>{village.activity.description[lang]}</p>
              {renderActivity()}
            </div>
            {isActivityDone && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl p-6 border-2 border-green-500 bg-green-50">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                  <div>
                    <h4 className="text-lg font-bold text-green-900">{copy.done}</h4>
                    <p className="text-green-700 text-sm">{copy.quizHint}</p>
                  </div>
                </div>
                <Button onClick={() => router.push(`/quiz/${villageId}`)} className="w-full py-6 text-white font-semibold rounded-xl"
                  style={{ background: "linear-gradient(135deg, #1A7A30, #2AAA50)" }}>
                  {copy.quiz} →
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 py-8 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-[#FBF5E8] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-amber-900/10 bg-gradient-to-r from-amber-100 to-orange-50 px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Workshop</p>
                <h3 className="text-2xl font-bold text-amber-950" style={{ fontFamily: "var(--font-display)" }}>
                  {copy.workshop}
                </h3>
                <p className="mt-1 text-sm text-amber-800/80">{copy.workshopHint}</p>
              </div>
              <button
                onClick={() => setIsBookingOpen(false)}
                className="rounded-full bg-white/80 p-2 text-amber-900 transition-colors hover:bg-white"
                aria-label={copy.cancelBooking}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-6 px-6 py-6 md:grid-cols-[1.2fr_0.8fr]">
              <form
                className="space-y-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleBookingSubmit();
                }}
              >
                <div className="rounded-2xl border border-amber-900/10 bg-white/90 p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
                      <CalendarDays className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-amber-950" style={{ fontFamily: "var(--font-display)" }}>
                        {village.name[lang]}
                      </p>
                      <p className="text-sm text-amber-800/70">{village.artisan.name}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-amber-900/80">{copy.singleArtisanNote}</p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-amber-950">{copy.selectedArtisans}</label>
                  <div className="space-y-3">
                    {workshopArtisans.map((artisan) => {
                      const checked = selectedWorkshopArtisans.includes(artisan.name);
                      return (
                        <label
                          key={artisan.name}
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${checked ? "border-amber-600 bg-amber-50" : "border-amber-900/10 bg-white hover:border-amber-300"}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleWorkshopArtisan(artisan.name)}
                            className="mt-1 h-4 w-4 rounded border-amber-400 text-amber-700 focus:ring-amber-500"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-amber-950" style={{ fontFamily: "var(--font-display)" }}>{artisan.name}</span>
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">{artisan.age} tuổi</span>
                            </div>
                            <p className="mt-1 text-sm text-amber-900/70">{lang === "vi" ? `Kinh nghiệm ${artisan.experience}` : `Experience ${artisan.experience}`}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-950">
                      <CalendarDays className="h-4 w-4" />
                      {copy.date}
                    </span>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(event) => setBookingDate(event.target.value)}
                      className="w-full rounded-2xl border border-amber-900/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-amber-500"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-950">
                      <Clock3 className="h-4 w-4" />
                      {copy.time}
                    </span>
                    <input
                      type="time"
                      value={bookingTime}
                      onChange={(event) => setBookingTime(event.target.value)}
                      className="w-full rounded-2xl border border-amber-900/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-amber-500"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-950">
                      <Users className="h-4 w-4" />
                      {copy.guestCount}
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={bookingGuests}
                      onChange={(event) => setBookingGuests(Number(event.target.value))}
                      className="w-full rounded-2xl border border-amber-900/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-amber-500"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-amber-950">{copy.note}</span>
                  <textarea
                    value={bookingNote}
                    onChange={(event) => setBookingNote(event.target.value)}
                    rows={4}
                    placeholder={lang === "vi" ? "Ví dụ: muốn trải nghiệm riêng cho nhóm gia đình 5 người" : "Example: private family workshop for 5 people"}
                    className="w-full rounded-2xl border border-amber-900/10 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-amber-500"
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setIsBookingOpen(false)}
                    className="inline-flex items-center justify-center rounded-2xl border border-amber-900/15 px-5 py-3 text-sm font-semibold text-amber-950 transition-colors hover:bg-white"
                  >
                    {copy.cancelBooking}
                  </button>
                  <Button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white"
                    style={{ background: "linear-gradient(135deg, #8B1A00, #C07A25)" }}
                  >
                    {copy.confirmBooking}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>

              <div className="space-y-4">
                <div className="rounded-2xl border border-amber-900/10 bg-white/90 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Summary</p>
                  <div className="mt-3 space-y-3 text-sm text-amber-950">
                    <div className="flex items-center justify-between gap-3">
                      <span>{copy.selectedArtisans}</span>
                      <span className="font-semibold">{selectedWorkshopArtisans.length}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span>{copy.guestCount}</span>
                      <span className="font-semibold">{bookingGuests}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span>{copy.date}</span>
                      <span className="font-semibold">{bookingDate || "--"}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span>{copy.time}</span>
                      <span className="font-semibold">{bookingTime}</span>
                    </div>
                  </div>
                </div>

                {bookingConfirmed ? (
                  <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-green-900">
                    <div className="flex items-center gap-3">
                      <SquareCheckBig className="h-6 w-6" />
                      <div>
                        <p className="font-semibold">{copy.bookingSuccess}</p>
                        <p className="text-sm text-green-800/80">{copy.bookingSuccessHint}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-amber-900/10 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950/80">
                    <p className="font-semibold text-amber-950">{lang === "vi" ? "Lưu ý" : "Note"}</p>
                    <p className="mt-1">
                      {lang === "vi"
                        ? "Bạn có thể chọn một nghệ nhân hoặc nhiều nghệ nhân nếu làng có nhiều người phù hợp cho workshop."
                        : "You can select one artisan or multiple artisans when the village has enough people available for the workshop."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}