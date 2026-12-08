"use client";

type SearchBarProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <div className="w-full">

      <input
        type="search"
        aria-label="Search animals"
        placeholder="Search for an animal..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full px-5 py-4 bg-white border border-[#A3AD85] rounded-lg outline-none focus:ring-2 focus:ring-[#87966A] transition"
      />

    </div>
  );
}