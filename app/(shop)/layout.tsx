import type { ReactNode } from "react";
import Link from "next/link";
import Header from "../../components/layout/Header/Header";

interface StoreLayoutProps {
  children: ReactNode;
}

export default function StoreLayout({ children }: StoreLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Main Content */}
      {/* <main className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full"> */}
        {children}
      {/* </main> */}

    </div>
  );
}
