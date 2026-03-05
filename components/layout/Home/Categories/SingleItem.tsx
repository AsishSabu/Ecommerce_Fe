import Link from "next/link";
import React from "react";
import Image from "next/image";
export type CategoryItem = {
  id: number;
  title: string;
  slug: string;
  img: string;
};

type Props = {
  item: CategoryItem;
};

export const SingleItem = ({ item }: Props) => {
  return (
    <Link
      href={`/categories/${item.slug}`}
      className="flex flex-col items-center group p-3"
    >
      <div className="w-[130px] h-[130px] bg-[#EAE7DE] rounded-full flex items-center justify-center mb-4 border-b border-gray-4">
        {item.img && (
          <Image src={item.img} alt={item.title} width={80} height={80} />
        )}
      </div>

      <div className="flex justify-center">
        <h3 className="inline-block text-base font-medium text-center duration-500 text-dark group-hover:text-blue">
          {item.title}
        </h3>
      </div>
    </Link>
  );
};
