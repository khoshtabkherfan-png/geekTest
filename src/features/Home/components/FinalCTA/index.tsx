import Text from "@/components/Text";
import IconButton from "@/components/IconButton";
import { ArrowLeft } from "lucide-react";

export const FinalCTA = () => {
  return (
    <section className="bg-green-700 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <img src="/images/laptop-cta.png" alt="لپ‌تاپ" className="w-80" />
          </div>

          <Text
            variant="title"
            weight="bold"
            className="text-4xl lg:text-5xl mb-6"
          >
            آماده‌اید مدیریت مؤسسه‌تان را متحول کنید؟
          </Text>

          <p className="text-green-100 text-xl mb-10">
            همین امروز با GeekTest شروع کنید و تجربه‌ای متفاوت از مدیریت مراکز
            مشاوره داشته باشید
          </p>

          <IconButton
            label="درخواست دمو رایگان"
            icon={ArrowLeft}
            className="px-12 py-5 bg-white text-green-700 text-xl font-semibold rounded-2xl hover:bg-green-50 mx-auto"
          />
        </div>
      </div>
    </section>
  );
};
