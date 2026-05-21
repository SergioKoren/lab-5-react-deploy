import { useEffect, useState } from "react";

function Reviews() {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // отримання з API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/13/comments")
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(err => console.error(err));
  }, []);

  // додати відгук
  const addComment = () => {
    if (!newComment.trim()) return;

    const newObj = {
      id: Date.now(),
      name: "You",
      body: newComment,
      email: "your@email.com",
    };

    setComments([newObj, ...comments]);
    setNewComment("");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
      
      <h2 className="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-2">
        Відгуки
      </h2>

      {/* ФОРМА ДОДАВАННЯ */}
      <div className="mb-4 flex gap-2">
        <input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Написати відгук..."
          className="border p-2 rounded w-full"
        />

        <button
          onClick={addComment}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          Додати
        </button>
      </div>

      {/* СПИСОК */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="p-4 rounded-xl bg-gray-50 hover:bg-blue-50 transition"
          >
            <h4 className="font-semibold">{comment.name}</h4>
            <p className="text-gray-600 text-sm mt-1">{comment.body}</p>
            <p className="text-xs text-gray-400 mt-2">{comment.email}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Reviews;