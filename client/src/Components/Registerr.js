import { Container, FormGroup,Label,Input,Button,Row,Col,Form} from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import {useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userSchemaValidation } from "../Validations/UserValidations";
import {registerUser} from "../Features/UserSlice";
import { useSelector, useDispatch} from "react-redux";
import { useState } from "react";
const Registerr = () => {
   const navigate = useNavigate();
   const dispatch = useDispatch();
   const [username,setusername] = useState("");
   const [email,setemail] = useState("");
   const [password,setpassword] = useState("");
   const [confirmPassword,setconfirmPassword] = useState("");
   const [specialization,setspecialization] = useState("");
   const [certificate,setcertificate] = useState("");
  const {register,
    handleSubmit,
    formState :{errors},
  }= useForm({
    resolver:yupResolver(userSchemaValidation),
  });
  const onSubmit = (data)=>
  {
    try{

      const UserData = {
        username:data.username,
        email:data.email,
        password:data.password,
        specialization:data.specialization,
        certificate:data.certificate,
      }
      dispatch(registerUser(UserData))
      console.log("Form Data", data); 
      localStorage.setItem("username", data.username);
      alert("You Registered Sucessfully !");
      navigate("/login");
    }

    catch(error)
    {
      console.log(error);
    }
   
  }
  return (
    <Container fluid>
          <Row>
            <Col className="columndiv1">
            <Form className="div-form" onSubmit={handleSubmit(onSubmit)}>
              <section className="form">

                <FormGroup className="form-group">
                  <Label>
                  Name
                </Label>
                <input
                id="UserName"
                  placeholder="Enter your Name..."
                name="UserName"
                type="String"
              {...register("username",
                {onChange:(e)=>setusername(e.target.value)}
              )}
              />
            <p className="error">{errors.username?.message}</p>    
              </FormGroup><br></br>



          <FormGroup className="form-group">
          <Label>
           Email
         </Label>
        <input
        id=""
          placeholder="Enter your email..."
        name="email"
        type="email"
       {...register("email",
        {onChange:(e)=>setemail(e.target.value)}
       )}
       />
     <p className="error">{errors.email?.message}</p>    
      </FormGroup><br></br>

      <FormGroup>
        <Label>
              Password
            </Label>
        <input
          id="password"
          placeholder="Enter your password..."
          {...register("password",
            {onChange:(e)=>setpassword(e.target.value)}
          )}
          type="password"
        />
       <p className="error">{errors.password?.message}</p>    
       </FormGroup><br></br>

      <FormGroup>
        <Label>
              Confirm Password
            </Label>
        <input
          id="password"
          placeholder="Confirm your password..."
          {...register("confirmPassword",
            {onChange:(e)=>setconfirmPassword(e.target.value)}
          )}
          type="password"
        />
      <p className="error">{errors.confirmPassword?.message}</p>   
      </FormGroup>

      <FormGroup>
    <Label>
      Specialization
    </Label>
    <input
      id="specialization"
      name="specialization"
      type="string"
      {...register("specialization",
        {onChange:(e)=>setspecialization(e.target.value)}
      )}
    />
    <p className="error">{errors.specialization?.message}</p>
    </FormGroup>     

    <FormGroup>
      <Label>Certificates</Label>
      <input
        type="string"
        name="certificate"
        {...register("certificate",
          {onChange:(e)=>setcertificate(e.target.value)}
        )}
      />
      <p className="error">{errors.certificate?.message}</p>
    </FormGroup> <br></br>
      
      
      <Button className="button" color='primary' type="submit">
       Register
      </Button><br></br>
      
        </section>
        </Form>
        </Col>
        </Row>
        </Container>
  );
};

export default Registerr;