import Text from "@/components/Text";
import IconButton from "@/components/IconButton";
import { ArrowLeft, Sparkles } from "lucide-react";

export const FinalCTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-orange1 to-orange2 text-white">
      <div className="container-custom text-center">
        <Sparkles size={48} className="mx-auto mb-4 text-white/80" />

        <Text variant="display" weight="bold" className="text-white">
          آماده‌اید مدیریت موسسه خود را متحول کنید؟
        </Text>

        <Text
          variant="subtitle"
          className="text-white/90 mt-4 max-w-2xl mx-auto"
        >
          همین حالا ثبت‌نام کنید و نسخه دوم را به صورت رایگان تجربه کنید
        </Text>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <IconButton
            label="شروع رایگان"
            icon={ArrowLeft}
            iconSize="md"
            className="!px-8 !py-3.5 bg-white text-orange1 rounded-xl hover:bg-green2/10 transition-all shadow-lg text-base font-semibold"
          />
          <IconButton
            label="تماس با ما"
            className="!px-8 !py-3.5 bg-transparent border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all text-base font-semibold"
          />
        </div>

        <div className="mt-8">
          <Text variant="caption" className="text-white/70">
            بدون نیاز به کارت بانکی · پشتیبانی ۲۴/۷
          </Text>
        </div>
      </div>
    </section>
  );
};
