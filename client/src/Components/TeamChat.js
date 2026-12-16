import moment from "moment";
import { Container, Button, Input, Card, CardBody, Table } from "reactstrap";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { saveChat, getChats, deleteMsg } from "../Features/ChatSlice";

const TeamChat = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Get team ID from the URL
    const { teamId } = useParams();

    // Input message
    const [Msg, setMsg] = useState("");

    // Get current user email (student or admin) so student and admin can both send a messaage in team chat
    const studentEmail = useSelector((state) => state.users.user?.email);
    const adminEmail = useSelector((state) => state.admins.admins?.email);
    const email = studentEmail || adminEmail;

    // Get chat messages from Redux
    const chats = useSelector((state) => state.chats.chats);

    // Fetch messages when the page loads or team changes
    useEffect(() => {
        dispatch(getChats(teamId));
    }, [dispatch, teamId]);

    const handleDeleteMsg = (MsgId) => {
    dispatch(deleteMsg(MsgId));
  };

    // Send message
    const handleMessage = async () => {

        if (!Msg.trim()) {
            alert("Message is required.");
            return;
        }

        const chatData = {
            Msg: Msg,
            email: email,
            teamId: teamId,
        };

        try {
            await dispatch(saveChat(chatData)).unwrap();

            setMsg("");

        } catch (error) {
            alert("Failed to send message: " + error);
        }
    };


    return (
        <div className="chat-page">

            <Container>

                {/* Back */}

                <Button
                    className="back-button"
                    onClick={() => navigate(-1)}
                >
                    ← Back to Team
                </Button>


                {/* Chat Header */}

                <div className="chat-header">

                    <h1>Team Chat</h1>

                    <p>Team members communication</p>

                </div>


                {/* Chat Box */}

                <Card className="chat-box">

                    <div className="chat-content">

                        {chats.map((post) => (

                        <div key={post._id}>

                            <div className={`message ${post.email === email ? "my-message" : ""}`}>

                                <strong>{post.email}</strong>

                                <p>{post.Msg}</p>
                                {email === post.email &&(
                                <Button color="danger"
                                    size="sm"
                                    onClick={() => handleDeleteMsg(post._id)}
                                    >
                                        Delete
                                </Button>)}

                            </div>

                            <div className={`message-time ${post.email === email ? "my-time" : ""}`}>
                                {moment(post.createdAt).fromNow()}
                            </div>

                        </div>

                    ))}


                    </div>

                </Card>


                {/* Message Input */}

                <div className="message-input">

                    <Input
                        type="text"
                        placeholder="Type a message..."
                        value={Msg}
                        onChange={(e) => setMsg(e.target.value)}
                    />

                    <Button
                        className="send-button"
                        onClick={handleMessage}
                    >
                        Send
                    </Button>

                </div>

            </Container>

        </div>
    );
};

export default TeamChat;
