import { useState } from "react";

/* Here, destructuring is used to pass in the prop items directly into the components. */
const StudentCard = ({
  name,
  age,
  course,
  location,
  bio,
  skills,
  level,
  favorite,
}) => {
  /* State management is seen here also. It is used to hide/show the bio and mark/unmark as favorite. */
  const [showBio, setShowBio] = useState(false);
  const [Favorite, setFavorite] = useState(false);

  function toggleBio() {
    setShowBio((prevShowBio) => !prevShowBio);
  }

  function toggleFavorite() {
    setFavorite((prevFavorite) => !prevFavorite);
  }

  /* Here, the prop items are passed into html tags so as to render the students' array without hard coding it in or repeating them.  */
  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p>{age}</p>
      <p>{course}</p>
      <p>{location}</p>
      <p>
        {/* State is used here also to show/hide the student's bio */}
        <button className="Show-Bio" onClick={toggleBio}>
          {/* Conditional rendering is used here to display either show or hide in the button */}
          {showBio ? "Hide Bio" : "Show Bio"}
        </button>
        {showBio && <p>{bio}</p>}
      </p>
      <p>{skills}</p>
      <p>{level}</p>
      <p>
        {favorite}

        {/* State is also used here to mark a student as the favorite */}
        <button className="Favorite-btn" onClick={toggleFavorite}>
          {/* conditional rendering is used to display either favorite student or to mark it as a favorite student */}
          {Favorite ? "⭐ Favorite Student" : "☆ Mark as Favorite"}
        </button>
        {favorite && "⭐ Favorite Student"}
      </p>
    </div>
  );
};

export default StudentCard;
