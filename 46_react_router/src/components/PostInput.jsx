import { Form } from "react-router-dom";
import { redirect } from "react-router-dom";
const PostInput =()=>{


  return <>  
    <Form method='POST' className="post_input">
        <div className="mb-3">
            <label htmlFor="userid" className="form-label">UserId </label>
            <input type="text" name="userId" className="form-control" id="useridElement" placeholder="Enter your ID here.."/>
        </div>

        <div className="mb-3">
            <label htmlFor="Title" className="form-label">Post Title</label>
            <input type="text" name="title" className="form-control" id="posttitleElement" placeholder="Enter your post title here.. " />
        </div>

        <div className="mb-3">
            <label htmlFor="body" className="form-label">Add More Info</label>
            <textarea rows={4} type="text" name="body" className="form-control" id="postcontentElement" placeholder="Add more discription... " />
        </div>

        <div className="mb-3">
            <label htmlFor="tags" className="form-label">reactions</label>
            <input type="text" name="reactions" className="form-control" id="reactionsElement" placeholder="Enter reactions  here.."  />
        </div>

        <div className="mb-3">
            <label htmlFor="tags" className="form-label">tags</label>
            <input type="text" name="tags" className="form-control" id="posttagElement" placeholder="Enter tags here.."  />
        </div>
        
    
    <button type="submit" className="btn btn-primary">Submit</button>
    </Form>
</>
}

export async function createpostAction(data){
const fromdata = await data.request.formdata();
const postdata = Object.fromEntries(fromdata)

console.log(postdata)

    fetch('https://dummyjson.com/posts/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                postdata
            })
            })
            .then(res => res.json())
            .then((post)=>{
                getpost(post)
            });
        return redirect("/")

}
export default PostInput
