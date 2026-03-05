import Image from "next/image";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";

export function ProductItem({ model }: { model: any }) {
  return (
    <Item key={model.name} variant="default" className="border border-gray-3 rounded-xl overflow-hidden">
      <ItemHeader className="bg-[#EAE7DE]">
        <Image
          src={model.image}
          alt={model.name}
          width={200}
          height={200}
          className="mx-auto"
        />
      </ItemHeader>
      <ItemContent className="p-2">
        <ItemTitle>{model.name}</ItemTitle>
        <ItemDescription>{model.description}</ItemDescription>
      </ItemContent>
    </Item>
  );
}
