import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import bcrypt from "bcrypt";
import UserModel from "./Models/UserModel.js";
import AdminModel from "./Models/AdminModel.js";
import TeamModels from "./Models/TeamModels.js";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import ChatModel from "./Models/ChatModel.js";
import PrivateMessageModel from "./Models/PrivateChatModel.js";
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

//create an instance of express (named app).
const app = express();
app.use(express.json());
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(__dirname + "/uploads"));

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage: storage });

const connectionString = `mongodb+srv://alzahraajuma527_db_user:admin@techconnect.hdxyfmb.mongodb.net/`;
mongoose.connect(connectionString);


//send data to MongoDB(Database).
app.post("/registerUser", async(req,res)=>
{
    try
    {
        const username = req.body.username;
        const email = req.body.email.toLowerCase().trim();
        const password = req.body.password;
        const hashedpassword = await bcrypt.hash(password,10);
        const specialization = req.body.specialization;
        const certificate = req.body.certificate;
        const user = new UserModel({
            username:username,
            email:email,
            password:hashedpassword,
            specialization:specialization,
            certificate:certificate,
        });
        //save data
        await user.save();
        res.send({user:user,msg:"Record Successfully Inserted!"});
    }
    catch(error)
    {
        res.status(500).json({error:"An Error Occured!"});
    }
}
)

