import Image from "next/image";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";
import { Heart, ShoppingCart } from "lucide-react";

export function ProductItem({ model }: { model: any }) {
  return (
    <Item
      key={model.name}
      variant="default"
      className="border border-gray-3 rounded-xl overflow-hidden"
    >
      <ItemHeader className="bg-[#EAE7DE] relative group">
        <Image
          src={model.image}
          alt={model.name}
          width={200}
          height={200}
          className="mx-auto"
        />
        <div className=" absolute flex flex-col gap-2 top-5 right-5 ">
          <Heart className="w-5 h-5 text-red hover:scale-110 cursor-pointer   opacity-0 -translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100" />
          <ShoppingCart className="w-5 h-5 text-red hover:scale-110 cursor-pointer opacity-0 -translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-200" />
        </div>
      </ItemHeader>
      <ItemContent className="p-2">
        <ItemTitle>{model.name}</ItemTitle>
        <ItemDescription>{model.description}</ItemDescription>
      </ItemContent>
    </Item>
  );
}
