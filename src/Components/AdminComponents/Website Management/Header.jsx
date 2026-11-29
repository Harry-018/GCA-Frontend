import React from "react";
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  {
    label: "Home",
    key: "home",
    path: "/admin/website",
    subTabs: ["home", "mission-vision", "activities", "faqs"],
  },
  {
    label: "Transportation",
    key: "transportation",
    path: "/admin/website/transpo",
    subTabs: ["transportation"],
  },
  {
    label: "Tuition Fee",
    key: "tuition",
    path: "/admin/website/tuition",
    subTabs: ["tuition"],
  },
];

const Header = ({ activeTab = "home", onTabChange }) => {
  const navigate = useNavigate();

  const handleClick = (item) => {
    onTabChange?.(item.key);
    navigate(item.path);
  };

  return (
    <header className="flex w-full min-h-16 flex-nowrap items-center gap-x-5 overflow-x-auto rounded-2xl border border-parent-accent/20 bg-bone px-3 py-4 shadow-[0_2px_4px_rgba(0,0,0,0.18)] no-scrollbar sm:min-h-18 sm:gap-x-7 sm:px-4 sm:py-5">
      {NAV_ITEMS.map((item) => {
        const isActive = item.subTabs.includes(activeTab);

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => handleClick(item)}
            className={`shrink-0 whitespace-nowrap pb-1 text-[11px] transition lg:text-xs xl:text-sm ${
              isActive
                ? "text-parent-green underline underline-offset-8"
                : "text-gray-600 hover:text-parent-green"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </header>
  );
};

export default Header;
