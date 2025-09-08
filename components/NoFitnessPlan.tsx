import Link from "next/link";

const NoFitnessPlan = () => {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl pointer-events-none"></div>
      <div className="relative backdrop-blur-sm bg-black/40 border border-white/10 rounded-2xl p-20 text-center">
        {/* Removed hover fade overlay for static panel */}
        
        <div className="relative">
          <h2 className="text-4xl font-extralight mb-8 text-white tracking-wider">
            NO FITNESS PLANS YET
          </h2>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto font-light leading-relaxed tracking-wide text-lg">
            Start by creating a personalized fitness plan tailored to your specific goals and needs
          </p>
          
          <Link
            href="/generate-program"
            className="inline-flex items-center px-10 py-5 bg-purple-500/20 backdrop-blur-md text-white font-light rounded-xl border border-purple-300/30 transition-all duration-500 tracking-wider shadow-lg shadow-purple-500/20 animate-pulse"
          >
            {/* Keep subtle layered gradients without hover dependency */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-400/10 to-violet-400/10 opacity-100"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/50 to-violet-500/50 rounded-xl blur-sm opacity-40"></div>
            <span className="relative">CREATE YOUR FIRST PLAN</span>
            <svg 
              className="relative ml-3 w-5 h-5 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NoFitnessPlan;
