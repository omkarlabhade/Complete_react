import { useReducer } from "react";
import { Postcontext } from "./post-list-context";

export const Postcontextprovider =({children})=>{
  const currentpostlist=[];
  const postlistreducer=(currentpostlist,action)=>{
      if (action.type === 'DELETE_POST') {
      return currentpostlist.filter(post=>post.id !== action.payload.postid )
      } else if (action.type === 'ADD_POST') {
        return [action.payload,...currentpostlist]
      }else if(action.type === 'ADD_INITIAL_POSTS'){
        return action.payload.posts;
      }
     return currentpostlist;
    }
    
    const [postlist, depatchpostlist]= useReducer(postlistreducer,currentpostlist)
    
    const getpost = (userid,posttitle,postcontent,postag) =>{
     console.log(`${userid},${posttitle},${postcontent},${postag},`)
     depatchpostlist({
      type:'ADD_POST',
      payload:{
        id:Date.now(),
        title:posttitle,
        body:postcontent,
        reactions :'2',
        userid:userid,
        tags:postag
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

    return <Postcontext.Provider value={{postlist,getpost,deletepost,getInitialposts}}>
      {children}
    </Postcontext.Provider>

}
