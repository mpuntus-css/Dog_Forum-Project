import { useState } from 'react'
import './Card.css'
import more from './more.png'
import { Link } from 'react-router-dom'
import { supabase } from '../client'

const getTimeAgo = (created_at) => {
    const postDate = new Date(created_at);
    const now = new Date();
    const diffMs = now - postDate;
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);

    if (diffHours > 0) {
        return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    } else if (diffMinutes > 0) {
        return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;
    } else {
        return `${diffSeconds} second${diffSeconds !== 1 ? "s" : ""} ago`;
    }
};

const Card = (props) =>  {
  
  
 const [count, setCount] = useState(props.upvote || 0);

 const [comments, setComments] = useState([]);
    const [commentInput, setCommentInput] = useState('');
 const handleAddComment = () => {
    if (commentInput.trim() !== '') {
      setComments(prev => [...prev, commentInput]);
      setCommentInput('');
    }
  };

const updateCount = async () => {
  const newCount = count + 1;
  setCount(newCount);

  await supabase
    .from('Posts')
    .update({ upvote: newCount })
    .eq('id', props.id);
};

  return (
      <div className="Card">
          <Link to={'edit/'+ props.id}><img className="moreButton" alt="edit button" src={more} /></Link>
          <h5 className="created_at"> Created: {getTimeAgo(props.created_at)}</h5>
          <h2 className="title"> {props.title}</h2>
          <p className="content">{props.content}</p>
          {props.image_URL && <img className="image" src={props.image_URL} alt="Dog's Photo"
            style={{ maxWidth: '300px', maxHeight: '300px', marginBottom: '8px' }} />
          }
          <button className="betButton" onClick={updateCount} >{count} 👍 </button>

                {/* Comment Section */}
      <div className="comments">
        <h3 className="font-semibold mb-2">Comments</h3>
        <ul className="mb-2">
          {comments.map((comment, index) => (
            <li key={index} className="border-b border-gray-200 py-1">
              {comment}
            </li>
          ))}
        </ul>
        <div className="flex">
          <input
            type="text"
            placeholder="Write a comment..."
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            className="border border-gray-300 rounded-l px-3 py-1 flex-grow"
          />
          <button
            onClick={handleAddComment}
            className="bg-blue-500 text-white px-3 py-1 rounded-r hover:bg-blue-600"
          >
            Add
          </button>
         </div>
      </div>
      </div>
  );
};

export default Card