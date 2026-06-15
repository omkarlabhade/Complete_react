import { useContext, useEffect, useState } from "react"
import Post from "./Post"
import { Postcontext } from "../store/post-list-context"
import { Welcomemsg } from "./welcome"
import { Loadingspinner } from "./Spinner"

const Postlist=()=>{
const {postlist,getInitialposts}= useContext(Postcontext)
const [fecthing,setfecthing]=useState(false)
console.log (postlist);
useEffect(()=>{

    const controller = new AbortController();
    const signal = controller.signal ;

setfecthing(true)
fetch('https://dummyjson.com/posts',{signal})
.then(res => res.json())
.then((data)=>{
    const apiPosts = data.posts.map((post)=>({
        ...post,
        userid: post.userId,
        reactions: typeof post.reactions === "object" ? post.reactions.likes : post.reactions,
    }))
    getInitialposts(apiPosts)
    setfecthing(false)
});

return ()=>{
    console.log("abourt the fecthing ")
    controller.abort();
}

},[])

return <>
{fecthing === true && <Loadingspinner/>}
{!fecthing && postlist.length === 0  && <Welcomemsg/>}
<div class="container text-center">
  <div class="row row-cols-4">
    <div class="col">
        {postlist.map((post)=>{
    return <Post key={post.id} post={post}></Post>
    })}
    </div>
  </div>
</div>
</>
}
export default Postlist
