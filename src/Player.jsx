import { useNavigate, useLocation } from "react-router-dom";

function Player() {
  const navigate = useNavigate();
  const location = useLocation();
  const { videoId, title } = location.state;

  return (
    <div className="min-h-screen bg-black text-white px-6 py-8 md:px-12">
      <nav className="flex justify-between items-center mb-8">
        <h1 className="text-red-600 text-3xl font-extrabold tracking-wider">
          NETFLIX
        </h1>
        <button
          onClick={() => navigate("/movielist")}
          className="bg-zinc-700 hover:bg-zinc-600 text-white text-sm font-medium
                     px-4 py-2 rounded transition duration-200 cursor-pointer"
        >
          ← Back
        </button>
      </nav>

      <h2 className="text-2xl font-bold mb-6">{title}</h2>

      <div className="flex justify-center">
        <iframe
          width="900"
          height="500"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg max-w-full"
        ></iframe>
      </div>
    </div>
  );
}

export default Player;