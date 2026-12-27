interface SearchInputProps {
  query: string;
  setQuery: (value: string) => void;
}

function SearchInput({ query, setQuery }: SearchInputProps) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(event) => setQuery(event.target.value)}
    />
  );
}

export default SearchInput;
