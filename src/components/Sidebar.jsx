import { useState } from "react";

const Sidebar = () => {
  const [expanded, setExpanded] = useState(false);

  const handleClick = () => {
    setExpanded(true);

    setTimeout(() => {
      setExpanded(false);
    }, 5000); // 5 seconds
  };

  return (
    <div
      className={`sidebar ${expanded ? "expanded" : "collapsed"}`}
      onClick={handleClick}
    >
      <h3>Topics</h3>

      {expanded && (
        <ul>
          <li>React</li>
          <li>Java</li>
          <li>Spring Boot</li>
          <li>Node.js</li>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;