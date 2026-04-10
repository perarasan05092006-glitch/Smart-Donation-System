import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";

function App() {
  return (
    <>
      

      <Home/>
      <div className="p-10">
        <Outlet />
      </div>
    </>
  );
}

export default App;