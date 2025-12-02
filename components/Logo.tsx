import React from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", light = false }) => {
  return (
    <div className={`flex items-center gap-3 font-bold text-2xl tracking-tighter ${className} ${light ? 'text-white' : 'text-jo-dark'}`}>
      <img 
        src="./components/jodriver.png" 
        alt="JoDriver Logo" 
        className="w-10 h-10 object-contain transition-all duration-300"
        style={{ filter: light ? 'invert(1) brightness(100)' : 'none' }}
      />
      <span>Jo<span className={light ? 'text-jo-accent' : 'text-jo-primary'}>Driver</span></span>
    </div>
  );
};

export default Logo;