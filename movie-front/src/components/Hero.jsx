export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 bg-dark-bg">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-000-large.mp4" type="video/mp4" />
        </video>
      </div>
      
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center h-full">
        <h2 className="text-[#FACC15] text-[128px] font-bold leading-none tracking-tight">
          GOFLEX
        </h2>
        <p className="text-white text-[60px] font-semibold">
          최신 영화와 인기 작품을 만나보세요.
        </p>
      </div>
    </section>
  );
}
