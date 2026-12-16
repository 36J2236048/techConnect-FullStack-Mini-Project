import {Container,Navbar,Nav,NavItem,NavLink,Dropdown,DropdownToggle,DropdownMenu,DropdownItem} from "reactstrap";
import { Link,useNavigate } from "react-router-dom";
import techconnect from '../Images/techconnect.png';
import { useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import { logout} from "../Features/UserSlice";
import { adminLogout } from "../Features/AdminSlice";
const HeaderTest = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false); 
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  //read logged-in user directly from redux useSelector
  const studentUser = useSelector((state) => state.users.user);
  const adminUser = useSelector((state) => state.admins.admins);
  const user = studentUser || (adminUser && adminUser._id ? adminUser : null);

  //dropdown 
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

//logout
const handlelogout = async () => {
  if (user?.role === "admin") {
    dispatch(adminLogout());
  } else {
    dispatch(logout());
  }
  localStorage.removeItem("userId");
  await new Promise((resolve) => setTimeout(resolve, 100));
  navigate("/Login");
}
  return (
    <Container>
      <Navbar className="header">
            <Nav className="w-100 align-items-center">
              <NavItem>
                      <img src={techconnect} className="logo"></img>        
              </NavItem>
              
              <NavItem>
                <NavLink className="header-hover">
                  <Link to='/Home' className="header-active">
                  Home
                  </Link>
                </NavLink>
              </NavItem>

            

              <NavItem>
                <NavLink className="header-hover">
                  <Link to='/Teams' className="header-active">
                  Teams
                  </Link>
                </NavLink>
              </NavItem>

              
              {/*check if user exists instead of using localstorage isLogged in to check*/}
                 {user ? (
                  <>
                  <NavItem className="ms-auto">

              <NavLink className="header-hover">
                <Link to="/Students" className="header-active">
                  Find Student
                </Link>
              </NavLink>
            </NavItem>

          <Dropdown  nav isOpen={dropdownOpen} toggle={toggleDropdown} direction="down">

            <DropdownToggle nav caret >
              {user.username || user.email}
            </DropdownToggle>

            <DropdownMenu end> 
              {/*hide profile and MyTeams if user.role is admin and showing the profile and MyTeams if user is student*/}
               {user.role !== "admin" && (
                <>
              <DropdownItem >
                <Link to='/Profile' className="header-active"> 
                  Profile
                  </Link> 
              </DropdownItem>
               
              <DropdownItem >
                <Link to='/MyTeams' className="header-active">
                  My Teams
                  </Link>
              </DropdownItem>
              </>
              )}

              <DropdownItem onClick={handlelogout}
            >
              Logout
            </DropdownItem>
            </DropdownMenu>
          </Dropdown>
              </>
        ) : (
            <>
          <NavItem>
            <NavLink className="header-hover">
              <Link to='/Login' className="header-active">
              Login
              </Link>
            </NavLink>
            </NavItem>




            
            </>

        
            
        
          

          

        )}
        


            </Nav>
          </Navbar>    
    </Container>    
  );
};

export default HeaderTest;