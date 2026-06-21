import "./App.css";
import Heading from "./components/Header";
import Content from "./components/content";
import "bootstrap/dist/css/bootstrap.min.css";
import { Custombtn } from "./components/button";
import { Privacy_Message } from "./components/privacymes";
import { useSelector } from "react-redux";

function App() {

    const privacy =useSelector(store=>store.privacy)

  return (
    <>
      <div class="bg-dark text-secondary px-4 py-5 text-center">
        <div class="py-5">
         <Heading></Heading>
          <div class="col-lg-6 mx-auto">
            { privacy ? <Privacy_Message/> :<Content/>}
            <Custombtn></Custombtn>
          </div>
        </div>
      </div>
    </>
  );
}
export default App;
