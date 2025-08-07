import React from "react";

interface Props {
  query: string;
  setQuery: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ query, setQuery }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <input
      type="text"
      value={query}
      placeholder="Search a GIF (e.g., happy,sad,funny...)"
      onChange={handleChange}
      className="w-full px-4 py-2 border rounded-md shadow-sm"
    />
  );
};

export default SearchBar;
