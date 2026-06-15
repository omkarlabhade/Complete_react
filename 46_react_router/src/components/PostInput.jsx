import { useContext, useRef } from "react"
import { Postcontext } from "../store/post-list-context";
const PostInput =()=>{

    const {getpost}=useContext(Postcontext);

    const useridElement=useRef()
    const posttitleElement=useRef()
    const postcontentElement=useRef()
    const posttagElement=useRef()
    const reactionsElement=useRef()

    const addpostElement=(event)=>{
        event.preventDefault()
        const userid = useridElement.current.value;
        const posttitle = posttitleElement.current.value;
        const postcontent = postcontentElement.current.value;
        const postag = posttagElement.current.value.split(" ");
        const reactions = reactionsElement.current.value;

        useridElement.current.value=""
        posttitleElement.current.value=""
        postcontentElement.current.value=""
        posttagElement.current.value=""
        reactionsElement.current.value=""


            fetch('https://dummyjson.com/posts/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title:posttitle ,
                body:postcontent,
                tags:postag,
                reactions: reactions,
                userId:userid
            })
            })
            .then(res => res.json())
            .then((post)=>{
                getpost(post)
            });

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
            <label htmlFor="tags" className="form-label">reactions</label>
            <input type="text" ref={reactionsElement} className="form-control" id="reactionsElement" placeholder="Enter reactions  here.."  />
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
