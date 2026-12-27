import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { StarRatings } from "./component/StarRatings";
import App from './App.jsx'

// const style2 = "var";

// function Test() {
//   const [movieRating,setMovieRating] = useState(0);
//   return (
//     <div>
//       <StarRatings setMovieRating={setMovieRating} ratings={5} color="blue" myMessage={["Terrible","Bad","Okay","Good","Amazing"]} />
//       <h2>The movie was rated {movieRating} stars</h2>
//     </div>
//   )
// }

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* <StarRatings ratings={5} defaultRatings={3} myMessage={["Terrible","Bad","Okay","Good","Amazing"]} />
    <StarRatings ratings={10} color="red" size={24} className={style2} myMessage={["Terrible","Bad","Okay","Good","Amazing"]} defaultRatings={5} />
    <div>
      <Test/>
    </div> */}
  </StrictMode>
);
