import { useState } from "react";
import Text from "@/components/Text";
import { ChevronDown, ChevronUp } from "lucide-react";
import { faqData } from "../../data/";

export const FAQSection = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="section-padding bg-green2/10">
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-12">
          <Text variant="title" weight="bold">
            سوالات متداول
          </Text>
          <Text variant="body" className="text-typography-mute mt-2">
            پاسخ پرسش‌های شما
          </Text>
        </div>

        <div className="space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full flex items-center justify-between p-4 md:p-6 text-right hover:bg-green2/5 transition-colors"
                >
                  <Text variant="subtitle" weight="medium" className="flex-1">
                    {item.question}
                  </Text>
                  {isOpen ? (
                    <ChevronUp
                      size={20}
                      className="text-orange1 flex-shrink-0 ml-3"
                    />
                  ) : (
                    <ChevronDown
                      size={20}
                      className="text-orange1 flex-shrink-0 ml-3"
                    />
                  )}
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="p-4 md:p-6 pt-0 border-t border-green2/20">
                    <Text variant="body" className="text-typography-mute">
                      {item.answer}
                    </Text>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
