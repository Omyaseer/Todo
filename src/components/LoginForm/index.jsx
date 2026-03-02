import { Field, ErrorMessage, Formik, Form } from "formik";
import { MdPersonPin } from "react-icons/md";
import Schema from "./schema";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./index.css";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { TContext } from "../../context/Store";

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const pathName = "/auth/local";
  const [togglePassword, setTogglePassword] = useState(false);

  const {base_url , Login} = useContext(TContext);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post(base_url + pathName, values);
     
      Login(res.data);
      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error("Login failed");
      console.log(error);
    }
    setLoading(false);
  };

  return (
    <Formik
      initialValues={{
        identifier: "",
        password: "",
      }}
      validationSchema={Schema()}
      onSubmit={handleSubmit}
    >
      <Form className="m-auto form1 flex flex-col p-3 w-fit gap-8 justify-center items-center">
        <div className="m-auto form1 flex flex-col p-3 w-fit gap-8 justify-center items-center">
          <h1 className="text-3xl text-white">Log in</h1>
          <div className="flex flex-col gap-1 w-full">
            <div className="flex cyber-input  bg-transparent items-center gap-3">
              <Field
                name="identifier"
                type="text"
                className=" outline-none border-none bg-transparent  w-full"
                placeholder="Enter your username or email"
              />
              <MdPersonPin className="text-4xl text-sky-400" />
            </div>

            <ErrorMessage
              name="identifier"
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
              className="cyber-button px-15 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-t-transparent border-white animate-spin"></span>
                  Logging in...
                </span>
              ) : (
                "Log In"
              )}
            </button>
          </div>

          <div className="text-center mt-4 text-sm sm:text-base">
            <span className="text-slate-400">Don't have an account?</span>
            <Link
              to="/register"
              className=" ml-1 text-sky-400  font-semibold hover:text-sky-500 transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </Form>
    </Formik>
  );
}
