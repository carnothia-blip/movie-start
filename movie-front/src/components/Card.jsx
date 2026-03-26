import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faStar } from "@fortawesome/free-solid-svg-icons";

export function Card({ item }) {
  const posterUrl = `https://image.tmdb.org/t/p/w500/${item.poster_path}`;

  return (
    <div className="group transition-transform duration-300 hover:-translate-y-2">
      <Link to={`/movie/${item.id}`}>
        <div className="aspect-[2/3] relative overflow-hidden rounded-lg shadow-lg">
          <img
            className="object-cover w-full h-full"
            src={posterUrl}
            alt={item.title}
          />
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
            <p className="text-white text-sm line-clamp-4 leading-relaxed">{item.overview}</p>
            <div className="flex items-center gap-1 mt-3 text-brand">
              <FontAwesomeIcon icon={faStar} className="text-xs" />
              <span className="text-sm font-bold">{(item.vote_average || 0).toFixed(1)}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col mt-4 px-1">
          <h4 className="text-white text-lg font-bold truncate group-hover:text-brand transition-colors">
            {item.title}
          </h4>
          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2 text-brand">
              <FontAwesomeIcon icon={faHeart} className="text-xs" />
              <span className="text-sm font-bold">{(item.vote_average || 0).toFixed(1)}</span>
            </div>
            <span className="text-xs text-gray-400 font-medium">
              {item.release_date?.split("-")[0]}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
