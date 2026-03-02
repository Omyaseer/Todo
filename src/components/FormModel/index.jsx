import { Formik, Form, Field, ErrorMessage } from "formik";
export default function FormModel({ todo, closeForm, status }) {
  return (
    <div className="bg-[#1c1b1b8e] absolute text-white z-10 left-0 top-0 w-full h-full flex justify-center items-center">
      <Formik
        initialValues={{
          cyber: todo ? todo.cyber : "",
        }}
      >
        <Form className="m-auto  form1 flex flex-col  gap-8 justify-center items-center">
          <h1 className="text-2xl font-bold">
            {status === "edit" ? "Edit" : "Add"} Task:
          </h1>
          <Field
            name="cyber"
            className="cyber-input py-2 px-8"
            type="text"
            placeholder="Enter your cyber"
          />

          <ErrorMessage name="cyber" component={"p"} className="text-red-500" />

          <div className="flex gap-5 justify-center items-center">
            {/* <!-- From Uiverse.io by Itskrish01 -->  */}
            <button className="relative flex items-center px-6 py-3 overflow-hidden cursor-pointer font-medium transition-all bg-cyan-500 rounded-md group">
              <span className="absolute top-0 right-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-cyan-700 rounded group-hover:-mr-4 group-hover:-mt-4">
                <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white"></span>
              </span>
              <span className="absolute bottom-0 rotate-180 left-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-cyan-700 rounded group-hover:-ml-4 group-hover:-mb-4">
                <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white"></span>
              </span>
              <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-500 ease-in-out delay-200 -translate-x-full bg-cyan-600 rounded-md group-hover:translate-x-0"></span>
              <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-white">
                Save
              </span>
            </button>

            <button
              onClick={closeForm}
              className="relative flex items-center px-6 py-3 overflow-hidden cursor-pointer font-medium transition-all bg-rose-500 rounded-md group"
            >
              <span className="absolute top-0 right-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-red-700 rounded group-hover:-mr-4 group-hover:-mt-4">
                <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white"></span>
              </span>
              <span className="absolute bottom-0 rotate-180 left-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-red-700 rounded group-hover:-ml-4 group-hover:-mb-4">
                <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white"></span>
              </span>
              <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-500 ease-in-out delay-200 -translate-x-full bg-red-600 rounded-md group-hover:translate-x-0"></span>
              <span className="relative w-full text-left text-white transition-colors duration-200 ease-in-out group-hover:text-white">
                Cancel
              </span>
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  );
}
