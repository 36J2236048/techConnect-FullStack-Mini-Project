import * as yup from "yup";
export const TeamSchemaValidation=yup.object().shape({
    teamname:yup.string().required("team name is required!"),
    specialization:yup.string().required("your project specialzation is required!"),
    projectname:yup.string().required("project name is required!"),
});