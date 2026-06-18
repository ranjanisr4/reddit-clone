import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import PostCard from "./components/PostCard";
import CreatePost from "./components/CreatePost";
import "./App.css";

const initialPosts = [
  {
    id: 1,
    title: "React is Awesome",
    author: "Ranjani",
    upvotes: 10
  },
  {
    id: 2,
    title: "Learning Spring Boot",
    author: "Anjali",
    upvotes: 5
  },
  {
    id: 3,
    title: "Java Backend Development",
    author: "Bhagyashree",
    upvotes: 15
  },
  {
    id:4,
    title: "Node.js for Beginners",
    author: "Abhishek",
    upvotes: 8
  }
];

function App() {
  const [allPosts, setAllPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const addPost = (title) => {
    if (!title.trim()) return;

    const newPost = {
      id: Date.now(),
      title,
      author: "Ranjani",
      upvotes: 0,
    };

    setAllPosts([newPost, ...allPosts]);
  };

  const filteredPosts = allPosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar />

      <div className="top-controls">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <CreatePost addPost={addPost} />

      <div className="container">
        <Sidebar />

        <div className="feed">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                title={post.title}
                author={post.author}
                upvotes={post.upvotes}
              />
            ))
          ) : (
            <h3>No Posts Found</h3>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;