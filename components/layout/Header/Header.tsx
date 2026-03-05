"use client";

import Image from "next/image";
import Link from "next/link";
import { DesktopMenu } from "./DesktopMenu";
import { Heart, Search, ShoppingCart, User, Menu } from "lucide-react";
import { useState } from "react";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed left-0 top-0 w-full z-50 bg-white shadow-sm">
        <div className="flex justify-between items-center max-w-5xl mx-auto px-4 py-2">
          <div className="flex items-center gap-2 ">
            <button className="lg:hidden " onClick={() => setOpen(true)}>
              <Menu className="w-5 h-5 hover:scale-110" />
            </button>
            <Link className="block shrink-0" href="/">
              <div className="flex items-center gap-1">
                <Image
                  src={"/images/logo/logo.svg"}
                  alt="Logo"
                  width={30}
                  height={20}
                  priority
                />
                <span className="text-gray-700 text-sm font-medium">Ecom</span>
              </div>
            </Link>
          </div>
          <div className="hidden lg:block">
            <DesktopMenu />
          </div>
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 hover:scale-110" />
            <User className="w-5 h-5 hover:scale-110" />
            <Heart className="w-5 h-5 hover:scale-110" />
            <ShoppingCart className="w-5 h-5 hover:scale-110" />
          </div>
        </div>
      </header>

      <MobileMenu open={open} setOpen={setOpen} />
    </>
  );
};

export default Header;
