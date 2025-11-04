import React from "react";

const Shimmer = () => {
  console.log("show shimmer ui");
  return Array(20)
    .fill(0)
    .map((n, i) => (
      <div key={i} className="m-5 p-5 bg-gray-300 w-64 h-64"></div>
    ));
};

export default Shimmer;
