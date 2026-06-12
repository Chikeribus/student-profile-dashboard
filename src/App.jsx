import "./App.css";
import Counter from "./Counter.jsx";
import StudentCard from "./StudentCard.jsx";
import SkillBadge from "./SkillBadge.jsx";
import { useState } from "react";

const students = [
  {
    id: 1,
    name: "Adibe Victor Chike",
    age: 33,
    course: "React Development",
    location: "Anambra, Nigeria",
    bio: "I am learning frontend development.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 2,
    name: "Obi Kosy Cynthia",
    age: 30,
    course: "Laravel Development",
    location: "Onitsha, Nigeria",
    bio: "I am  passionate about backend development and building robust applications.",
    skills: ["PHP", "Laravel"],
  },
  {
    id: 3,
    name: "Tunde Bello",
    age: 24,
    course: "Backend Development",
    location: "Abuja, Nigeria",
    bio: "I enjoy building APIs and working with databases.",
    skills: ["Node.js", "Express", "PostgreSQL"],
  },
  {
    id: 4,
    name: "Mary Okafor",
    age: 19,
    course: "UI/UX and Frontend",
    location: "Port Harcourt, Nigeria",
    bio: "I love designing and building beautiful user interfaces.",
    skills: ["Figma", "HTML", "CSS", "React", "Tailwind", "JavaScript"],
  },
];

function App() {
  const [showStudents, setShowStudents] = useState(false);
  const [showCounter, setShowCounter] = useState(false);

  /* Here, state is used to hide/display the students' profile section or to hide/display the counter section. */

  function toggleStudents() {
    setShowStudents((prevShowStudents) => !prevShowStudents);
  }

  function toggleCounter() {
    setShowCounter((prevShowCounter) => !prevShowCounter);
  }

  return (
    <>
      <div>
        <header>
          <h1>Student Profile Dashboard</h1>
          <p>
            Welcome to the Student Profile App. Here you can find information
            about our students and their skills.
          </p>
        </header>
        <div className="skills-section">
          <button className="Togglebtn" onClick={toggleStudents}>
            {/* Here, the double ampersand sign is used to change the texts on the buttons when clicked. */}
            {showStudents ? "Click to Hide Students" : "Click to Show Students"}
          </button>
          {showStudents && (
            <div>
              {/* Here, map is used to iterate over the students array and render them using the StudentCard component for each student. */}
              {students.map((student) => (
                <StudentCard
                  key={student.id}
                  name={student.name}
                  age={student.age}
                  course={student.course}
                  location={student.location}
                  bio={student.bio}
                  /* The skills property of each student is also mapped to render each skill with the SkillBadge components */
                  skills={student.skills.map((skill, index) => (
                    <SkillBadge key={`${skill}-${index}`} skill={skill} />
                  ))}
                  /* For the levels, conditional rendering is used here to display the level of each student depending on the number of skills he/she has.  */
                  level={
                    student.skills.length < 3
                      ? "Beginner"
                      : student.skills.length >= 3 && student.skills.length <= 5
                        ? "Intermediate"
                        : "Advanced"
                  }
                  favorite={student.favorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="counter-section">
        <button className="Togglebtn" onClick={toggleCounter}>
          {showCounter ? "Click to Hide Counter" : "Click to Show Counter"}
        </button>
        {showCounter && <Counter />}
      </div>
    </>
  );
}

export default App;
