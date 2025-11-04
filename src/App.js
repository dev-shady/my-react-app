import About from "./About";
import "./App.css";
import Login from "./Login";
import MemeComponent from "./Memes/MemeComponent";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import AccordionComponent from "./Accordion/AccordionComponent";

function App() {
  return (
    <div>
      <header className="font-2xl font-bold p-5 border border-black bg-black text-white">
        <div className="text-center">My React App</div>
        <nav className="">
          <a className="p-4" href="/">
            Home
          </a>
          <a className="p-4" href="/About">
            About
          </a>
          <a className="p-4" href="/Paginated">
            Paginated
          </a>
          <a className="p-4" href="/Accordion">
            Accordion
          </a>
          <a className="p-4" href="/Login">
            Login
          </a>
        </nav>
      </header>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MemeComponent />}></Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/About" element={<About />}></Route>
          </Route>
          <Route path="/Login" element={<Login />}></Route>
          <Route path="/Accordion" element={<AccordionComponent />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
