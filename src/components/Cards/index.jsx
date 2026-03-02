import "./index.css";

export default function Cards({ todo , openForm  }) {
  
  return (
    <div
      className="max-w-xl relative mx-auto mt-10 px-9 py-4 flex items-center justify-between rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)] text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(56,189,248,0.5)]"
    >
          <span
    className="
      absolute left-0 top-0 h-full w-0
      bg-linear-to-r from-cyan-500 to-blue-500
      transition-all duration-500 ease-out
      group-hover:w-1/2
    "
  ></span>
       
      <p className="text-lg font-medium transition-colors">{todo.cyber}</p>

      <div className="flex gap-4">
        <button
         onClick={(status = "edit") =>{openForm(todo , status)}}
          className="bg-linear-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.8)] active:scale-95 cursor-pointer"
        >
          Edit
        </button>

        <button
          className="bg-linear-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(244,63,94,0.8)] active:scale-95 cursor-pointer"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
