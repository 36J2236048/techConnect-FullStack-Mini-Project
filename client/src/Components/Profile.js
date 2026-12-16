import {Container,Card,CardBody,Button, Row, Col, Badge} from "reactstrap";
import  { useDispatch, useSelector} from "react-redux";
import { useEffect } from "react";
import { getTeams } from "../Features/TeamSlice";
import Location from "./Location"; //import location to appear in the profile of student

const Profile = () => {
  const user = useSelector(
    (state) => state.users.user);
  const teams = useSelector((state) => state.teams.teams);
  const dispatch = useDispatch();

  //Load all teams so we can check the user's real activity
  useEffect(() => {
    dispatch(getTeams());
  }, [dispatch]);

  //get role title based on user's specialization
  const getRoleName = (specialization) => {
    switch (specialization) {
      case "Software Engineering":
        return "Software Engineer";
      case "Cybersecurity":
          return "Ethical Hacker";
      case "Artificial Intelligence":
          return "AI Specialist";
      case "Networking":
          return "Network Engineer";
      default:
          return "Tech Memeber";
    }
  };

  //evaluate the user's activity step-by-step
  const getAchievmentBadge = () => {
    const role = getRoleName(user?.specialization);
    const userId = (user?._id || localStorage.getItem("userId"))?.toString();

    if(!userId || !teams || teams.length === 0) {
      return {
        title: `Starter ${role}`,
        icon: "🌱",
        color: "secondary",
        reason: "First-time member! Join a team to level up.",
      };
    }
    //condition A : Has the user joined a team (or created a team)?
    const joinOrLeadsTeam = teams.some(
      (team) =>
        team.leader?.toString() === userId ||
      team.members?.some((memberId) => memberId.toString() === userId)
    );
    //condition B: Is the user a team leader + uploaded a project + high admin rating (>=4)?
    const isProfessional = teams.some((team) => {
      const isLeader = team.leader?.toString() === userId;
      const hasUploadedProject = Boolean(team.abstract?.trim()) ||
      (Array.isArray(team.projectFiles) &&
       team.projectFiles.length > 0);

       const hasHighAdminRating = Number(team.rating) >= 4;

       return isLeader && hasUploadedProject && hasHighAdminRating;
    });

    //level 3: Professional (Team Leader + Project Uploaded + High Admin Rating)
    if (isProfessional) {
      return {
        title: `Professional ${role}`,
        icon: "🏆",
        color: "success",
        reason: "Team Leader with an uploaded project and a high rating (4+ ★) from the Administrator!",
      };
    }
    //level 2: Medium (Already on the website and joined a team)
    if (joinOrLeadsTeam) {
      return {
        title: `Medium ${role}`,
        icon : "⚡",
        color: "primary",
        reason: "Active team member! Lead a team, upload a project, and earn a high admin rating to become Proffessional.",
      };
    }
    //level 1: Starter (Logged in for the first time and hasn't joined an team yet)
    return {
      title: `Starter ${role}`,
      icon: "🌱",
      color: "secondary",
      reason: "Welcome ! Join a team to unlock your Medium badge.",
    };
  };
const badge = getAchievmentBadge();
    
  return (
    <>
    
    <Container fluid>
      <Row>
     <Col md="6" className="mb-4">

            <Card className="team-card">
              
              <CardBody>

                <h3 className="myprofile">My Profile</h3>

                <p><b>Name : </b>{user?.username}</p>

                <p><b>Email : </b>{user?.email}</p>
                
                <p><b>Specialization : </b>{user?.specialization}</p>

                <p><b>Certificates : </b>{user?.certificate}</p>

                <p><b>Location : </b><Location /></p>            
              </CardBody>
             </Card>
            </Col>

            <Col md="6" className="acheivement mb-4">
            <Card className="team-card text-center">
            <CardBody>      
             <h3>Acheivement Badge</h3>
             {user ? (
              <div className="mt-3">
                <div style={{fontSize: "50px"}}>{badge.icon}</div>
                <h4 className="mt-2">
                  <Badge color={badge.color} pill>
                    {badge.title}
                  </Badge>
                </h4>
                <p className="text-muted mt-2">
                  {badge.reason}
                </p>
              </div>
              ) : (
                <p>Please login to view your achievement badge.</p>)}
                </CardBody>
                </Card>
            </Col>
            
            </Row>
            </Container>
            </>
  );
};

export default Profile;
