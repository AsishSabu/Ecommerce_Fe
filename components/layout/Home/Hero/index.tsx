import React from "react";
import HeroCorousel from "./HeroCorousel";
import HeroBanner from "./HeroBanner";

const Hero = () => {
  const sliders = [
    {
      discountRate: 25,
      sliderImage: "/images/hero/slider-1.png",
      product: {
        title: "Wireless Noise Cancelling Headphones",
        slug: "wireless-noise-cancelling-headphones",
        shortDescription:
          "Experience immersive sound with advanced noise cancellation and long-lasting battery life.",
      },
    },
    {
      discountRate: 40,
      sliderImage: "/images/hero/slider-2.png",
      product: {
        title: "Smart Fitness Watch",
        slug: "smart-fitness-watch",
        shortDescription:
          "Track your health, workouts, and notifications with this stylish and powerful smartwatch.",
      },
    },
    {
      discountRate: 30,
      sliderImage: "/images/hero/slider-3.png",
      product: {
        title: "Running Sports Shoes",
        slug: "running-sports-shoes",
        shortDescription:
          "Lightweight running shoes designed for comfort, speed, and durability during workouts.",
      },
    },
  ];

  const bannerItems = [
    {
      bannerName: "iPhone 15 Pro",
      color: "#D7EBF2",
      subtitle: "Experience next-level performance with A17 Pro chip",
      bannerImage: "/images/hero/banner-1.png",
      product: {
        slug: "iphone-15-pro",
        price: 129999,
        discountedPrice: 119999,
      },
    },
    {
      bannerName: "Sony WH-1000XM5",
      color: "#EAE7DE",
      subtitle: "Industry leading noise cancellation headphones",
      bannerImage: "/images/hero/banner-2.png",
      product: {
        slug: "sony-wh1000xm5",
        price: 34999,
        discountedPrice: 29999,
      },
    },
  ];
  return (
    <section className="max-w-7xl overflow-hidden pb-12 pt-20 lg:pt-40  grid grid-cols-1 lg:grid-cols-3 gap-4 mx-auto">
      <div className="col-span-2 bg-[#f3f3f3] rounded-lg shadow-sm">
        <HeroCorousel sliders={sliders} />
      </div>

      <div className="col-span-1 flex flex-col gap-2 ">
        {bannerItems.map((item, index) => (
          <HeroBanner bannerItem={item} key={index} />
        ))}
      </div>
    </section>
  );
};

export default Hero;
