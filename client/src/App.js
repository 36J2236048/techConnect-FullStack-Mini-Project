import "./App.css";
import TeamChat from "./Components/TeamChat";
import TeamDetails from "./Components/TeamDetails";
import MyTeams from "./Components/MyTeams";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import Login from "./Components/Login";
import 'bootstrap/dist/css/bootstrap.min.css';
import Profile from "./Components/Profile";
import Teams from "./Components/Teams";
import StudentSearch from "./Components/StudentSearch";
import StudentProfile from "./Components/StudentProfile";
import AIChat from "./Components/AIChat";
import Registerr from "./Components/Registerr";
import { Container,Row, Col, Form } from "reactstrap";
import{BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import { Navigate } from "react-router-dom";
import TeamCreation from "./Components/TeamCreation";
import PrivateChat from "./Components/PrivateChat";
const App = () => {
  return (
    <>
    <Container>
      <Router>
      <Row>
          <Header/>
      </Row>
      
      <Row className="main">
          <Routes>
            <Route path="/" element={<Navigate to="/Home" />} />
            <Route path='/login' element={<Login/>}></Route>
            <Route path='/Registerr' element={<Registerr/>}></Route>
            <Route path='/Home' element={<Home/>}></Route>
            <Route path='/Profile' element={<Profile/>}></Route>
            <Route path='/Teams' element={<Teams/>}></Route>
            <Route path="/Students" element={<StudentSearch />} />
            <Route path="/Teams" element={<Teams />} />
            <Route path="/TeamDetails/:id" element={<TeamDetails />} />
            <Route path="/TeamChat/:teamId"element={<TeamChat />}/>
            <Route path="/MyTeams"element={<MyTeams />}/>
            <Route path="/TeamCreation"element={<TeamCreation />}/>
            <Route path="/StudentProfile/:id" element={<StudentProfile />}/>
            <Route path="/PrivateChat/:userId" element={<PrivateChat />} />
            
          </Routes>
          <AIChat/>
      </Row>
      
      <Row>
          <Footer/>
      </Row>
      </Router>
    </Container>
      
    </>
  );
};

export default App;