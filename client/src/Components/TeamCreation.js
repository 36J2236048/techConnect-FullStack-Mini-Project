import { Container,Button, FormGroup, Label,Form } from "reactstrap";
import { TeamSchemaValidation } from "../Validations/TeamsValidation";
import {useForm} from "react-hook-form";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerTeam } from "../Features/TeamSlice";
import {yupResolver} from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
const TeamCreation=()=>{
    const navigate=useNavigate();
    const dispatch=useDispatch();


    const [teampic, setteampic]=useState(null);
    const [teamname, setteamname]=useState("");
    const [specialization, setspecialization]=useState("");
    const [projectname, setprojectname]=useState("");

    const{register,
        handleSubmit,
        formState:{errors},
    }=useForm({
        resolver:yupResolver(TeamSchemaValidation),
    });

    const onSubmit = async (data) => {

    if (!teampic) {
        alert("Please upload a team image!");
        return;
    }

    const userId = localStorage.getItem("userId");

    if (!userId) {
        alert("Please login first!");
        return;
    }

    const teamData = new FormData();

    teamData.append("teampic", teampic);
    teamData.append("teamname", data.teamname);
    teamData.append("specialization", data.specialization);
    teamData.append("projectname", data.projectname);
    teamData.append("leader", userId);

    try {
        await dispatch(registerTeam(teamData)).unwrap();

        alert("Team Created Successfully!");
        navigate("/Teams");

    } catch (error) {
        console.log("Error creating team:", error);
        alert("Failed to create team!");
    }
};

    const handleFileChange = (e) => {
    const uploadFile = e.target.files[0];

    if (!uploadFile) {
        alert("No file uploaded");
    } else {
        setteampic(uploadFile);
    }
}; 

    return(
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
            <h1>Create Your Successful Team!</h1>
            <FormGroup>
                <Label>
                    Upload Team Image :
                </Label><br/>
            <input
                type="file"
                name="teampic"
                accept="image/*"
                
                onChange={handleFileChange}
            />
            <p className="error">{errors.teampic?.message}</p>
            </FormGroup>
            <FormGroup>
                <Label>
                   Team Name :
                </Label><br/>
            <input
                id="teamname"
                type="String"
                {...register("teamname",{
                    onChange:(e)=>setteamname(e.target.value),
                })}
             />
             <p className="error">{errors.teamname?.message}</p>
             </FormGroup>
             <FormGroup>
                <Label>
                    Specialization :
                </Label><br/>
              <input
                id="specialization"
                type="String"
                {...register("specialization",{
                    onChange:(e)=>setspecialization(e.target.value),
                })}
               
             />
             <p className="error">{errors.specialization?.message}</p>
             </FormGroup>
             <FormGroup>
                <Label>
                    Project Name :
                </Label><br/>
              <input
                id="projectname"
                type="String"
                {...register("projectname",{
                    onChange:(e)=>setprojectname(e.target.value),
                })}
               
             />
             <p className="error">{errors.projectname?.message}</p>
             </FormGroup>
             <Button type="submit">
                Create
            </Button>
              
        </Form>
        </Container>
    );
}
export default TeamCreation;


