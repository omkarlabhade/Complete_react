import { useContext } from "react";
import { MdDeleteForever } from "react-icons/md";
import { Postcontext } from "../store/post-list-context";

const Post=({post})=>{

  const {deletepost}=useContext(Postcontext)
return <>
<div className="card post" style={{width: '18rem'}}>
  <div className="card-body">
    <h5 className="card-title">{post.title}
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" onClick={()=>{deletepost(post.id)}}>
      <MdDeleteForever />
      <span className="visually-hidden">unread messages</span>
    </span>
    </h5>
    <p className="card-text">{post.body}</p>
    {post.tags.map((tag)=>{
      return  <span className="badge text-bg-primary badge" key={tag}>{tag}</span>
    })}

  <button type="button" className="btn btn-success reactions position-relative" >
  Reactions
  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
    {post.reactions.likes}
    <span className="visually-hidden">unread messages</span>
  </span>
  </button>

  </div>
</div>

</>
}
export default Post
