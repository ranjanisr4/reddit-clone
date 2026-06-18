import { useState } from "react";

const PostCard = ({ title, author, upvotes }) => {
  const [votes, setVotes] = useState(upvotes);

  return (
    <div className="post-card">
      <h3>{title}</h3>

      <p>Posted by {author}</p>

      <p>⬆️ {votes}</p>

      <button onClick={() => setVotes(votes + 1)}>
        Upvote
      </button>
    </div>
  );
};

export default PostCard;