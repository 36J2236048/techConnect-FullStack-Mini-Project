import tech3 from '../Images/tech3.jpg';
import User from "./User";
import LoginPost from "./LoginPost";
import { Container, Row, Col } from "reactstrap"; //import the Reactstrap Components

const Login = () => {
  return (
    <>
      <Container>
        <Row>
          <Col md={6}>
          <User/>
          </Col>
          <Col md={6}>
          <LoginPost/>
          </Col>
        </Row>
        
      </Container>

    </>
  );
};

export default Login;