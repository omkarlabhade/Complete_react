
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Postlist from './components/Postlist'
import 'bootstrap/dist/css/bootstrap.css'
import PostInput from './components/PostInput'
import { useState} from 'react'
import { Postcontextprovider } from './store/post-list-store'

function App() {

  const [selectedTab , setselectedTab]= useState("home")

  return (

  <Postcontextprovider>
    <div className='fluid_container'>
      <Sidebar selectedTab={selectedTab} setselectedTab={setselectedTab} ></Sidebar>
      <div className="container">
      <Header></Header>
      {selectedTab === "home"?( <Postlist></Postlist>):(<PostInput></PostInput>)}
      <Footer></Footer>
      </div>
    </div>
  </Postcontextprovider>
  )
}

export default App
