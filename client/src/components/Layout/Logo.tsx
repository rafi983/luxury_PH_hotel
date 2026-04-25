const Logo = () => {
  return (
    <div className="flex items-center space-x-3 group">
      {/* Elegant Hotel Icon */}
      <div className="relative">
        <div className="w-11 h-11 border border-white/25 flex items-center justify-center group-hover:border-white/40 transition-all duration-300">
          <svg
            className="w-6 h-6 text-white/90 group-hover:text-white transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h1.5m-1.5 0v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125V21M3.75 10.75h16.5"
            />
          </svg>
        </div>
      </div>

      {/* Logo Text */}
      <div className="flex flex-col">
        <span
          className="text-lg font-serif font-normal text-white tracking-wide leading-tight transition-opacity duration-300 group-hover:opacity-90"
          style={{ letterSpacing: '0.05em', fontWeight: 400 }}
        >
          Luxury PH Hotel
        </span>
        <span
          className="text-[10px] font-sans font-light text-white/50 uppercase tracking-widest leading-tight"
          style={{ letterSpacing: '0.12em', fontWeight: 300 }}
        >
          Manila
        </span>
      </div>
    </div>
  );
};

export default Logo;
