import axios from "axios";

// TMDB API 설정
const apiKey = import.meta.env.VITE_TMDB_API_KEY;
if (!apiKey) {
  console.error("VITE_TMDB_API_KEY가 설정되지 않았습니다. .env 파일을 확인해 주세요.");
}

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  params: {
    api_key: apiKey,
    language:"ko-KR",
    region:"KR",
  },
});
export default api;