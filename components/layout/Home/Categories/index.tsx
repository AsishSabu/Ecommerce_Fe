"use client";

import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { useCallback, useEffect, useRef, useState } from "react";
import { SingleItem } from "./SingleItem";
import { Button } from "../../../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Categories() {
  const sliderRef = useRef<SwiperRef>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isEnd, setIsEnd] = useState(false);

  const handlePrev = () => sliderRef.current?.swiper.slidePrev();
  const handleNext = () => sliderRef.current?.swiper.slideNext();

  const onSlideChange = useCallback(() => {
    if (sliderRef.current?.swiper) {
      setCurrentIndex(sliderRef.current.swiper.activeIndex);
      setIsEnd(sliderRef.current.swiper.isEnd);
    }
  }, []);

  const categories = [
    {
      id: 1,
      title: "Electronics",
      slug: "electronics",
      img: "/images/categories/categories-01.png",
    },
    {
      id: 2,
      title: "Fashion",
      slug: "fashion",
      img: "/images/categories/categories-02.png",
    },
    {
      id: 3,
      title: "Furniture",
      slug: "furniture",
      img: "/images/categories/categories-03.png",
    },
    {
      id: 4,
      title: "Groceries",
      slug: "groceries",
      img: "/images/categories/categories-04.png",
    },
    {
      id: 5,
      title: "Beauty",
      slug: "beauty",
      img: "/images/categories/categories-05.png",
    },
    {
      id: 6,
      title: "Sports",
      slug: "sports",
      img: "/images/categories/categories-06.png",
    },
    {
      id: 7,
      title: "Toys",
      slug: "toys",
      img: "/images/categories/categories-07.png",
    },
    {
      id: 8,
      title: "Books",
      slug: "books",
      img: "/images/categories/categories-08.png",
    },
    {
      id: 9,
      title: "Home Decor",
      slug: "home-decor",
      img: "/images/categories/categories-09.png",
    },
    {
      id: 10,
      title: "Appliances",
      slug: "appliances",
      img: "/images/categories/categories-10.png",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-4 p-8  border-t border-b border-gray-3 mb-10">
      <div className="flex justify-between items-center p-2">
        <h2 className="text-2xl font-semibold text-dark">Shop by Category</h2>
        <div className="flex gap-3">
          <Button
            onClick={handlePrev}
            variant="outline"
            size="icon"
            className="rounded-full cursor-pointer border-gray-4  "
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-5 w-5 " />
          </Button>
          <Button
            onClick={handleNext}
            variant="outline"
            size="icon"
            className="rounded-full cursor-pointer border-gray-4"
            disabled={isEnd}
          >
            <ChevronRight className="h-5 w-5 " />
          </Button>
        </div>
      </div>
      <Swiper
        ref={sliderRef}
        slidesPerView={6}
        modules={[Navigation]}
        onSlideChange={onSlideChange}
        style={{ width: "100%" }}
        breakpoints={{
          0: {
            slidesPerView: 2,
          },
          1000: {
            slidesPerView: 4,
          },
          1200: {
            slidesPerView: 6,
          },
        }}
      >
        {categories.map((item) => (
          <SwiperSlide key={item.id}>
            <SingleItem item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
