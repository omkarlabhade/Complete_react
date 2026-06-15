import { useReducer, useState, useEffect } from "react";
import { Postcontext } from "./post-list-context";

export const Postcontextprovider =({children})=>{
  const currentpostlist=[];
  const postlistreducer=(currentpostlist,action)=>{
      if (action.type === 'DELETE_POST') {
      return currentpostlist.filter(post=>post.id !== action.payload.postid )
      } else if (action.type === 'ADD_POST') {
        console.log("adding the post")
        return [action.payload.post,...currentpostlist]
      }else if(action.type === 'ADD_INITIAL_POSTS'){
        return action.payload.posts;
      }
     return currentpostlist;
    }
    
    const [postlist, depatchpostlist]= useReducer(postlistreducer,currentpostlist)
    
    const getpost = (post) =>{
    console.log(post)
     depatchpostlist({
      type:'ADD_POST',
      payload:{
        post
      }
     })
    }
    const getInitialposts = (posts) =>{
     depatchpostlist({
      type:'ADD_INITIAL_POSTS',
      payload:{
       posts
      }
     })
    }
    const deletepost =(postid)=>{
      depatchpostlist({
        type:'DELETE_POST',
        payload:{
          postid,
        }
      })
      console.log(`you deleted post ${postid}`)
    }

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
    return <Postcontext.Provider value={{postlist,getpost,deletepost,fecthing}}>
      {children}
    </Postcontext.Provider>

}
