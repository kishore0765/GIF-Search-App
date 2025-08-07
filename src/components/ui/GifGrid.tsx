import React from "react";
import { fetchGifs } from "@/lib/giphy";
import { toast } from "react-hot-toast";

interface Props {
  query: string;
}

const GifGrid: React.FC<Props> = ({ query }) => {
  const [gifs, setGifs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    const getGifs = async () => {
      if (!query.trim()) {
        setGifs([]);
        return;
      }

      setLoading(true);
      try {
        const res = await fetchGifs(query);
        setGifs(res);
        if (res.length === 0) {
          toast("No GIFs found for \"" + query + "\"", { icon: "😢" });
        }
      } catch (error) {
        console.error("Error fetching GIFs:", error);
        toast.error("Failed to fetch GIFs");
      } finally {
        setLoading(false);
      }
    };

    getGifs();
  }, [query]);

  if (loading) return <p>Loading GIFs...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {gifs.map((gif) => (
        <img
          key={gif.id}
          src={gif.images.fixed_height.url}
          alt={gif.title || "GIF"}
          className="rounded shadow"
        />
      ))}
    </div>
  );
};

export default GifGrid;
