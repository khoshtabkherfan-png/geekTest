const stats = [
  { value: "+900", label: "دانش‌آموز فعال" },
  { value: "+50", label: "مشاور و مدرس" },
  { value: "+10", label: "مؤسسه همکار" },
  { value: "%98", label: "رضایت مشتریان" },
];

export const StatsBar = () => {
  return (
    <section
      className="py-12  px-8 rounded-3xl shadow-lg border border-[#94B49F]/20 backdrop-blur-md"
      style={{
        background: "linear-gradient(135deg, #CEE5D0 0%, #FDFFB8 100%)",
      }}
    >
      <div className="container mx-auto  px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="text-4xl lg:text-5xl font-bold text-gray-600">
                {stat.value}
              </div>
              <p className="mt-2 text-gray-700 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
