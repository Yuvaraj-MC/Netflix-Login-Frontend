import { useNavigate } from "react-router-dom";

function Moreinfo() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 md:px-20">
      <h1 className="text-red-600 text-4xl font-extrabold mb-8 tracking-wider">
        About Netflix
      </h1>

      <p className="text-gray-300 text-lg leading-relaxed mb-6">
        Netflix is a streaming service that offers a wide variety of
        award-winning TV shows, movies, anime, documentaries, and more on
        thousands of internet-connected devices. Founded in 1997, it started as
        a DVD rental service before becoming the global streaming giant it is
        today.
      </p>

      <p className="text-gray-300 text-lg leading-relaxed mb-6">
        With Netflix, members can watch as much as they want, anytime, anywhere.
        There is always something new to discover, and new shows and movies are
        added every week. Content can be streamed on phones, tablets, smart TVs,
        laptops, and gaming consoles.
      </p>

      <p className="text-gray-300 text-lg leading-relaxed mb-8">
        Netflix is also known for its original productions, often called Netflix
        Originals, which include hit series and films produced in-house. This
        has helped Netflix build a strong global presence with content in many
        different languages and regions.
      </p>

      <button
        onClick={() => navigate("/dashboard")}
        className="bg-red-600 hover:bg-red-700 text-white font-semibold
                   px-6 py-2 rounded transition duration-200 cursor-pointer"
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default Moreinfo;
