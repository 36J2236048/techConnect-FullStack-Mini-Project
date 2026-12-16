import {Container, Row, Col,Input,Button,Card,CardBody} from "reactstrap";
import { useNavigate } from "react-router-dom";
import img1 from "../Images/img1.jpg";
import img2 from "../Images/img2.jpg";
import {useSelector,useDispatch} from "react-redux";
import { useEffect,useState } from "react";
import { getTeams, deleteTeam } from "../Features/TeamSlice";
import TeamCreation from "./TeamCreation";
const Teams = () => {
  const [searchType, setSearchType] = useState("specialization");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All Specializations");
  const [teamNameSearch, setTeamNameSearch] = useState("");
  const TeamsData = useSelector((state) => state.teams.teams);
  const navigate = useNavigate();
  const dispatch=useDispatch();

  //get the logged-in admin from redux
  const admin = useSelector((state) => state.admins.admins);
  //create the delete handler to delete team by admin
  const handleDeleteTeam = (teamId) => {
    dispatch(deleteTeam(teamId));
  };

useEffect(() => {
    dispatch(getTeams());
}, [dispatch]);

//block the user which is not yet logged in to the website from creating a team
const handleCreationTeam = () => {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    alert("You should login first to create a team!");
    return;
  }
  navigate("/TeamCreation");
};

const filteredTeams = TeamsData.filter((team) => {
  if (searchType === "specialization") {
    return selectedSpecialization === "All Specializations" ||
      team.specialization === selectedSpecialization;
  }

  return team.teamname
    ?.toLowerCase()
    .includes(teamNameSearch.trim().toLowerCase());
});

  return (
    <div className="teams-page">

      {/* Header */}
      <div className="teams-header">
        <h1>👥 Teams</h1>
        <p>Find teams that match your specialization</p>
      </div>

      <Container>

        
        
    <Row className="search-section">

      {/* Search type choices */}
      <Col md="12" className="mb-2">
        <Button
          style={{
          backgroundColor: searchType === "specialization" ? "#86c2fb" : "#70b3f5",
          borderColor: searchType === "specialization" ? "#86c2fb" : "#70b3f5",
          color: "black"
        }}
          onClick={() => setSearchType("specialization")}
          className="me-2"
        >
          By Specialization
        </Button>

        <Button
          style={{
          backgroundColor: searchType === "name" ? "#86c2fb" : "#70b3f5",
          borderColor: searchType === "name" ? "#86c2fb" : "#70b3f5",
          color: "black"
        }}
          color={searchType === "name" ? "primary" : "secondary"}
          onClick={() => setSearchType("name")}
        >
          By Team Name
        </Button>
      </Col>
      

      {/* Show specialization dropdown or team name input */}
      <Col md="4" className="mb-2">

        {searchType === "specialization" ? (
          <Input
            type="select"
            className="specialization-select"
            value={selectedSpecialization}
            onChange={(e) => setSelectedSpecialization(e.target.value)}
          >
            <option value="All Specializations">All Specializations</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Networking">Networking</option>
          </Input>
        ) : (
          <Input
            type="text"
            placeholder="Search by team name..."
            value={teamNameSearch}
            onChange={(e) => setTeamNameSearch(e.target.value)}
          />
        )}

      </Col>

      {/* Create Team button */}
      {admin?.role !== "admin" && (
        <Col md="2" className="ms-auto text-end">
          <Button className="view-button" onClick={handleCreationTeam}>
            <span style={{ fontSize: "20px", marginRight: "8px" }}>+</span>
            Create Team
          </Button>
        </Col>
      )}

    </Row>



        {/* Available Teams */}
        <h2 className="available-title">
          Available Teams
        </h2>


        <Row>
          {filteredTeams.length === 0 ? (
  <p>{searchType === "specialization"
    ? "No teams found for this specialization."
    : "No teams found with this name."}</p>
) :(
          filteredTeams.map((team) => (
    <Col md="4" className="mb-4" key={team._id}>

        <Card className="team-card">

            <img
                src={"https://techconnect-fullstack-mini-project.onrender.com/uploads/" + team.teampic}
                alt={team.teamname}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />

            <CardBody>

                <h3>{team.teamname}</h3>

                <p className="specialization">
                    {team.specialization}
                </p>

                <p>{team.projectname}</p>
                <div className="team-rating">
                  ⭐ Administrators Rating: {team.rating? `${team.rating} /5` : "Not Rated Yet"}
                </div><br/><br/><br/>

                <Button
                    className="view-button"
                    onClick={() => navigate(`/TeamDetails/${team._id}`)}
                >
                    View Team
                </Button>
                {/*Show Delete button ONLY when an admin is logged in*/}
                {admin?.role === "admin" && (
                  <Button
                  color="danger"
                  className="ms-2"
                  onClick={() => handleDeleteTeam(team._id)}
                  >
                    Delete Team
                  </Button>
                )}

            </CardBody>

        </Card>

    </Col>
)))}

         


        </Row>

      </Container>

    </div>
  );
};

export default Teams;
