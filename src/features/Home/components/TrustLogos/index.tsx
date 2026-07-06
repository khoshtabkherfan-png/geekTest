export const TrustLogos = () => {
  const logos = [
    "گزین دو",
    "علوی",
    "ماز",
    "نوربالش",
    "ایران",
    "رامون",
    "اندیشه برتر",
  ];

  return (
    <section className="py-12 bg-white border-t border-b border-gray-100">
      <div className="container mx-auto px-6">
        <p className="text-center text-gray-500 mb-8 font-medium">
          اعتماد مؤسسات برتر کشور
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-75 grayscale hover:grayscale-0 transition-all">
          {logos.map((name, i) => (
            <div key={i} className="text-2xl font-semibold text-gray-600">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
