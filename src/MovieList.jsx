import { useNavigate } from "react-router-dom";

function MovieList() {
  const navigate = useNavigate();

  // Mock movie data (database badulu, ippudu array)
  const movies = [
    {
      id: 1,
      title: "Stranger Things",
      videoId: "b9EkMc79ZSU",
      image: "https://image.tmdb.org/t/p/w300/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    },
    {
      id: 2,
      title: "The Witcher",
      videoId: "ndl1W4ltcmg",
      image: "https://image.tmdb.org/t/p/w300/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
    },
    {
      id: 3,
      title: "Wednesday",
      videoId: "Di310WS8zLk",
      image: "https://image.tmdb.org/t/p/w300/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    },
    {
      id: 4,
      title: "Money Heist",
      videoId: "_InqQJRqGW4",
      image: "https://image.tmdb.org/t/p/w300/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    },
    {
      id: 5,
      title: "Dark",
      videoId: "rrwycJ08PSA",
      image: "https://image.tmdb.org/t/p/w300/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    },
    {
      id: 6,
      title: "The Crown",
      videoId: "JWtnJjn6ng0",
      image: "https://image.tmdb.org/t/p/w300/1M876KPjulVwppEpldhdc8V4o68.jpg",
    },
    {
      id: 7,
      title: "Squid Game",
      videoId: "oqxAJKy0ii4",
      image: "https://image.tmdb.org/t/p/w300/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
    },
    {
      id: 8,
      title: "Narcos",
      videoId: "U7elNhHwgBU",
      image: "https://image.tmdb.org/t/p/w300/rTmal9fDbwh5F0waol2hq35U4ah.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white px-6 py-8 md:px-12">
      {/* Navbar */}
      <nav className="flex justify-between items-center mb-8">
        <h1 className="text-red-600 text-3xl font-extrabold tracking-wider">
          NETFLIX
        </h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-zinc-700 hover:bg-zinc-600 text-white text-sm font-medium
                     px-4 py-2 rounded transition duration-200 cursor-pointer"
        >
          ← Back
        </button>
      </nav>

      <h2 className="text-2xl font-bold mb-6">Popular on Netflix</h2>

      {/* Movies  render here — Step 2 lo */}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {movies.map(function (movie) {
          return (
            <div
              onClick={() => {
                navigate("/player", {
                  state: { videoId: movie.videoId, title: movie.title },
                });
              }}
              key={movie.id}
              className="cursor-pointer hover:scale-105 transition duration-200"
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-72 object-cover rounded-md"
              />
              <p className="text-sm mt-2 text-gray-300">{movie.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MovieList;
