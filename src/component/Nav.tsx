import React from "react";
import SearchInput from "./SearchInput";

interface NavProps {
  children?: React.ReactNode;
}

export const NavBar = ({ children }: NavProps) => {
  return (
    <nav className="nav-bar">
      <Logo />
      {children}
    </nav>
  );
};

export default function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>usePopcorn</h1>
    </div>
  );
}

export function Results({ movies }: { movies: unknown[] }) {
  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  );
}
