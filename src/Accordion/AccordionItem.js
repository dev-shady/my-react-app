import React from "react";
import downArrow from "../assets/images/down-arrow.png";
import upArrow from "../assets/images/up-arrow.png";

const AccordionItem = ({ data, index, selectedItemIndex, onClickHandler }) => {
  // console.log('key',data);
  const { title, body } = data;
  console.log("key", index);

  return (
    <div className="">
      <div
        className={`flex p-4 border border-l-gray-300 border-r-gray-300 border-b-gray-300 ${
          index === 0 ? "border-t-gray-300" : ""
        }`}
      >
        <h1 className="">{title}</h1>
        <img
          src={index === selectedItemIndex ? upArrow : downArrow}
          alt="icon"
          className="w-8 h-8 ml-auto cursor-pointer"
          onClick={() => onClickHandler(index)}
        />
      </div>
      {index === selectedItemIndex ? (
        <p className="p-4 border border-l-gray-300 border-r-gray-300 border-b-gray-300 ">
          {body}
        </p>
      ) : (
        <p></p>
      )}
    </div>
  );
};

export default AccordionItem;
