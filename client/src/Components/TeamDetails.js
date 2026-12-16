import { Container, Row,Col,Button,Card,CardBody,Input,FormGroup, Label,Form } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect ,useState} from "react";
import { joinTeam,updateTeamSubmission,getTeamById,deleteProjectFile, rateTeam } from "../Features/TeamSlice";

const TeamDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [abstract, setAbstract] = useState("");
  const [projectFiles, setProjectFiles] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  //rating state & async it with team.rating
  const [rating, setRating] = useState(0);

    const team = useSelector((state) => state.teams.selectedTeam);
  const currentUserId = localStorage.getItem("userId");
  const admin = useSelector((state) => state.admins.admins);
  const student = useSelector((state) => state.users.user);
  const isLoggedIn = Boolean (currentUserId || student?._id || admin?._id);

  const isLeader = team?.leader && team.leader.toString() === currentUserId;
  const navigate = useNavigate();
  console.log("Team ID:", id);
  console.log("Selected Team:", team);

  //useEffect for rating the team by admin
  useEffect(() => {
    if (team) {
      setAbstract(team.abstract || "");
      setRating(team.rating || 0);
    }
  }, [team]);

  //handler to save the admin's rating
  const handleRateTeam = async (selectedRating) => {
    try {
      setRating(selectedRating);
      await dispatch(
        rateTeam({ teamId: id, rating: selectedRating })
      ).unwrap();
      alert(`Team rated ${selectedRating} / 5!`);
    } catch (error) {
      alert(error.message || "Failed to submit rating.");
    }    
  };

//------for retriving teams by id--------
  useEffect(() => {
        dispatch(getTeamById(id));
    }, [dispatch, id]);
//-------to display previously saved details(abstract and project files)
    useEffect(() => {
    if (team) {
        setAbstract(team.abstract || "");
    }
}, [team]);
//-------------------------------------------------------
    if (!team) {
        return <h3>Loading team details...</h3>;
    }

  const handleJoin = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
        alert("Please login first!");
        return;
    }

    try {
        await dispatch(joinTeam({ teamId: id, userId })).unwrap();
        alert("You have joined the team!");
    } catch (error) {
    if (error.message === "You have already joined this team") {
        alert("You are already registered in this team!");
    } else {
        alert("Something went wrong. Please try again.");
    }
}
};

  const openChat = () => {
    const isLoggedIn = currentUserId || student?._id || admin?._id;
    if (!isLoggedIn) {
      alert("You should login first to open the team chat!");
      return;
    }
    navigate(`/TeamChat/${team._id}`);
  };

  const handleUpdate = () => {
    setAbstract(team.abstract || "");
    setProjectFiles([]);
    setIsEditing(true);
};


    const handleSubmission = async (e) => {
    e.preventDefault();
    
    const submissionData = new FormData();

    submissionData.append("abstract", abstract);
    const userId = localStorage.getItem("userId");
    submissionData.append("userId", userId);

    projectFiles.forEach((file) => {
        submissionData.append("projectFiles", file);
    });
    

    try {
          await dispatch(
              updateTeamSubmission({
                  teamId: id,
                  submissionData: submissionData
              })
          ).unwrap();

          alert("Project submission saved successfully!");

          setProjectFiles([]);
          setIsEditing(false);

      } catch (error) {
          console.log("Submission error:", error);
          alert("Failed to save project submission!");
      }
};

const handleDeleteFile = async (filename) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this project file?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        await dispatch(
            deleteProjectFile({
                teamId: id,
                filename: filename
            })
        ).unwrap();

        alert("Project file deleted successfully!");

    } catch (error) {
        alert("Failed to delete project file!");
    }
};

