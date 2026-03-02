export default function LoaderPage() {
  return (
   <div className="flex gap-6 items-center justify-center min-h-[70vh] ">
     {/* النص في المنتصف */}
    <h1 className=" text-white text-2xl font-semibold tracking-widest animate-pulse">
      Loading...
    </h1>
  <div className="relative w-20 h-20 flex items-center justify-center">

   

    {/* الحلقة الخارجية */}
    <div
      className="absolute inset-0 rounded-full 
                 border-4 border-transparent
                 border-t-cyan-400
                 border-r-fuchsia-500
                 border-b-blue-500
                 animate-spin
                 shadow-[0_0_40px_rgba(34,211,238,0.9)]"
    ></div>

    {/* التوهج */}
    <div
      className="absolute inset-4 rounded-full 
                 bg-gradient-to-br
                 from-cyan-400 
                 via-blue-600 
                 to-fuchsia-600
                 blur-2xl 
                 opacity-70"
    ></div>

    {/* الدائرة الداخلية */}
    <div
      className="absolute inset-6 rounded-full 
                 bg-gradient-to-br
                 from-cyan-300 
                 via-blue-500 
                 to-purple-600 
                 shadow-inner"
    ></div>

  </div>
</div>
  );
}
