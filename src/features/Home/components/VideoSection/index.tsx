import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import Text from "@/components/Text";

import studentVideo from "@/assets/video/advisor-panel.MP4";
import advisorVideo from "@/assets/video/advisor-panel.MP4";

import studentThumbnail from "@/assets/video/studentThumbnail.jpeg";
import advisorThumbnail from "@/assets/video/advisorThumbnail.jpeg";

type VideoItem = {
  id: "student" | "advisor";
  eyebrow: string;
  title: string;
  description: string;
  video: string;
  thumbnail: string;
  icon: typeof UserRound;
  accent: {
    text: string;
    iconBg: string;
    glow: string;
    play: string;
    border: string;
  };
  highlights: string[];
};

const videos: VideoItem[] = [
  {
    id: "student",
    eyebrow: "برای دانش‌آموزان",
    title: "مسیر مطالعه، همیشه جلوی چشم شما",
    description:
      "برنامه روزانه، تسک‌ها و روند پیشرفت را در یک پنل ساده و شخصی دنبال کنید.",
    video: studentVideo,
    thumbnail: studentThumbnail,
    icon: UserRound,
    accent: {
      text: "text-[#137a5e]",
      iconBg: "bg-[#169976]/10",
      glow: "bg-[#169976]/18",
      play: "bg-[#169976] hover:bg-[#117a5d]",
      border: "hover:border-[#169976]/30",
    },
    highlights: ["برنامه روزانه", "ثبت گزارش مطالعه"],
  },
  {
    id: "advisor",
    eyebrow: "برای مشاوران",
    title: "مدیریت دقیق، ارتباط مؤثرتر",
    description:
      "دانش‌آموزان، برنامه‌ها و گزارش‌ها را سریع‌تر و منظم‌تر مدیریت کنید.",
    video: advisorVideo,
    thumbnail: advisorThumbnail,
    icon: UsersRound,
    accent: {
      text: "text-[#a36a00]",
      iconBg: "bg-[#f4c95d]/25",
      glow: "bg-[#f4c95d]/25",
      play: "bg-[#b47b00] hover:bg-[#916200]",
      border: "hover:border-[#e5b84d]/55",
    },
    highlights: ["مدیریت دانش‌آموزان", "گزارش عملکرد"],
  },
];

const videoEase = [0.22, 1, 0.36, 1] as const;

export const VideoSection = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const closeModal = () => setActiveVideo(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    if (activeVideo) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  return (
    <section
      id="demo"
      aria-labelledby="video-section-title"
      className="relative overflow-hidden bg-[#fcfdfb] py-16 sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#169976]/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#f4c95d]/12 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#169976]/15 bg-white/80 px-3 py-1.5 text-xs font-bold text-[#137a5e] shadow-sm">
            <Sparkles size={14} strokeWidth={2} />
            ویدیوی معرفی پلتفرم
          </div>

          <Text
            id="video-section-title"
            variant="title"
            weight="bold"
            className="mt-4 text-[1.9rem] leading-tight text-slate-800 sm:text-4xl lg:text-5xl"
          >
            GeekTest در عمل،
            <span className="mr-2 text-[#169976]">ساده و کاربردی</span>
          </Text>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            نقش خودتان را انتخاب کنید و در کمتر از چند دقیقه، با محیط اختصاصی
            پلتفرم آشنا شوید.
          </p>
        </div>

        {/* Video cards */}
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 lg:mt-12 lg:grid-cols-2 lg:gap-6">
          {videos.map((item, index) => {
            // const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                  ease: videoEase,
                }}
                className={`
                  group overflow-hidden rounded-[26px] border border-slate-200/80
                  bg-white shadow-[0_12px_36px_rgba(31,56,42,0.06)]
                  transition-[border-color,box-shadow,transform] duration-300
                  ${item.accent.border}
                  hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(22,153,118,0.10)]
                `}
              >
                {/* Thumbnail */}
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  aria-label={`پخش ویدیوی ${item.eyebrow}`}
                  className="relative block aspect-video w-full overflow-hidden text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#169976]"
                >
                  <img
                    src={item.thumbnail}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />

                  {/* overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/5 to-transparent" />

                  {/* نقش */}
                  {/* <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm backdrop-blur">
                    <Icon size={14} className={item.accent.text} />
                    {item.eyebrow}
                  </span> */}

                  {/* play button */}
                  {/* <span
                    className={`
                      absolute left-1/2 top-1/2 flex h-14 w-14
                      -translate-x-1/2 -translate-y-1/2 items-center justify-center
                      rounded-full text-white shadow-xl transition-transform duration-300
                      group-hover:scale-110 sm:h-16 sm:w-16 ${item.accent.play}
                    `}
                  >
                    <Play
                      size={25}
                      fill="currentColor"
                      className="translate-x-[1px]"
                      aria-hidden="true"
                    />
                  </span> */}

                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 top-1/2 -z-0 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${item.accent.glow}`}
                  />
                </button>

                {/* Content */}
                <div className="p-5 text-right sm:p-6">
                  <h3 className="text-xl font-bold text-slate-800 sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-500 sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-100"
                      >
                        <CheckCircle2
                          size={13}
                          className={item.accent.text}
                          aria-hidden="true"
                        />
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveVideo(item)}
                    className={`
                      mt-5 inline-flex items-center gap-1.5 text-sm font-bold
                      transition-opacity hover:opacity-75 focus-visible:outline-none
                      focus-visible:ring-2 focus-visible:ring-[#169976]
                      focus-visible:ring-offset-2 ${item.accent.text}
                    `}
                  >
                    تماشای ویدیو
                    <ArrowLeft size={17} strokeWidth={2.25} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Video modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`ویدیوی ${activeVideo.eyebrow}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
          >
            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25, ease: videoEase }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl sm:rounded-3xl"
            >
              <video
                key={activeVideo.id}
                className="aspect-video w-full"
                controls
                autoPlay
                playsInline
                preload="metadata"
              >
                <source src={activeVideo.video} type="video/mp4" />
                مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
              </video>

              <button
                type="button"
                onClick={closeModal}
                aria-label="بستن ویدیو"
                className="
                  absolute left-3 top-3 flex h-10 w-10 items-center justify-center
                  rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors
                  hover:bg-black/85 focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-white
                "
              >
                <X size={21} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoSection;
