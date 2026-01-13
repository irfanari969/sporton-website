import Image from "next/image";

const HeroSection = () => {
  return (
    <section id="hero-section" className="relative w-full bg-white pt-10 pb-20 overflow-hidden">
      <div className="absolute left-[5%] top-[5%] w-[600px] h-[600px] pointer-events-none z-0">
    <Image
      src="/images/img-basketball.png" 
      alt="basketball"
      fill
      className="object-contain" 
      priority
    />
  </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center relative z-10">
        <div className="md:w-1/2 space-y-8">
          <div className="inline-block bg-[#FFF1EE] text-[#FF5D39] px-4 py-1.5 rounded-full text-sm font-bold italic">
            Friday Sale, 50%
          </div>

          <h1 className="font-[1000] text-6xl md:text-[85px] leading-[0.9] italic tracking-tighter uppercase text-zinc-900">
            WEAR YOUR <br />
            <span className="text-zinc-400">TOP-QUALITY</span> <br />
            SPORTSWEAR
          </h1>

          <p className="max-w-md text-zinc-500 leading-relaxed font-medium">
            Engineered for endurance and designed for speed. Experience gear
            that moves as fast as you do. Premium fabrics. Unmatched comfort.
            Limitless motion.
          </p>

          <div className="flex items-center gap-8 pt-4">
            <button className="bg-[#FF5D39] text-white px-8 py-4 rounded-md font-bold text-sm uppercase flex items-center gap-2 hover:bg-black transition shadow-lg shadow-orange-100">
              Explore More <span className="text-xl">»</span>
            </button>
            
             
            <button className="flex items-center gap-3 font-bold text-sm text-zinc-900 group"> Watch Video
              <span className="w-11 h-11 rounded-full border border-zinc-200 flex items-center justify-center group-hover:bg-zinc-50 transition">
                <Image
                  src="/images/icon-play-video.svg"
                  alt="play"
                  width={24}
                  height={24}
                />
              </span>
            </button>
          </div>
        </div>

        <div className="md:w-1/2 relative mt-16 md:mt-0 flex justify-end">
          <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[500px] md:h-[500px] border-[40px] md:border-[55px] border-[#FF5D39]/10 rounded-full pointer-events-none"></div>
          
          <div className="relative z-10">
            <Image
              src="/images/img-hero.png"
              width={700}
              height={500}
              alt="image sporton hero"
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;