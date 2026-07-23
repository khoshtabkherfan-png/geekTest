import { motion, useReducedMotion, type Variants } from "framer-motion";
import Text from "@/components/Text";
import Button from "@/components/button";

import heroDesktop from "@/assets/image/heroDesktop.png";
import heroMobile from "@/assets/image/heroMobile.jpeg";

const heroEase = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + index * 0.1,
      duration: 0.6,
      ease: heroEase,
    },
  }),
};

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleLogin = () => {
    window.open(
      "https://panel.geektest.ir/login",
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleDemo = () => {
    document.getElementById("demo")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate min-h-[720px] overflow-hidden  sm:min-h-[760px] md:min-h-[650px] lg:min-h-[700px] xl:min-h-[760px]"
    >
      {/* تصویر مخصوص موبایل */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-right-bottom"
        style={{
          backgroundImage: `url(${heroMobile})`,
        }}
      />

      {/* تصویر مخصوص دسکتاپ */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 hidden bg-cover bg-center bg-no-repeat md:block"
        style={{
          backgroundImage: `url(${heroDesktop})`,
        }}
      />

      <div
        className="
          container relative z-10 mx-auto flex min-h-[720px] px-5
          sm:min-h-[760px] sm:px-7
          md:min-h-[650px] md:px-8
          lg:min-h-[700px] lg:px-12
          xl:min-h-[760px] xl:px-16
        "
      >
        {/*
          موبایل: متن در بالای تصویر، وسط‌چین.
          دسکتاپ: متن در فضای خالی سمت چپ تصویر، چپ‌چین.
        */}
        <div
          className="
            flex w-full flex-col items-center pt-[20%] text-center
            sm:pt-10
            md:w-[52%] md:items-start  md:pt-[10%] md:text-right
            xl:w-[46%]
          "
        >


          {/* عنوان */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            // className="mt-5"
          >
            <Text
              id="hero-title"
              variant="title"
              weight="bold"
              className="
                text-[2rem] font-bold leading-[1.2] tracking-tight text-slate-800
                sm:text-[2.5rem]
                md:text-[2.85rem]
                lg:text-5xl
                xl:text-[3.5rem]
              "
            >
              برنامه‌ریزی تحصیلی،
              <br />
              <span className="text-[#169976]">ساده، دقیق و هوشمند</span>
            </Text>
          </motion.div>

          {/* توضیح */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="mt-4"
          >
            <Text
              variant="subtitle"
              className="
                mx-auto max-w-md text-sm leading-7 text-slate-600
                sm:text-base sm:leading-8
                md:mx-0 md:max-w-lg md:text-lg
              "
            >
              مدیران، مشاوران و دانش‌آموزان در یک مسیر هماهنگ برای برنامه‌ریزی،
              اجرا و ارزیابی مؤثر مطالعه.
            </Text>
          </motion.div>

          {/* ویژگی‌های کوتاه */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="
              mt-5 flex flex-wrap justify-center gap-2
              md:justify-start
            "
          >
            {["برنامه هفتگی", "پیگیری پیشرفت", "گزارش هوشمند"].map((item) => (
              <span
                key={item}
                className="
                    rounded-full border border-white/70 bg-white/70
                    px-3 py-1.5 text-xs font-medium text-slate-600
                    shadow-sm backdrop-blur-sm
                  "
              >
                {item}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="
              mt-7 flex w-full max-w-md flex-col gap-3
              sm:flex-row
              md:max-w-none md:justify-start
            "
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="w-full sm:w-auto"
            >
              <Button
                variant="primary"
                size="style1"
                onClick={handleDemo}
                className="
                  !w-full !max-w-none rounded-2xl !bg-[#169976]
                  px-7 py-3.5 text-base font-bold text-white
                  shadow-lg shadow-[#169976]/25
                  transition-colors duration-300
                  hover:!bg-[#117a5d]
                  sm:!w-auto
                "
              >
                مشاهده نسخه دمو
              </Button>
            </motion.div>

            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="w-full sm:w-auto"
            >
              <Button
                variant="primary"
                size="style1"
                onClick={handleLogin}
                className="
                  !w-full !max-w-none rounded-2xl
                  border-2 border-[#169976] !bg-white/45
                  px-7 py-3.5 text-base font-bold text-[#137a5e]
                  backdrop-blur-sm transition-colors duration-300
                  hover:!bg-white/80
                  sm:!w-auto
                "
              >
                ورود به پلتفرم
              </Button>
            </motion.div>
          </motion.div>

          <motion.p
            custom={5}
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="mt-4 text-xs text-slate-500 sm:text-sm"
          >
            بدون نیاز به نصب · قابل استفاده در موبایل و دسکتاپ
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
