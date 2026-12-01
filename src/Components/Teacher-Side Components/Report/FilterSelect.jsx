import React from "react";

const FilterSelect = ({ value, options, onChange, className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block h-9 w-full rounded-xl border border-gray-300 bg-bone py-0 pl-2 pr-7 text-[9px] leading-9 text-gray-600 transition-colors sm:h-8 sm:pl-3 sm:pr-8 sm:text-xs sm:leading-8"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterSelect;
