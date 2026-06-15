import { useContext, useEffect, useState } from "react"
import Post from "./Post"
import { Postcontext } from "../store/post-list-context"
import { Welcomemsg } from "./welcome"
import { Loadingspinner } from "./Spinner"

const Postlist=()=>{
 const {postlist,fecthing}= useContext(Postcontext)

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
