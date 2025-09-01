import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { PostContext } from "../PostContext/PostContext";
import moment from "moment";
import styles from "./PostCard.module.css";


export default function PostCard({ post, callback }) {

  const [showComments, setShowComments] = useState(false);
  const [showNewComment, setShowNewComment] = useState(1);
  const [newComment, setNewComment] = useState("");
  let [commentss, setComments] = useState([]);

  let { createComment, DeletePost } = useContext(PostContext);

  useEffect(() => {
    setComments(post?.comments ?? []);
  }, [post]);

  async function addMoreComment(e) {
    e.preventDefault();
    let response = await createComment({ content: newComment, post: post._id });
    console.log(response, "comment added");
    setComments(response);

  }

  async function deletePost(id) {
    let response = await DeletePost(id);
    console.log(response, "Post deleted");
    callback();
  }
  return (
    <div className={`shadow-md p-4 w-full max-w-2xl mx-auto my-6 relative transition-all duration-200 ${styles.card}`}>
      <button onClick={() => deletePost(post._id)} className={`btn btn-error btn-lg absolute cursor-pointer ${styles.deleteBtn}`}>Delete</button>
      <Link to={`/PostDetails/${post._id}`}>
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar">
            <div className="w-15 rounded-full">
              <img src={post?.user?.photo} alt="User" />
            </div>
          </div>
          <div>
            <p className="font-bold">{post?.user?.name}</p>
            <p className="text-sm text-gray-400">{moment(post?.createdAt).fromNow()}</p>
          </div>
        </div>
      </Link>
      <p className="mb-3">
        {post.body}
      </p>

      <img src={post.image} className={`rounded-lg mb-4 ${styles.image}`} alt="Post" />

      <div className="flex gap-3 text-sm text-gray-500">
        <button className="btn btn-ghost btn-sm">👍 Like</button>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setShowComments(!showComments)}
        >
          💬 Comment {commentss?.length ?? 0}
        </button>
        <button className="btn btn-ghost btn-sm">↪️ Share</button>
      </div>

      {/* Toggle Comments Section */}
      {showComments && (
        <div className="mt-4">
          {(commentss?.length ?? 0) > showNewComment && (
            <button
              className="bg-white border border-gray-300 rounded-lg shadow-sm py-2 px-4 inline-flex items-center text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              onClick={() => setShowNewComment(showNewComment + 4)}
            >
              Show More Comments
            </button>
          )}

          {/* Existing Comments */}
          {(commentss ?? []).slice(0, showNewComment).map((comment) => (
            <div key={comment._id}>
              <div className="mb-2 flex justify-between gap-3 items-center">
                <div className="avatar">
                  <div className="w-15 h-15 rounded-full ">
                    <img
                      src={comment?.commentCreator?.photo}
                      alt={comment?.commentCreator?.name}
                    />
                  </div>
                </div>
                <p>{comment?.commentCreator?.name}</p>
                <div className="chat-bubble w-full">{comment?.content}</div>
              </div>
            </div>
          ))}

          {/* New Comment Input */}
          <form
            onSubmit={(e) => addMoreComment(e)}
            className="flex gap-5 content-between items-center"
          >
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              name="content"
              placeholder="Write a comment..."
              className="input input-bordered w-full"
            />
            <button className="px-3 py-2 bg-blue-400 text-white rounded-xl ">
              Add
            </button>
          </form>
        </div>
      )}

    </div>
  );
}