import { useOutletContext, Link } from "react-router";
import { Section } from "./Section.jsx";
import { Spinner, Button, Container } from "./UI.jsx";

export function Home() {
  const { now, popular, topRated, loading } = useOutletContext();

  // 인기영화 첫 번째를 히어로에 표시
  const hero = popular && popular.length > 0 ? popular[0] : null;

  if (loading) return <Spinner full message="영화 정보를 가져오고 있습니다..." />;

  return (
    <>
      {/* 상단 비디오 영역 */}
      <section className="relative h-screen overflow-hidden">
        <video 
          src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-000-large.mp4" 
          className="absolute top-0 left-0 w-full h-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline 
        />
        <div className="absolute bg-black/50 w-full h-full top-0 left-0"></div>
        <Container className="relative flex flex-col justify-center items-center h-full text-center px-6">
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold text-brand">GOFLEX</h2>
          <p className="text-xl md:text-2xl text-white mt-4">최신 영화와 인기 작품을 만나보세요.</p>
          
          {hero && (
            <div className="mt-8 flex flex-col items-center gap-3">
              <p className="text-gray-300 text-lg">지금 인기 있는 영화</p>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{hero.title}</h3>
              <Link 
                to={`/movie/${hero.id}`} 
                className="bg-brand text-black px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity"
              >
                자세히 보기
              </Link>
            </div>
          )}
        </Container>
      </section>

      {/* 영화 목록 */}
      <div className="bg-dark-bg">
        <Section title="현재 상영작" items={now} />
        <Section title="인기 영화" items={popular} />
        <Section title="최고 평점" items={topRated} />
      </div>
    </>
  );
}