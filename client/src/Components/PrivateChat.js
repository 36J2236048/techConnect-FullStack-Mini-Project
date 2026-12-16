
import moment from "moment";
import {
    Container,
    Button,
    Input,
    Card
} from "reactstrap";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";

const PrivateChat = () => {

    const navigate = useNavigate();

    // Get the other student's ID from the URL
    const { userId } = useParams();

    // Get the logged-in student's ID
    const currentUserId = useSelector(
        (state) => state.users.user?._id
    );

    // Store messages and input text
    const [messages, setMessages] = useState([]);
    const [Msg, setMsg] = useState("");

    // Get the other student's name
    const [otherStudent, setOtherStudent] = useState("");

    // Get student information
    useEffect(() => {
        axios.get(`http://localhost:3001/getStudent/${userId}`)
            .then((response) => {
                setOtherStudent(response.data.username);
            })
            .catch((error) => {
                console.log("Error loading student:", error);
            });
    }, [userId]);

    // Get private messages
    useEffect(() => {

        if (!currentUserId || !userId) {
            return;
        }

        axios.get(
            `http://localhost:3001/getPrivateMessages/${currentUserId}/${userId}`
        )
            .then((response) => {
                setMessages(response.data.messages);
            })
            .catch((error) => {
                console.log("Error loading private messages:", error);
            });

    }, [currentUserId, userId]);

    // Send private message
    const handleMessage = async () => {

        if (!Msg.trim()) {
            alert("Message is required.");
            return;
        }

        if (!currentUserId) {
            alert("Please login first.");
            return;
        }

        try {

            const response = await axios.post(
                "http://localhost:3001/sendPrivateMessage",
                {
                    senderId: currentUserId,
                    receiverId: userId,
                    Msg: Msg
                }
            );

            setMessages((previousMessages) => [
                ...previousMessages,
                response.data.post
            ]);

            setMsg("");

        } catch (error) {
            console.log("Error sending private message:", error);
            alert("Failed to send message.");
        }
    };

    return (
        <div className="chat-page">

            <Container>

                <Button
                    className="back-button"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </Button>

                <div className="chat-header">
                    <h1>Private Chat</h1>
                    <p>Conversation with {otherStudent}</p>
                </div>

                <Card className="chat-box">

                    <div className="chat-content">

                        {messages.map((post) => (

                            <div key={post._id}>

                                <div className={`message ${
                                    post.senderId === currentUserId ||
                                    post.senderId?._id === currentUserId
                                        ? "my-message"
                                        : ""
                                }`}>

                                    <strong>
                                        {post.senderId === currentUserId ||
                                        post.senderId?._id === currentUserId
                                            ? "You"
                                            : otherStudent}
                                    </strong>

                                    <p>{post.Msg}</p>

                                </div>

                                <div className="message-time">
                                    {moment(post.createdAt).fromNow()}
                                </div>

                            </div>

                        ))}

                    </div>

                </Card>

                <div className="message-input">

                    <Input
                        type="text"
                        placeholder="Type a private message..."
                        value={Msg}
                        onChange={(e) => setMsg(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleMessage();
                            }
                        }}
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

export default PrivateChat;
