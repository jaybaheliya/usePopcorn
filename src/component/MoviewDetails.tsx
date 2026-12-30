import { useEffect, useState } from "react";
import { StarRatings } from "./StarRatings";
import { Loading } from "../App";
import type { WatchedMovie } from "./main";

interface MovieDetailsProps {
  selectedId: string;
  handleClose: any;
  KEY: string;
  onAddWatched: any;
  watched: WatchedMovie[];
}

interface MovieDetail {
  Title: string;
  Year: string;
  Poster: string;
  Runtime: string;
  imdbRating: string;
  Plot: string;
  Released: string;
  Actors: string;
  Director: string;
  Genre: string;
}

export const MoviewDetails = ({
  selectedId,
  handleClose,
  KEY,
  onAddWatched,
  watched,
}: MovieDetailsProps) => {
  // const [movie, setMovies] = useState<Partial<MovieDetail>>({});
  const [movie, setMovies] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [userRating, setUserRating] = useState(0);
  const isWatched = watched.map((movie) => movie.imdbID).includes(selectedId);

  const watchedUserRated = watched.find((movie) => movie.imdbID === selectedId)
    ?.userRating;

  // console.log('isWatched::',isWatched);

  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedId,
      Title: title,
      Year: year,
      Poster: poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
      userRating,
    };
    // console.log("new watched", newWatchedMovie);
    onAddWatched(newWatchedMovie);
    handleClose();
  }

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  useEffect(() => {
    const controller = new AbortController();
    async function fetchMovieDetails() {
      try {
        setIsLoading(true);
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${KEY}&i=${encodeURIComponent(
            selectedId,
          )}`,
          {
            signal: controller.signal,
          },
        );
        if (!res.ok) {
          throw new Error("Something went wrong with fetching movies");
        }
        const data = await res.json();
        setMovies(data);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          console.error(err.message);
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    fetchMovieDetails();
  }, [selectedId]);

  useEffect(() => {
    if (!title) return;
    document.title = `Movie | ${title}`;

    return () => {
      document.title = "usePopcorn";
    };
  }, [title]);

  useEffect(() => {
    const handleKeyDown = (e: any) => {
      if (e.code == "Escape") {
        handleClose();
        console.log("CLOSE");
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="details">
      {isLoading && <Loading />}
      {!isLoading && !error && (
        <>
          <header>
            <button className="btn-back" onClick={handleClose}>
              &larr;
            </button>
            <img src={poster} alt={`Poster of ${movie} movie`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐️</span>
                {imdbRating} IMDb rating
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRatings
                    ratings={10}
                    color="yellow"
                    size={24}
                    myMessage={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
                    setMovieRating={setUserRating}
                  />

                  {userRating > 0 && (
                    <button className="btn-add" onClick={handleAdd}>
                      + Add to list
                    </button>
                  )}
                </>
              ) : (
                <p>
                  You have ranked this movie <strong>{watchedUserRated}</strong>{" "}
                  🥳
                </p>
              )}
            </div>

            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by {director}</p>
          </section>
        </>
      )}
    </div>
  );
};
