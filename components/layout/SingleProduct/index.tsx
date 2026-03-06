import React from "react";
import SingleImageGallery from "./SingleImageGallery";

const Singleproduct = () => {
  return (
    <div className="grid grid-cols-3">
      <div className="col-span-1">

      <SingleImageGallery />
      </div>
      <div>details</div>
      <div>add to cart</div>
    </div>
  );
};

export default Singleproduct;
