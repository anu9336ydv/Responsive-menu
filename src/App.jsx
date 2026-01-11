import { useState } from "react";
import "./index.css"; // Make sure to import the CSS file

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* This button toggles the menu and changes its icon */}
      <button className="micon" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? (
          <span>&times;</span> // Show a cross when the menu is open
        ) : (
          <span>&#9776;</span> // Show a hamburger when the menu is closed
        )}
      </button>

      {/* The menu slides in and out based on the 'active' class */}
      <div className={`menu ${isOpen ? "active" : ""}`}>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Course</li>
          <li>Gallery</li>
          <li>Contact</li> {/* Text updated to match the image */}
        </ul>
      </div>
    </div>
  );
}

export default App;
