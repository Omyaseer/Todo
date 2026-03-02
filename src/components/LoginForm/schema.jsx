import * as Yup from "yup";

export default function Schema(){
    return Yup.object({
        identifier:Yup.string().required("Username or email is required"),
        password:Yup.string().required("Password is required"),
    });
}