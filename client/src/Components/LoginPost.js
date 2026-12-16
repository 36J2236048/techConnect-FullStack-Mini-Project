import { Container, FormGroup,Label,Input,Button,Row,Col,Form } from "reactstrap";
import{Link,useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userSchemaValidation2 } from "../Validations/UserValidations2";
import {login} from "../Features/UserSlice";
import { adminLogin, resetState as resetAdminState } from "../Features/AdminSlice";
import { resetState } from "../Features/UserSlice";
import { useState } from "react";
import {useSelector, useDispatch} from "react-redux";
import { useEffect } from "react";
const LoginPost = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email,setemail] = useState("");
  const [password,setpassword] = useState("");

  //student state
  const user = useSelector((state) => state.users.user);
  const isSuccess = useSelector((state) => state.users.isSuccess);
  const isError = useSelector((state) => state.users.isError);
  
  //admin state
  const admin = useSelector((state) => state.admins.admins);
  const isAdminSuccess = useSelector((state) => state.admins.isSuccess);
  const isAdminError = useSelector((state) => state.admins.isError);

  const {register,
         handleSubmit,
      formState :{errors},
    }= useForm({
      resolver:yupResolver(userSchemaValidation2),
    });
{/*----------------------------------------------------------- */}

//handle Admin login
const handleAdminLogin = (data) => {
  const AdminData = {
  email: data.email.toLowerCase().trim(),
  password: data.password,
  };
  dispatch(adminLogin(AdminData));
  };

  //handle login for user (student)
 const handleLogin = (data)=>
    {
        const UserData = {
          email:data.email.toLowerCase().trim(),
          password:data.password,
        };
        dispatch(login(UserData));
    };

 //Only save localstorage and navigate after server confirmations (Redirect after student Login)
   useEffect(()=> {
        if (isSuccess && user) {
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("username", user.username || user.email.split ("@")[0]);
          localStorage.setItem("role", user.role || "user"); 
          localStorage.setItem("userId", user._id);
          localStorage.setItem("specialization", user.specialization);

          window.dispatchEvent(new Event("loginStatusChanged"));
            alert("You Logged in Successfully!");
          dispatch(resetState());
           navigate("/Home");
        }
        if (isError) {
          dispatch(resetState());
        }
      }, [user, isError, isSuccess, navigate, dispatch]); 
 
      //redirect after admin Login
         useEffect(()=> {
        if (isAdminSuccess && admin) {
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("username", admin.username || admin.email.split ("@")[0]);
          localStorage.setItem("role", "admin"); 
          localStorage.setItem("userId", admin._id);
          
          window.dispatchEvent(new Event("loginStatusChanged"));
            alert("Administrator Login Successful!");
          dispatch(resetState());
           navigate("/Home");
        }
        if (isAdminError) {
          dispatch(resetAdminState());
        }
      }, [admin, isAdminError, isAdminSuccess, navigate, dispatch]); 
  return (
    <Container >
      <Row >
        <Col className="columndiv1">
        <Form>  
      <FormGroup >
    <Label>
      Email
    </Label>
    <input
      id="email"
      name="email"
      type="email"
      onChange={((e)=>setemail(e.target.value))}
      {...register("email")}
      
    />
    <p className="error">{errors.email?.message}</p>
  </FormGroup>
  <FormGroup>
    <Label>
      Password
    </Label>
    <input
      id="password"
      name="password"
      type="password"
      onChange={((e)=>setpassword(e.target.value))}
      {...register("password")}
    />
    <p className="error">{errors.password?.message}</p>
    </FormGroup>

    

  {/*Regular user (student) login Button*/}
  <Button type="button" onClick={handleSubmit(handleLogin)}>
    Login
  </Button><br></br>
 
 {/*Admin login Button*/}
  <Button
  type="button"
  className="admin-button"
  onClick={handleSubmit(handleAdminLogin)}>
  Login as Admin
</Button>


  <p className="smalltext" onClick={() => navigate("/Registerr")}>No account?<Link to='/Registerr'>
  Sign up here
  </Link></p>

  
  </Form>
  </Col>
  </Row>
    </Container>

  );
};

export default LoginPost;