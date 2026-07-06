import Text from "@/components/Text";

export const BenefitsSection = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-6 text-center">
        <Text variant="title" weight="bold" className="text-4xl mb-4">
          چرا مراکز مشاوره GeekTest را انتخاب می‌کنند؟
        </Text>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          تجربه‌ای متفاوت در مدیریت مراکز مشاوره تحصیلی
        </p>
      </div>
    </section>
  );
};
