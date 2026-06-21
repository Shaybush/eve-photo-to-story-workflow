"use client";

import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type DropdownItem = {
  label: string;
  onClick: () => void;
  icon?: ReactNode;
};

type DropdownProps = {
  trigger: ReactNode;
  items: DropdownItem[];
  footerItem?: ReactNode;
};

export default function Dropdown({ trigger, items, footerItem }: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <div onClick={(e) => { e.stopPropagation(); setOpen((prev) => !prev); }} className="cursor-pointer">
        {trigger}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50 overflow-hidden"
          >
            <div className="py-2">
              {items.map((item, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    item.onClick();
                    setOpen(false);
                  }}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {item.icon && <span className="mr-2">{item.icon}</span>}
                  {item.label}
                </button>
              ))}
            </div>

            {footerItem && (
              <>
                <div className="border-t border-gray-200" />
                <div className="">{footerItem}</div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
