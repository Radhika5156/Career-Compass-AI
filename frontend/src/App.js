import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppNavbar from "./component/Navbar";
import Footer from "./component/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CareerTest from "./pages/CareerTest";
import CareerDetail from "./pages/CareerDetail";
import PProfile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import CareerChat from "./pages/CareerChat";
import Resources from "./pages/Resources";

function App() {
  return (
    <BrowserRouter>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/career-test" element={<CareerTest />} />
        <Route path="/career-detail" element={<CareerDetail />} />
        <Route path="/career-chat" element={<CareerChat />} />
        <Route path="/profile" element={<PProfile />} />
        <Route path="/Dashboard" element={<Dashboard/>}/>
        <Route path="/Roadmap" element={<Roadmap/>}/>
        <Route path="/resources" element={<Resources />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
