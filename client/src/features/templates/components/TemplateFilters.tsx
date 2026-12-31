import { Search, SlidersHorizontal } from "lucide-react";

interface TemplateFiltersProps {
  search: string;
  category: string;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export default function TemplateFilters({
  search,
  category,
  categories,
  onSearchChange,
  onCategoryChange,
}: TemplateFiltersProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search templates..."
          className="w-full rounded-xl border border-gray-200 bg-[#FAFAFC] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#6255E7] focus:ring-2 focus:ring-violet-100"
        />
      </div>

      <div className="flex items-center gap-2 sm:w-auto">
        <SlidersHorizontal size={17} className="shrink-0 text-gray-400" />

        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-[#FAFAFC] px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#6255E7] sm:min-w-[180px]"
        >
          <option value="All">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}