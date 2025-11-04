import React, { useEffect, useState } from "react";
import MemeCard from "./MemeCard";
import Shimmer from "./Shimmer";

const MemeComponent = () => {
  const [memesData, setMemesData] = useState([]);
  const [showShimmer, setShowShimmer] = useState(false);

  useEffect(() => {
    fetchMemes();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScroll = () => {
    // scrollY - how much user has scrolled
    // innerHeight - height of the window (visible section)
    // document.body.scrollHeight - total height of the web page (Basically once this much content has been seen, we need new data to show)
    if (document.body.scrollHeight <= window.scrollY + window.innerHeight) {
      fetchMemes();
    }
  };

  const fetchMemes = async () => {
    setShowShimmer(true);
    const data = await fetch("https://meme-api.com/gimme/10");
    const json = await data.json();
    setShowShimmer(false);
    setMemesData((memesData) => [...memesData, ...json.memes]);
  };

  console.log("MemeComponent", memesData);
  return (
    <div className="flex flex-wrap justify-center">
      {memesData?.map((meme, i) => (
        <MemeCard key={i} data={meme} />
      ))}

      {showShimmer && <Shimmer />}
    </div>
  );
};

export default MemeComponent;