//send data of admin in MongoDB(Database)
app.post("/adminLogin", async (req,res) => {
    try {
         const email = req.body.email.toLowerCase().trim();
         const password = req.body.password;

        //look inside the Admin table
        const admin = await AdminModel.findOne({ email: email });

        if (!admin) {
            return res.status(404).json({ message: "Admin not found!"});
        }
        if (admin.password !== password) {
            return res.status(401).json({ message: "Invalid password"});
        }

        res.status(200).json({ user: admin, message: "Admin login Successful!"});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


//send data of login in MonogDB(Database)
app.post("/login", async (req,res) => {
    try{
        const email = req.body.email.toLowerCase().trim();
        const password = req.body.password;
        const user = await UserModel.findOne({ email : email });
        if (!user) {
             return res.status(500).json({error:"User not found."});
        }
        console.log(user);
        const passwordMatch = await bcrypt.compare(password, user.password);

         if (!passwordMatch) {
             return res.status(500).json({error:"Authenticationn Failed"});
        }
        res.status(200).json({user, message:"Success."});
        
    }
    catch(err)
    {
        res.status(500).json({error: err.message});

    }
});


//logout for user (student)
app.post("/logout", async (req,res) => {
    res.status(200).json({message: "Logged out successfully"});

});

//logout admin
app.post("/adminLogout", async (req,res) => {
    res.status(200).json({ message: "Logged out successfully" });
});

//------------------------team------------
app.post("/registerTeam", upload.single("teampic"), async(req,res)=>{
    try{
        const teampic = req.file ? req.file.filename : "";
        const teamname = req.body.teamname;
        const specialization = req.body.specialization;
        const projectname = req.body.projectname;
        const leader = req.body.leader;

        if (!leader) {
            return res.status(400).json({message:"Team leader is required"});
        }

        const team = new TeamModels({
            teampic:teampic,
            teamname:teamname,
            specialization:specialization,
            projectname:projectname,
            leader:leader
        });

        await team.save();
        res.send({team:team,msg:"Created!"});

    }catch(error){
        res.status(500).json({error:error.message});
    }
});

//-------------update team submission------
app.put(
    "/updateTeamSubmission/:id",
    upload.array("projectFiles"),
    async (req, res) => {
        try {
            const team = await TeamModels.findById(req.params.id);

            if (!team) {
                return res.status(404).json({
                    message: "Team not found"
                });
            }
             if (!team.leader || team.leader.toString() !== req.body.userId) {
                return res.status(403).json({
                    message: "Only the team leader can manage the project submission"
                });
            }

            // Update the abstract
            team.abstract = req.body.abstract;

            // Check if new project files were uploaded
            if (req.files && req.files.length > 0) {

                // Keep the old file names temporarily
                const oldFiles = team.projectFiles || [];

                // Save the new file names
                team.projectFiles = req.files.map(file => file.filename);

                await team.save();

                // Delete the old files after successful update
                oldFiles.forEach(file => {
                    const oldFilePath = path.join(
                        __dirname,"uploads",file );

                    fs.unlink(oldFilePath, (err) => {
                        if (err) {
                            console.log("Error deleting old file:", err);
                        }
                    });
                });

            } else {
                // If no new files were uploaded, keep the existing files
                await team.save();
            }
            await team.populate("members", "username specialization");
            res.status(200).json({
                team: team,
                message: "Project submission updated successfully!"
            });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }
);
//------------------------------------------------
app.get("/getTeams", async (req, res) => {
    try {
        const teams = await TeamModels.find();
        res.json({ teams: teams });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//-------------------------team-------------------------
//-----------------get team details by id---------------
app.get("/getTeam/:id", async (req, res) => {
    try {
        const team = await TeamModels.findById(req.params.id)
            .populate("members", "username specialization");

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        res.json({ team });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
//-----------------get team details by id---------------
//------------------adding members to a team--------
// Join a team
app.put("/joinTeam/:teamId", async (req, res) => {
    try {
        const teamId = req.params.teamId;
        const userId = req.body.userId;

        const team = await TeamModels.findById(teamId);

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        // Check if the student already joined
        if (team.members.includes(userId)) {
            return res.status(400).json({
                message: "You have already joined this team"
            });
        }

        // Add student ID to the team
        team.members.push(userId);
        await team.save();

        // Get the updated team with member details
        const updatedTeam = await TeamModels.findById(teamId)
            .populate("members", "username specialization");

        res.status(200).json({
            message: "You joined the team successfully!",
            team: updatedTeam
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
//-------------delete project file-------------
//-------------delete project file---------------
app.put("/deleteProjectFile/:id", async (req, res) => {
    try {
        const team = await TeamModels.findById(req.params.id);

        if (!team) {
            return res.status(404).json({ message: "Team not found" });
        }

        if (!team.leader || team.leader.toString() !== req.body.userId) {
            return res.status(403).json({
                message: "Only the team leader can manage the project submission"
            });
        }

        const filename = req.body.filename;

        if (!team.projectFiles.includes(filename)) {
            return res.status(404).json({ message: "File not found" });
        }

        // Remove filename from MongoDB
        team.projectFiles = team.projectFiles.filter(
            (file) => file !== filename
        );

        await team.save();

        // Delete physical file from uploads folder
        const filePath = path.join(__dirname, "uploads", filename);

        fs.unlink(filePath, (err) => {
            if (err) {
                console.log("Error deleting file:", err);
            }
        });

        await team.populate("members", "username specialization");

        res.status(200).json({
            team: team,
            message: "Project file deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//-----------chat positing----------------

app.post("/saveChat", async (req, res) => {
    try {
        const Msg = req.body.Msg;
        const email = req.body.email;
        const teamId = req.body.teamId;

        const post = new ChatModel({
            Msg: Msg,
            email: email,
            teamId: teamId,
        });

        await post.save();

        res.status(200).json({
            post: post,
            msg: "Message added successfully."
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


  
app.get("/getChats/:teamId", async (req, res) => {
    try {
        const teamId = req.params.teamId;

        const posts = await ChatModel.find({
            teamId: teamId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            posts: posts
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


//--------deleting messages--------
app.delete("/deleteMsg/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const deletedMsg = await ChatModel.findByIdAndDelete(id);

    if (!deletedMsg) {
      return res.status(404).json({ msg: "Msg not found." });
    }

    res.send({ post: deletedMsg, msg: "Deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "An error occurred." });
  }
});

//---------------Private Messaging----------------

// Send a private message
app.post("/sendPrivateMessage", async (req, res) => {
    try {
        const { senderId, receiverId, Msg } = req.body;

        if (!senderId || !receiverId || !Msg || !Msg.trim()) {
            return res.status(400).json({
                message: "Sender, receiver and message are required."
            });
        }

        if (
            !mongoose.isValidObjectId(senderId) ||
            !mongoose.isValidObjectId(receiverId)
        ) {
            return res.status(400).json({
                message: "Invalid student ID."
            });
        }

        if (senderId === receiverId) {
            return res.status(400).json({
                message: "You cannot send a message to yourself."
            });
        }

        const sender = await UserModel.findById(senderId);
        const receiver = await UserModel.findById(receiverId);

        if (!sender || !receiver) {
            return res.status(404).json({
                message: "Student not found."
            });
        }

        const newMessage = new PrivateMessageModel({
            participants: [senderId, receiverId],
            senderId: senderId,
            Msg: Msg.trim()
        });

        await newMessage.save();

        res.status(201).json({
            message: "Private message sent successfully.",
            post: newMessage
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// Get private messages between two students
app.get("/getPrivateMessages/:userId/:otherUserId", async (req, res) => {
    try {
        const { userId, otherUserId } = req.params;

        if (
            !mongoose.isValidObjectId(userId) ||
            !mongoose.isValidObjectId(otherUserId)
        ) {
            return res.status(400).json({
                message: "Invalid student ID."
            });
        }

        const messages = await PrivateMessageModel.find({
            participants: {
                $all: [userId, otherUserId]
            },
            $expr: {
                $eq: [{ $size: "$participants" }, 2]
            }
        })
        .sort({ createdAt: 1 });

        res.status(200).json({
            messages: messages
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

//-----------------Delete Teams by Admin-----------------------
app.delete("/deleteTeam/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const deleteTeam = await TeamModels.findByIdAndDelete(id);

        if (!deleteTeam) {
            return res.status(404).json({ msg: "Team not found."});
        }
        res.send({ team: deleteTeam, msg: "Team deleted successfully."});        
    } catch (error) {
        res.status(500).json({ error: "An error occurred."});
    }
});

//-----------------Rate Team by Admin----------------------------
app.put("/rateTeam/:id", async (req, res) => {
    try {
        const { rating } = req.body;
        const team = await TeamModels.findById(req.params.id);

        if (!team) {
            return res.status(404).json({ message: "Team not found" });
        }
        //check of the team has submitted a project first
        const hasSubmission = Boolean(team.abstract) || (team.projectFiles && team.projectFiles.length > 0);

        if (!hasSubmission) {
            return res.status(400).json({ message: "Cannot rate a team before they submit a project."});
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: "Rating must be between 1 and 5."});
        }
        team.rating = rating;
        await team.save();
        await team.populate("members", "username specilization");
        res.status(200).json({ team:team, message: "Team rated successfully!"});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


//--------------ai backend implementation-----------------------
// Calculate student achievement badge
const getStudentBadge = (student, teams) => {

    const userId = student._id.toString();

    let role = "Tech Member";

    switch (student.specialization) {
        case "Software Engineering":
            role = "Software Engineer";
            break;

        case "Cybersecurity":
            role = "Ethical Hacker";
            break;

        case "Artificial Intelligence":
            role = "AI Specialist";
            break;

        case "Networking":
            role = "Network Engineer";
            break;
    }

    // Check if the student joined or leads a team
    const joinOrLeadsTeam = teams.some(
        (team) =>
            team.leader?.toString() === userId ||
            team.members?.some(
                (memberId) => memberId.toString() === userId
            )
    );

    // Check Professional badge conditions
    const isProfessional = teams.some((team) => {

        const isLeader = team.leader?.toString() === userId;

        const hasUploadedProject =
            Boolean(team.abstract?.trim()) ||
            (Array.isArray(team.projectFiles) &&
                team.projectFiles.length > 0);

        const hasHighAdminRating = Number(team.rating) >= 4;

        return isLeader && hasUploadedProject && hasHighAdminRating;
    });

    if (isProfessional) {
        return "Professional " + role;
    }

    if (joinOrLeadsTeam) {
        return "Medium " + role;
    }

    return "Starter " + role;
};

//--------------limiting qestion types, where first QT uses MongoDB , and the second type uses Gemini-----------

app.post("/aiChat", async (req, res) => {
    try {
        const {
            userId,
            questionType,
            message,
            previousRecommendations
        } = req.body;

        if (!userId || !questionType) {
            return res.status(400).json({
                message: "User ID and question type are required."
            });
        }

        // Get the logged-in student
        const currentStudent = await UserModel.findById(userId);

        if (!currentStudent) {
            return res.status(404).json({
                message: "Student not found."
            });
        }

        // Question 1: Find students with the same specialization
        if (questionType === "sameSpecialization") {

            const students = await UserModel.find({
                specialization: currentStudent.specialization,
                _id: { $ne: currentStudent._id }
            }).select("username specialization certificate");

            return res.status(200).json({
                message: "Students with the same specialization.",
                students: students
            });
        }

        // Question 2: Recommend the best teammates
        if (questionType === "bestTeammates") {

            const students = await UserModel.find({
                _id: { $ne: currentStudent._id }
            }).select("username specialization certificate");

            const teams = await TeamModels.find();

            const candidates = students.map(student => ({
                id: student._id.toString(),
                username: student.username,
                specialization: student.specialization,
                certificate: student.certificate,
                badge: getStudentBadge(student, teams)
            }));

            const prompt = `
You are the TechConnect AI assistant.

Recommend the best suitable potential teammates for this student.

Student information:
Username: ${currentStudent.username}
Specialization: ${currentStudent.specialization}
Certificate: ${currentStudent.certificate}

Available students:
${JSON.stringify(candidates)}

Instructions:
1. Consider all available students except the current student.
2. Evaluate students based on their specializations, certificates and achievement badges.
3. Consider complementary technical skills.
4. Rank suitable students from strongest to weakest match.
5. Recommend only students from the provided list.
6. Do not invent student names or information.
7. Return only the recommended students' usernames in a numbered list.
8. Do not include explanations, introductions or additional details.
9. The number of recommendations depends on the available suitable students. Do not force a fixed number.
10. If no suitable students are available, say: "No suitable teammates found."
11. At the end, always ask: "Do you want to know why these students are recommended?"
`;

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt
            });

            return res.status(200).json({
                message: "AI recommendations generated.",
                recommendations: result.text
            });
        }

        // Question 3: Answer follow-up questions
        if (questionType === "followUp") {

            if (!message || !previousRecommendations) {
                return res.status(400).json({
                    message: "Message and previous recommendations are required."
                });
            }

            const students = await UserModel.find({
                _id: { $ne: currentStudent._id }
            }).select("username specialization certificate");

            const teams = await TeamModels.find();

            const candidates = students.map(student => ({
                username: student.username,
                specialization: student.specialization,
                certificate: student.certificate,
                badge: getStudentBadge(student, teams)
            }));

            const prompt = `
You are the TechConnect AI assistant.

Current student:
Username: ${currentStudent.username}
Specialization: ${currentStudent.specialization}

Previous recommendations:
${previousRecommendations}

Available student information:
${JSON.stringify(candidates)}

Student's new message:
${message}

Instructions:
1. Do not greet the student or repeat their name.
2. Do not include an introduction or unnecessary closing questions.
3. If the student says "yes" or asks "tell me more", explain all previously recommended students.
4. If the student mentions a specific recommended student's name, explain only that student.
5. Use this exact format:

Sara: Shares your Software specialization. She has a Professional Tech Member badge and a certificate in Logistic Regression in Machine Learning for Diabetic Disease Prediction.

6. Keep each explanation short and clear.
7. Use only the available student information.
8. Do not invent certificates, badges, or specializations.
9. Do not repeat information unnecessarily.
`;

            const result = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt
            });

            return res.status(200).json({
                message: "Follow-up response generated.",
                recommendations: result.text
            });
        }

        return res.status(400).json({
            message: "Invalid question type."
        });

    } catch (error) {
        console.error("AI Chat Error:", error);

        res.status(500).json({
            message: "An error occurred while processing your question."
        });
    }
});


app.get("/searchStudents", async (req, res) => {
  try {
    const search = req.query.search;
    const userId = req.query.userId;

    if (!search || !userId) {
      return res.status(400).json({
        message: "Search text and user ID are required."
      });
    }

    const students = await UserModel.find({
      username: { $regex: search, $options: "i" },
      _id: { $ne: userId }
    }).select("username specialization certificate");

    res.json(students);

  } catch (error) {
    console.log("Student Search Error:", error);
    res.status(500).json({
      message: "Error searching for students."
    });
  }
});

app.get("/getStudent/:id", async (req, res) => {
  try {
    const student = await UserModel.findById(req.params.id)
      .select("username specialization certificate");

    if (!student) {
      return res.status(404).json({
        message: "Student not found."
      });
    }

    res.status(200).json(student);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


//create fuction listen to listen for client requests.
app.listen(3001,()=>
{
    console.log("You are connected");
})
