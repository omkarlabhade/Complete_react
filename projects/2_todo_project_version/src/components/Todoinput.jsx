function Todoinput(){
return <div className="container Todo-css">
        <div className="row">
          <div className="col col-6">
            <input type="text" placeholder="Enter Todo Here" ></input>
          </div>
          <div className="col col-4">
          <input type="date" name="date-todo" id="date" />
          </div>
          <div className="col col-2">
          <button type="btn " className="btn btn-success btn-ex">Add</button>
          </div>
        </div>
        </div>
}
export default Todoinput;