const hasSubmission =Boolean(team.abstract) ||(team.projectFiles && team.projectFiles.length > 0);

  return (
    <div className="team-details-page">

      <Container>

        {/* Back Button */}

        <Button
          className="back-button"
          onClick={() => navigate("/Teams")}
        >
          ← Back to Teams
        </Button>


        {/* Team Header */}

        <div className="team-details-header">

          

           <h1>{team.teamname}</h1>

          <p>{team.specialization} Team</p>

          <p>{team.projectname}</p>

        
          {/*Hide the Join button when the admin logged in*/}
          {admin?.role !== "admin" && (
          <Button
            className="join-button"
            onClick={handleJoin}
          >
            Join Team
          </Button>
          )}
          {/* Project Submission - Hidden from anonymous users*/}
          {isLoggedIn && (
          <Card className="details-card submission-card">

            <CardBody>

              <h2>Project Submission</h2>

              

              <Form onSubmit={handleSubmission}>

                <FormGroup>
                  <Label for="abstract">
                    Project Abstract
                  </Label>

                  <Input
                    type="textarea"
                    id="abstract"
                    placeholder="Describe your project idea, objectives, and expected outcomes..."
                    value={abstract}
                    onChange={(e) => setAbstract(e.target.value)}
                    rows="5"
                    disabled={!isLeader || (hasSubmission && !isEditing)}
                  />
                </FormGroup>

                <FormGroup>
                  <Label for="projectFiles">
                    Project Files :
                  </Label><br/>

                  <input
                    type="file"
                    id="projectFiles"
                    multiple
                    disabled={!isLeader || (hasSubmission && !isEditing)}
                    onChange={(e) => setProjectFiles(Array.from(e.target.files))}
                  /><br/>

                  <small className="file-help">
                    You can upload multiple project files.
                  </small>
                </FormGroup>
                {team.projectFiles && team.projectFiles.length > 0 && (
                <div className="uploaded-files">
                    <h5>Uploaded Project Files:</h5>

                    {team.projectFiles.map((file, index) => (
                        <div key={index}>
                            <a
                                href={"https://techconnect-fullstack-mini-project.onrender.com/uploads/" + file}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {file}
                            </a>
                            {isEditing && isLeader && (
                            <Button
                                type="button"
                                color="danger"
                                size="sm"
                                onClick={() => handleDeleteFile(file)}
                            >
                                Delete
                            </Button>
                        )}
                        </div>
                    ))}
                </div>
            )}
                <FormGroup>
                <Button
                    type="submit"
                    className="chat-button"
                    disabled={hasSubmission && !isEditing}
                >
                    Submit
                </Button>

                {hasSubmission && isLeader && (
                    <Button
                        type="button"
                        className="chat-button"
                        onClick={handleUpdate}
                    >
                        Update
                    </Button>
                )}
            </FormGroup>

              </Form>

            </CardBody>
  
          </Card>
          )}


        </div>


        <Row>

          {/* Team Members */}

          <Col md="6">

            <Card className="details-card">

              <CardBody>

                <h2>Team Members</h2>

                {team.members && team.members.length > 0 ? (
                  team.members.map((member) => (
                      <div className="member" key={member._id}>
                          <span>👤 {member.username} {member._id === team.leader && (
        <span className="leader-label">Team Leader</span>
    )}</span>
                          <small>{member.specialization}</small>
                      </div>
                  ))
              ) : (
                  <p>No members have joined this team yet.</p>
              )}

              </CardBody>

            </Card>

          </Col>


          {/* Team Rating */}

          <Col md="6">

            <Card className="details-card rating-card">

              <CardBody>

                <h2>Administrators Rating</h2>
                 {/*Display saved stars*/}
                <div className="big-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                    key={star}
                    style={{
                      color: star <= (team.rating || 0) ? "#ffc107" : "#ccc",
                      fontSize: "28px",
                      marginRight: "4px",
                    }}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <h3>{team.rating ? `${team.rating} / 5` : "Not Rated Yet"}</h3>

                {/*Interactive rating controls ONLY for logged-in Admin*/}
                {admin?.role === "admin" && (
                  <div className="mt-3">
                    {hasSubmission ? (
                      <>
                      <p className="mb-2"><strong>Rate Project Submission:</strong></p>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Button
                          key={star}
                           size="sm"
                           color={rating === star ? "warning" : "outline-secondary"}
                           className="me-1"
                           onClick={() => handleRateTeam(star)}
                           >
                            {star} ★
                           </Button>
                           ))}
                           </>
                           ) : (
                            <p className="text-muted">
                              Rating will be available once the team submits their project.
                            </p>
                           )}
                  </div>
                )}
                 
                 {admin?.role !== "admin" && (
                <p>
                  Rating generated by the Administrators.
                </p>
                )}
              </CardBody>

            </Card>

          </Col>

        </Row>


        {/* Chat */}

        <Card className="details-card chat-card">

          <CardBody>

            <h2>Team Chat</h2>

            <p>
              Communicate with the members of this team
              and discuss your project.
            </p>

            <Button
              className="chat-button"
              onClick={openChat}
            >
              Open Team Chat
            </Button>

          </CardBody>

        </Card>


        
      </Container>

    </div>
  );
};

export default TeamDetails;
