import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import{Postlist ,postloader} from './components/Postlist.jsx'
import PostInput from './components/PostInput.jsx'
import { createpostAction } from './components/PostInput.jsx'



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Postlist  />,
        loader:postloader,
      },
      {
        path: "create-post",
        element: <PostInput />,
        action:createpostAction,
      },
    ],
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
