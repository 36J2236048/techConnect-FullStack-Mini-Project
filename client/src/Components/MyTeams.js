
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getTeams } from "../Features/TeamSlice";

const MyTeams = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const teams = useSelector((state) => state.teams.teams);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        dispatch(getTeams());
    }, [dispatch]);

    // Display teams joined or created by the logged-in user
    const myTeams = teams.filter((team) => {

        const isLeader =
            team.leader &&
            (team.leader._id || team.leader).toString() === userId;

        const isMember = team.members && team.members.some((member) => {
            const memberId = (member._id || member).toString();
            return memberId === userId;
        });

        return isLeader || isMember;
    });

    return (
        <div className="my-teams-page">

            <Container>

                <div className="my-teams-header">
                    <h1>My Teams</h1>
                    <p>Teams you have joined or created</p>
                </div>

                <Row>

                    {myTeams.length > 0 ? (

                        myTeams.map((team) => (

                            <Col md="6" className="mb-4" key={team._id}>

                                <Card className="my-team-card">

                                    <CardBody>
                                      {team.leader &&
                                        (team.leader._id || team.leader).toString() === userId && (
                                          <div className="leader-label-container">
                                            <span className="leader-label">
                                                Team Leader
                                            </span>
                                            </div>
                                        )}

                                        <div className="my-team-icon">
                                            💻
                                        </div>

                                        <h2>{team.teamname}</h2>

                                        

                                        <p className="team-type">
                                            {team.specialization}
                                        </p>

                                        <p>{team.projectname}</p>

                                        <Button
                                            className="open-team-button"
                                            onClick={() => navigate(`/TeamDetails/${team._id}`)}
                                        >
                                            Open Team
                                        </Button>

                                    </CardBody>

                                </Card>

                            </Col>

                        ))

                    ) : (
                        <Col>
                            <p>You haven't joined or created any teams yet.</p>
                        </Col>
                    )}

                </Row>

            </Container>

        </div>
    );
};

export default MyTeams;
