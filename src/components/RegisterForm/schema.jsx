import * as Yup from "yup";

export default function Schema() {
  return Yup.object({
    username: Yup.string().min(3).required(),
    email: Yup.string().email().required(),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Must be at least 8 characters")
      .matches(/[A-Z]/, "Must contain an uppercase letter")
      .matches(/[a-z]/, "Must contain a lowercase letter")
      .matches(/\d/, "Must contain a number")
      .matches(
        /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
        "Must contain a special character",
      ),
  });
}
