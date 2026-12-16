import * as yup from "yup";
export const userSchemaValidation2 = yup.object().shape({
email:yup.string().email("Must be an email")
.required("Email is required"),
password:yup.string().min(4).max(20)
.required("Password is required"),
});