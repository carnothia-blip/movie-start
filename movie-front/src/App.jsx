import { useState, useEffect } from "react";
import { Outlet } from "react-router";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { Spinner } from "./components/UI.jsx";
import api from "./api/axios";

export default function App() {
  const [now, setNow] = useState(null);
  const [popular, setPopular] = useState(null);
  const [topRated, setTopRated] = useState(null);
  async function loadMovie() {
    try {
      const [res1, res2, res3] = await Promise.all([
        api.get("movie/now_playing"),
        api.get("movie/popular"),
        api.get("movie/top_rated"),
      ]);
      setNow(res1.data.results.filter((m) => m.poster_path));
      setPopular(res2.data.results.filter((m) => m.poster_path));
      setTopRated(res3.data.results.filter((m) => m.poster_path));
    } catch (error) {
      console.error("영화 데이터를 불러오는 데 실패했습니다:", error);
    }
  }

  useEffect(() => {
    loadMovie();
  }, []);

  const loading = now === null || popular === null || topRated === null;

  if (loading) {
    return <Spinner full message="영화 정보를 가져오고 있습니다..." />;
  }

  const ctx = {
    now: now || [],
    popular: popular || [],
    topRated: topRated || [],
    loading,
  };

  return (
    <>
      <Header />
      <div className="pt-16">
        <Outlet context={ctx} />
      </div>
      <Footer />
      <Chatbot />
    </>
  );
}