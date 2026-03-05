import Image from "next/image";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../ui/card";

type Product = {
  slug: string;
  price: number;
  discountedPrice?: number | null;
};

type BannerItem = {
  bannerName: string;
  color: string;
  subtitle: string;
  bannerImage: string;
  product: Product;
};

const HeroBanner = ({ bannerItem }: { bannerItem: BannerItem }) => {
  return (
    <Card
      className="@container/card relative overflow-hidden rounded-lg  border-0 flex items-center cursor-pointer h-full shadow-sm"
      style={{ backgroundColor: bannerItem.color }}
    >
      <div className="flex flex-col gap-2">
        <CardHeader>
          <CardTitle className="text-lg font-semibold tabular-nums @[250px]/card:text-2xl">
            {bannerItem.bannerName}
          </CardTitle>
          <CardDescription>{bannerItem.subtitle}</CardDescription>
        </CardHeader>
        <CardFooter className="flex-col items-start  text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {bannerItem.product.slug}{" "}
          </div>
          <div className="text-muted-foreground flex gap-2 items-center ">
            {bannerItem.product.discountedPrice ? (
              <>
                <span className="line-through text-lg font-medium text-muted-foreground">
                  {bannerItem.product.price.toFixed(2)}
                </span>
                <span className="text-2xl font-bold">
                  {bannerItem.product.discountedPrice.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold">
                {bannerItem.product.price.toFixed(2)}
              </span>
            )}
          </div>
        </CardFooter>
      </div>
      <div>
        <Image
          src={bannerItem.bannerImage}
          alt="Banner Image"
          width={170}
          height={210}
          className=" w-full h-full object-cover "
        />
      </div>
    </Card>
  );
};

export default HeroBanner;
