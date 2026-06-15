import { createContext } from "react";

export const Postcontext = createContext({
  postlist: [],
  getpost: () => {},
  getInitialposts: () => {},
  deletepost: () => {},
});
