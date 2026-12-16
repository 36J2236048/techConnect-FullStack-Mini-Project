import { Container, Card, CardBody, Button, Badge ,Col} from "reactstrap";
import { useParams,useNavigate  } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


const StudentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3001/getStudent/${id}`)
      .then((response) => {
        setStudent(response.data);
      })
      .catch((error) => {
        console.log("Error loading student profile:", error);
      });
  }, [id]);

  if (!student) {
    return <p>Loading student profile...</p>;
  }

  return (
    <Container className="mt-4">
      <Col md="4">
      <Card className="team-card">
        <CardBody>
          <h3>Student Profile</h3>

          <p><b>Name: </b>{student.username}</p>

          <p><b>Specialization: </b>{student.specialization}</p>

          <p><b>Certificates: </b>{student.certificate || "No certificates available"}</p>

          <Button className="view-button" onClick={() => navigate(`/PrivateChat/${id}`)}>
            Message
          </Button>
        </CardBody>
      </Card>
      </Col>
    </Container>
  );
};

export default StudentProfile;
