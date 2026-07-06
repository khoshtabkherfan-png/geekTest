import Text from "@/components/Text";
import { trustData } from "../../data/";

export const TrustSection = () => {
  return (
    <section className="section-padding bg-white/50">
      <div className="container-custom">
        <Text
          variant="subtitle"
          weight="semibold"
          className="text-center text-typography-mute mb-8"
        >
          اعتماد مدارس برتر کشور
        </Text>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
            >
              <div className="text-4xl mb-2">{item.logo}</div>
              <Text variant="body" weight="medium" className="text-center">
                {item.name}
              </Text>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Text variant="caption" className="text-typography-mute">
            بیش از ۹۰٪ از مدارس برتر کشور از گیگ‌تست استفاده می‌کنند
          </Text>
        </div>
      </div>
    </section>
  );
};
