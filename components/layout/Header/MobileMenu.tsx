"use client";

import { X, ChevronRight } from "lucide-react";

export default function MobileMenu({ open, setOpen }: any) {
  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ease-out
  ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 transform-gpu transition-all duration-300 ease-out
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold text-lg">Job Management</h2>
          <button onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>

        <nav className="p-4 space-y-4">
          {["Dashboard", "Overview", "Layout", "Order", "Applications"].map(
            (item) => (
              <div
                key={item}
                className="flex justify-between items-center py-2 border-b cursor-pointer"
              >
                <span>{item}</span>
                <ChevronRight size={16} />
              </div>
            ),
          )}
        </nav>
      </div>
    </>
  );
}
