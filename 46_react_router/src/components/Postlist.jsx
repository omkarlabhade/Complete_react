import { useContext, useEffect, useState } from "react"
import Post from "./Post"
import { Postcontext } from "../store/post-list-context"
import { Welcomemsg } from "./welcome"
import { Loadingspinner } from "./Spinner"
import { useLoaderData } from "react-router-dom"

export const Postlist = () => {
  const postlist = useLoaderData();

  return (
    <>
      {postlist.length === 0 && <Welcomemsg />}

      <div className="container text-center">
          {postlist.map((post) => (
            <div className="col" key={post.id}>
              <Post post={post} />
            </div>
          ))}
      </div>
    </>
  );
};

export const postloader = async () => {
  const response = await fetch("https://dummyjson.com/posts");
  const data = await response.json();

  return data.posts;
};
