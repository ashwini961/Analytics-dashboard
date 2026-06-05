"use client";

import { memo } from "react";
import { Search } from "lucide-react";
import Input from "@/components/UI/Input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = memo(function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <Input
      type="text"
      placeholder="Search cryptocurrencies by name or symbol..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      icon={<Search className="h-4 w-4" />}
      className="max-w-md"
    />
  );
});

export default SearchBar;
