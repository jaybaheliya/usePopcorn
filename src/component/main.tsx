import React, { useState } from "react";

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  handleWatchedDelete: any;
}

export interface WatchedMovie extends Movie {
  runtime: number;
  imdbRating: number;
  userRating: number;
}

export interface ListBoxProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  movies?: Movie[];
  children?: React.ReactNode;
}

export interface WatchedBoxProps {
  isOpen2: boolean;
  setIsOpen2: React.Dispatch<React.SetStateAction<boolean>>;
  watched?: WatchedMovie[];
  avgImdbRating?: number;
  avgUserRating?: number;
  avgRuntime?: number;
  children?: React.ReactNode;
}

export interface WatchedSummaryProps {
  avgImdbRating: number;
  avgUserRating: number;
  avgRuntime: number;
  watched: WatchedMovie[];
  isOpen2?: boolean;
  setIsOpen2?: React.Dispatch<React.SetStateAction<boolean>>;
}

interface MainProps {
  children: React.ReactNode;
}

function Main({ children }: MainProps) {
  return <main className="main">{children}</main>;
}

export default Main;

export function WatchedBox({ setIsOpen2, isOpen2, children }: WatchedBoxProps) {
  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen2((open) => !open)}
      >
        {isOpen2 ? "–" : "+"}
      </button>
      {isOpen2 && (
        <>
          {children}
          {/* <WatchedSummery
            watched={watched}
            avgImdbRating={avgImdbRating}
            avgUserRating={avgUserRating}
            avgRuntime={avgRuntime}
            isOpen2={isOpen2}
            setIsOpen2={setIsOpen2}
          />
          <WatchedMoviesList watched={watched} /> */}
        </>
      )}
    </div>
  );
}

export function WatchedSummery({
  avgImdbRating,
  avgUserRating,
  avgRuntime,
  watched,
}: WatchedSummaryProps) {
  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating.toFixed(2)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime.toFixed(2)} min</span>
        </p>
      </div>
    </div>
  );
}

interface WatchedMoviesListProps {
  watched: WatchedMovie[];
  handleWatchedDelete: (id: string) => void;
}

export function WatchedMoviesList({
  watched,
  handleWatchedDelete,
}: WatchedMoviesListProps) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMoviesListItems
          handleWatchedDelete={handleWatchedDelete}
          key={movie.imdbID}
          movie={movie}
        />
      ))}
    </ul>
  );
}

function WatchedMoviesListItems({
  movie,
  handleWatchedDelete,
}: {
  movie: WatchedMovie;
  handleWatchedDelete: (id: string) => void;
}) {
  const { Title: title, Year: year, Poster: poster } = movie;
  return (
    <li key={movie.imdbID}>
      <img src={poster} alt={`${title} poster`} />
      <h3>{title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
      <button className="btn-delete" onClick={() => handleWatchedDelete(movie.imdbID)}>X</button>
      </div>
    </li>
  );
}

/* ListBox */
export function Box({ children }: ListBoxProps) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && children}
    </div>
  );
}

export function MovieList({
  movies,
  handleSelectMovie,
}: {
  movies: Movie[];
  handleSelectMovie: any;
}) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movie
          key={movie.imdbID}
          movie={movie}
          handleSelectMovie={handleSelectMovie}
        />
      ))}
    </ul>
  );
}

function Movie({
  movie,
  handleSelectMovie,
}: {
  movie: Movie;
  handleSelectMovie: any;
}) {
  const { Title: title, Year: year, Poster: poster } = movie;

  return (
    <li onClick={() => handleSelectMovie(movie.imdbID)}>
      <img src={poster} alt={`${title} poster`} />
      <h3>{title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
