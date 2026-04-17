
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom"
import Home from "./Pages/Home";
import Frontend from "./Pages/Frontend";
import Courses from "./Pages/Courses";
import Backend from "./Pages/Backend";
import Navbar from "./Component/Navbar";

import { ThemeProvider } from "./Pages/ThemeContext";


const App = () => {
  return (
    <div>
      <ThemeProvider>
      <Navbar/>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/Frontend"element={<Frontend/>}></Route>
            <Route path="/Courses" element={<Courses/>}></Route>
            <Route path="/Backend" element={<Backend/>}></Route> 
           
          </Routes>
          </ThemeProvider>
      
    </div>
  );
};
export default App;

