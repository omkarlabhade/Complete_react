import { useContext, useRef } from "react"
import { Postcontext } from "../store/post-list-context";
const PostInput =()=>{

    const {getpost}=useContext(Postcontext);

    const useridElement=useRef()
    const posttitleElement=useRef()
    const postcontentElement=useRef()
    const posttagElement=useRef()

    const addpostElement=(event)=>{
        event.preventDefault()
        const userid = useridElement.current.value;
        const posttitle = posttitleElement.current.value;
        const postcontent = postcontentElement.current.value;
        const postag = posttagElement.current.value.split(" ");
        getpost(userid,posttitle,postcontent,postag);

        useridElement.current.value=""
        posttitleElement.current.value=""
        postcontentElement.current.value=""
        posttagElement.current.value=""

    }


  return <>  
    <form className="post_input" onSubmit={addpostElement}>
        <div className="mb-3">
            <label htmlFor="userid" className="form-label">UserId </label>
            <input type="text" ref={useridElement} className="form-control" id="useridElement" placeholder="Enter your ID here.."/>
        </div>

        <div className="mb-3">
            <label htmlFor="Title" className="form-label">Post Title</label>
            <input type="text" ref={posttitleElement} className="form-control" id="posttitleElement" placeholder="Enter your post title here.. " />
        </div>

        <div className="mb-3">
            <label htmlFor="body" className="form-label">Add More Info</label>
            <textarea rows={4} type="text" ref={postcontentElement} className="form-control" id="postcontentElement" placeholder="Add more discription... " />
        </div>

        <div className="mb-3">
            <label htmlFor="tags" className="form-label">tags</label>
            <input type="text" ref={posttagElement} className="form-control" id="posttagElement" placeholder="Enter tags here.."  />
        </div>
        
    
    <button type="submit" className="btn btn-primary">Submit</button>
    </form>
</>
}
export default PostInput
