import SearchBar from "@/components/ui/SearchBar";
import GifGrid from "@/components/ui/GifGrid";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { fetchTrendingGif } from "@/lib/giphy";
import { Button } from "@/components/ui/button";

const Home = () => {
  const [query, setQuery] = useState<string>("");
  const [luckyGif, setLuckyGif] = useState<any | null>(null);

  const handleClear = () => {
    setQuery("");
    setLuckyGif(null);
    toast.success("Search cleared!");
  };

  const handleFeelingLucky = async () => {
    try {
      const gif = await fetchTrendingGif();
      if (gif) {
        setLuckyGif(gif);
        toast("Enjoy your lucky GIF!", { icon: "🎉" });
      } else {
        toast.error("Could not fetch a lucky GIF, please try again later.");
      }
    } catch (error) {
        console.log("Error fetching lucky GIF:", error);
        toast.error("Error getting lucky GIF, please try again later.");
    }   
  };

  return (
    <div className="w-full max-w-4xl mx-auto text-center space-y-6 p-5">
      <Toaster />
      <h1 className="text-3xl font-bold">GIFS Quest 🎉</h1>
      <SearchBar query={query} setQuery={setQuery} />

      <div className="flex justify-center gap-4">
        <Button
          onClick={handleClear}
          className="px-4 py-2 bg-red-500 text-white rounded shadow hover:bg-red-600"
        >
          Clear Search
        </Button>
        <Button
          onClick={handleFeelingLucky}
          className="px-4 py-2 bg-indigo-500 text-white rounded shadow hover:bg-indigo-600"
        >
          Feeling Lucky
        </Button>
      </div>

      {luckyGif && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">🎯 Your Lucky GIF</h2>
          <img
            src={luckyGif.images.fixed_height.url}
            alt={luckyGif.title || "Lucky GIF"}
            className="mx-auto rounded shadow"
          />
        </div>
      )}

      <GifGrid query={query} />
    </div>
  );
};

export default Home;
