const Sidebar=({selectedTab ,setselectedTab})=>{
    return <>
<div className="d-flex flex-column flex-shrink-0 bg-dark " style={{width: '280px', height:'800px'}} >

    <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none">

      <svg className="bi pe-none me-2" width="40" height="32" aria-hidden="true">
         <use xlinkHREF="#bootstrap"></use>
      </svg>
      <span className="fs-setselectedTab4 text-white">
      Sidebar
      </span>

     </a>

  <hr/>

  
  <ul className="nav nav-pills flex-column mb-auto">

    <li className="nav-item" onClick={()=>{setselectedTab('home')}}>

      <a href="#" className={`nav-link text-white ${selectedTab === 'home' && 'active'}`} aria-current="page">

        <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
          <use xlinkHREF="#home"></use>
        </svg>

        Home

      </a>
    </li>

    
    <li onClick={()=>{setselectedTab('New post')}}>

      <a href="#"  className={`nav-link text-white ${selectedTab === 'New post'&& 'active'}`}>

        <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
          <use xlinkHREF="#speedometer2"></use>
        </svg>
        New Post 
      </a>

    </li>

   
    <li>

      <a href="#" className="nav-link text-white link-body-emphasis">

        <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
          <use xlinkHREF="#table"></use>
        </svg>

        Orders

      </a>

    </li>

    
    <li>

      <a href="#" className="nav-link text-white  link-body-emphasis">

        <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
          <use xlinkHREF="#grid"></use>
        </svg>

        Products

      </a>

    </li>

    
    <li>

      <a href="#" className="nav-link text-white link-body-emphasis">

        <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
          <use xlinkHREF="#people-circle"></use>
        </svg>

        Customers

      </a>

    </li>

  </ul>

  <hr/>

</div>
</>
}
export default Sidebar