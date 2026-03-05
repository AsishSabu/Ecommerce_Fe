import React from "react";
import { ProductItem } from "../../../common/ProductItem";
import { ItemGroup } from "../../../ui/item";
import { Button } from "../../../ui/button";

const models = [
  {
    name: "v0-1.5-sm",
    description: "Everyday tasks and UI generation.",
    image: "/images/hero/banner-1.png",
    credit: "Valeria Reverdo on Unsplash",
  },
  {
    name: "v0-1.5-lg",
    description: "Advanced thinking or reasoning.",
    image: "/images/hero/banner-1.png",
    credit: "Michael Oeser on Unsplash",
  },
  {
    name: "v0-2.0-mini",
    description: "Open Source model for everyone.",
    image: "/images/hero/banner-1.png",
    credit: "Cherry Laithang on Unsplash",
  },
  {
    name: "v0-2.0-mini",
    description: "Open Source model for everyone.",
    image: "/images/hero/banner-1.png",
    credit: "Cherry Laithang on Unsplash",
  },
  {
    name: "v0-2.0-mini",
    description: "Open Source model for everyone.",
    image: "/images/hero/banner-1.png",
    credit: "Cherry Laithang on Unsplash",
  },
  {
    name: "v0-2.0-mini",
    description: "Open Source model for everyone.",
    image: "/images/hero/banner-1.png",
    credit: "Cherry Laithang on Unsplash",
  },
];

export const Arrival = () => {
  return (
    <div className="flex w-full  flex-col gap-4 p-8 ">
      <div className="flex justify-between items-center p-2">
        <h2 className="text-2xl font-semibold text-dark">New Arrivals</h2>

        <Button
          variant="outline"
          size="sm"
          className="rounded-full cursor-pointer border-gray-4  "
        >
          view all
        </Button>
      </div>
      <ItemGroup className="grid grid-cols-4 gap-4">
        {models.map((model) => (
          <ProductItem key={model.name} model={model} />
        ))}
      </ItemGroup>
    </div>
  );
};
