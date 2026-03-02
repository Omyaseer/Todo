import { FaFolderPlus } from "react-icons/fa";

export default function NoContent() {
  return (
    <div className="container m-auto flex flex-col items-center justify-center mt-20 gap-6">
      <h1 className="text-3xl text-center text-white ">No Todos Found</h1>

      <FaFolderPlus className="text-8xl  text-center  text-rose-600 m-auto" />

      {/* <!-- From Uiverse.io by abdulGitHb -->  */}

      <button
        class="cursor-pointer inline-flex items-center rounded-full px-9 py-3 text-xl font-mono font-semibold text-rose-600 hover:text-white border-2 border-rose-600
hover:bg-rose-600 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-75 hover:bg-rose-600 duration-300  focus:bg-transparent"
      >
        Add New Task
      </button>
    </div>
  );
}
