import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Body from "./components/Body/Body";
import Login from "./components/Login/Login";
import Signup from "./components/Signup/Signup";
import Courses from "./components/Courses/Courses";

function App() {
  return (
    <div className="main-wrp">
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/courses" element={<Courses />} />
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <div className="main-wrp"> */}
      {/* <Navbar /> */}
        {/* </div> */}
    </div>
  );
}

export default App;
