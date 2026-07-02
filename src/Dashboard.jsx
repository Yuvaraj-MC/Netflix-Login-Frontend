import { Navigate, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/");
  }
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex justify-between items-center px-6 py-4 md:px-12 bg-black/90 shadow-lg ">
        <h1 className="text-red-600  text-2xl md:text-3xl font-extrabold tracking-wider">
          NETFLIX
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded  transition duration-200 cursor"
        >
          Sign out
        </button>
      </nav>

      <div className="flex flex-col items-center justify-center  mt-32 px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Welcome to NetFlix 🎬
        </h2>
        <p className="text-gray-400 text-lg md:text-xl mb-8">
          Login Successful! Start streaming your favourite shows.
        </p>
        <div className="flex gap-4">
          <button onClick={()=>navigate("/movielist")} className="bg-white text-black font-semibold px-8 py-3 rounded
                             hover:bg-gray-200 transition duration-200 text-lg cursor-pointer">
            ▶ Play
          </button>
          <button onClick={()=>navigate("/moreinfo")}  className="bg-zinc-700 text-white font-semibold px-8 py-3 rounded hover:bg-zinc-600 transition duration-200 text-lg cursor-pointer">
            ℹ More Info
          </button>
        </div>


      </div>
    </div>
  );


}

  export default Dashboard;
