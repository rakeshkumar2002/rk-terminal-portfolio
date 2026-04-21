import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Terminal } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-20" />
      
      <div className="text-center space-y-6 relative z-10">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-red-500/20 border border-red-500/50 rounded-full flex items-center justify-center">
            <Terminal className="w-8 h-8 text-red-400" />
          </div>
        </div>

        <div className="font-mono space-y-2">
          <div className="text-green-400 text-sm">
            <span className="text-gray-400">rakesh@portfolio:~$</span> cd {location.pathname}
          </div>
          <div className="text-red-400 text-lg font-bold">
            bash: cd: {location.pathname}: No such file or directory
          </div>
        </div>

        <h1 className="text-8xl font-bold text-gray-700 font-mono">404</h1>
        
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          The page you're looking for doesn't exist in this portfolio.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
          <Link
            to="/"
            className="flex items-center space-x-2 bg-green-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-300 transition-colors"
          >
            <span>← Return Home</span>
          </Link>
        </div>

        <div className="bg-gray-800/60 border border-green-400/20 rounded-lg p-4 max-w-sm mx-auto font-mono text-left text-sm">
          <div className="text-green-400">
            <span className="text-gray-400">rakesh@portfolio:~$</span> <span className="animate-pulse">|</span>
          </div>
          <div className="text-gray-500 text-xs mt-1">
            // Try navigating to the home page
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
