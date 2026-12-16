import {Container, Row, Col, Input, Button, Card, CardBody} from "reactstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const StudentSearch = () => {
  const [searchText, setSearchText] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!searchText.trim()) {
      alert("Please enter a student username.");
      return;
    }

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first to search for students.");
      return;
    }

    try {
      setLoading(true);
      setSearched(false);

      const response = await axios.get(
        "http://localhost:3001/searchStudents",
        {
          params: {
            search: searchText.trim(),
            userId: userId
          }
        }
      );

      setStudents(response.data);
      setSearched(true);

    } catch (error) {
      console.log("Student Search Error:", error);
      alert("Could not search for students. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-4">

      <div className="teams-header">
        <h1>👥 Find Students</h1>
        <p>Search for students and explore their profiles.</p>
      </div>

      <Row className="mb-4">
        <Col md="6">
          <Input
            type="text"
            placeholder="Search by student username..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />
        </Col>

        <Col md="2">
          <Button
            className="view-button"
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </Button>
        </Col>
      </Row>

      <h3 className="available-title">Search Results</h3>

      <Row>
        
        {searched && students.length === 0 && (
          <p>No students found.</p>
        )}

        {students.map((student) => (
          <Col md="4" className="mb-4" key={student._id}>
            <Card className="team-card">
              <CardBody>
                <h4>{student.username}</h4>

                <p>
                  <b>Specialization: </b>{student.specialization}
                </p>

                <p>
                  <b>Certificates: </b>{student.certificate || "No certificates"}
                </p>

                <Button
                  className="view-button"
                  onClick={() =>
                    navigate(`/StudentProfile/${student._id}`)
                  }
                >
                  View Profile
                </Button>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>

    </Container>
  );
};

export default StudentSearch;
