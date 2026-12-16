import axios from "axios";
import React, { useState } from "react";
import {Button,Input,Card,CardBody} from "reactstrap";
import aiChat from '../Images/aiChat.jpg';
function AIChat() {

    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        {
            sender: "ai",
            text: "Hello! I'm TechConnect AI. How can I help you find teammates?"
        }
    ]);
    const [previousRecommendations, setPreviousRecommendations] = useState("");



const handleSend = async () => {

    if (!message.trim()) {
        return;
    }

    const userMessage = message.trim();

    setMessages(prev => [
        ...prev,
        { sender: "user", text: userMessage }
    ]);

    setMessage("");

    try {

        let questionType;

        const lowerMessage = userMessage.toLowerCase();

        // Check if this is a follow-up question
        if (previousRecommendations) {
            questionType = "followUp";
        }
        else if (lowerMessage.includes("same specialization")) {
            questionType = "sameSpecialization";
        }
        else if (
            lowerMessage.includes("best teammate") ||
            lowerMessage.includes("teammate")
        ) {
            questionType = "bestTeammates";
        }
        else {
            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "Please ask me to find students with the same specialization or recommend the best teammates."
                }
            ]);
            return;
        }

        const userId = localStorage.getItem("userId");

        const response = await axios.post(
            "https://techconnect-fullstack-mini-project.onrender.com/aiChat",
            {
                userId: userId,
                questionType: questionType,
                message: userMessage,
                previousRecommendations: previousRecommendations
            }
        );

        let aiResponse;

        if (questionType === "sameSpecialization") {

            if (response.data.students.length === 0) {
                aiResponse = "No students with the same specialization were found.";
            }
            else {
                aiResponse = "Students with the same specialization:\n\n" +
                    response.data.students
                        .map(student => student.username)
                        .join("\n");
            }

        }
        else {

            aiResponse = response.data.recommendations;

            // Save the recommendations for future questions
            if (questionType === "bestTeammates") {
                setPreviousRecommendations(aiResponse);
            }
        }

        setMessages(prev => [
            ...prev,
            { sender: "ai", text: aiResponse }
        ]);

    }
    catch (error) {

        console.log("AI Chat Error:", error);

        setMessages(prev => [
            ...prev,
            {
                sender: "ai",
                text: "Sorry, something went wrong. Please try again."
            }
        ]);
    }
};



    return (
        <div>
            {/* Floating AI Button */}
            <Button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: "fixed",
                    bottom: "25px",
                    right: "25px",
                    width: "110px",
                    height: "110px",
                    padding: "0",
                    border: "none",
                    background: "transparent",
                    zIndex: 1000
                }}
            >
                <img
                    src={aiChat}
                    alt="TechConnect AI"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain"
                    }}
                />
            </Button>

            {/* Chat Window */}
            {isOpen && (
                <Card
                    style={{
                        position: "fixed",
                        bottom: "100px",
                        right: "25px",
                        width: "350px",
                        height: "450px",
                        zIndex: 1000,
                        boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                    }}
                >
                    <CardBody className="d-flex flex-column"
                    style={{ height: "100%", minHeight: 0 }}>

                        <h5>TechConnect AI</h5>

                        {/* Messages */}
                        <div className="aichat-content"
                            style={{
                                flex: 1,
                                minHeight: 0,
                                overflowY: "auto",
                                overflowX: "hidden"
                            }}>
                            {messages.map((msg, index) => (
                                <div
                                    key={index}>
                                        <div  
                                        className={`message ${msg.sender === "user" ? "my-message" : ""}`}>
                                     {msg.text}
                                        </div>
                                </div>
                            ))}
                        </div>

                        {/* Message Input */}
                        <div className="d-flex">
                            <Input
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type your message..."
                            />

                            <Button color="primary" className="ms-2" onClick={handleSend}>
                                Send
                            </Button>
                        </div>

                    </CardBody>
                </Card>
            )}
        </div>
    );
}

export default AIChat;
