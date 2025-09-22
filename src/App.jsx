import "./App.css";
import Body from "./components/Body/Body";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login/Login";

function App() {
  return (
    <div className="main-wrp">
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<div>Sign up</div>} />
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
