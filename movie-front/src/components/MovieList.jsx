import { Link } from "react-router";

export default function MovieList({ movies }) {
  const getImagePath = (path) => path.startsWith('http') ? path : `https://image.tmdb.org/t/p/w500${path}`;

  return (
    <section className="bg-dark-bg py-20 px-48">
      <div className="max-w-[1536px] mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <h3 className="text-white text-3xl font-bold">지금 가장 핫한 영화</h3>
          <button className="text-brand text-lg font-medium hover:opacity-80 transition-opacity">전체보기 &gt;</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <Link to={`/movie/${movie.id}`} key={movie.id} className="group cursor-pointer">
              <div className="relative aspect-[2/3] overflow-hidden rounded-lg mb-3">
                <img 
                  src={getImagePath(movie.poster_path)} 
                  alt={movie.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-bold px-4 py-2 border-2 border-white rounded-full">상세보기</span>
                </div>
              </div>
              <h4 className="text-white font-semibold text-lg truncate">{movie.title}</h4>
              <div className="flex items-center gap-1">
                <span className="text-brand">★</span>
                <span className="text-gray-400 text-sm font-medium">{movie.vote_average.toFixed(1)}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
