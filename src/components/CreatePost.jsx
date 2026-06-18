import { useState } from "react";

const CreatePost = ({ addPost }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = () => {
    addPost(title);
    setTitle("");
  };

  return (
    <div className="create-post">
      <input
        type="text"
        placeholder="Create a post..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Post
      </button>
    </div>
  );
};

export default CreatePost;