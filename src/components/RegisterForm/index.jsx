import { useContext, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { MdPersonPin } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import Schema from "./schema";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { TContext } from "../../context/Store";



export default function Register() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
 
  const pathName = "/auth/local/register";
  const [togglePassword, setTogglePassword] = useState(false);

  const {base_url} = useContext(TContext)

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await axios.post(`${base_url}${pathName}`, values);
      toast.success("creating successful");
      setTimeout(() => {
        toast.info("Redirecting to home page...");
        navigate("/");
      }
        , 2000);
    } catch (error) {
      toast.error("Registration failed. Please try again.");
      console.log(error);
    }
    setLoading(false);
  };

  return (
    <Formik
      initialValues={{
        username: "",
        email: "",
        password: "",
      }}
      validationSchema={Schema()}
      onSubmit={handleSubmit}
    >
      <Form className="m-auto form1 flex flex-col p-3 w-fit gap-8 justify-center items-center">
        <div className="m-auto form1 flex flex-col p-3 w-fit gap-8 justify-center items-center">
          <h1 className="text-3xl text-white">Create Account</h1>
          <div className="flex flex-col gap-1 w-full">
            <div className="flex cyber-input  bg-transparent items-center gap-3">
              <Field
                name="username"
                type="text"
                autoComplete="username"
                className=" outline-none border-none bg-transparent  w-full"
                placeholder="Enter your username "
              />
              <MdPersonPin className="text-4xl text-sky-400" />
            </div>

            <ErrorMessage
              name="username"
              component="p"
              className="text-fuchsia-500 text-sm font-bold"
            />
          </div>

           <div className="flex flex-col gap-1 w-full">
            <div className="flex cyber-input  bg-transparent items-center gap-3">
              <Field
                name="email"
                type="email"
                autoComplete="email"
                className=" outline-none border-none bg-transparent  w-full"
                placeholder="Enter your  email"
              />
              <MdOutlineMarkEmailRead className="text-4xl text-sky-400" />
            </div>

            <ErrorMessage
              name="email"
              component="p"
              className="text-fuchsia-500 text-sm font-bold"
            />
          </div>


          <div className="flex flex-col gap-1 w-full">
            <div className="flex cyber-input items-center gap-3">
              <Field
                name="password"
                type={togglePassword ? "text" : "password"}
                className=" outline-none  border-none bg-transparent  w-full"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setTogglePassword(!togglePassword)}
                aria-label="Toggle password visibility"
                className="cursor-pointer
                text-sky-400
                text-xl sm:text-2xl
                shrink-0
                hover:text-sky-500
                transition
              "
              >
                {togglePassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
              </button>
            </div>
            <ErrorMessage
              name={togglePassword ? "text" : "password"}
              className="text-fuchsia-500 font-bold"
              component={"p"}
            />
          </div>

          <div>
            <button
              type="submit"
              className="cyber-button px-10 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-t-transparent border-white animate-spin"></span>
                  Creating...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </div>

          <p className="text-center text-sm sm:text-base text-slate-500">
            Already have an account?
            <Link
              to="/login"
              className="  ml-1 text-sky-400 font-semibold hover:text-sky-500 underline underline-offset-4 transition-colors"
            >
              Log in
            </Link>
          </p>
        </div>
      </Form>
    </Formik>
  );
}
