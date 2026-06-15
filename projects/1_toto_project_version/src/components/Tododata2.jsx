function Tododata2(){
 let TodoName='Go To College';
 let Tododate='4/10/2025';
 
 return <div className="container Todo-css"  >

        <div className="row">
          <div className="col col-6">
          {TodoName}
          </div>
          <div className="col col-4">
          {Tododate}
          </div>
          <div className="col col-2">
          <button type="btn " className="btn btn-dark btn-ex">Delete</button>
          </div>
        </div>
        </div>

}
export default Tododata2;