import { Play } from "lucide-react";

export const VideoSection = () => {
  return (
    <section className="section-paddin " style={{ backgroundColor: "#FCF8E8" }}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">ویدیوی معرفیGeekTest</h2>
          <p className="text-gray-600 text-lg">
            با تماشای این ویدیو با تمام امکانات پلتفرم آشنا شوید
          </p>
        </div>

        <div className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-5xl">
          {/* placeholder ویدیو */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <Play className="w-10 h-10 text-[#94B49F] ml-1" fill="#94B49F" />
            </button>
          </div>
          <img
            src="/images/video-thumbnail.jpg"
            alt="ویدیو آموزشی"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};
