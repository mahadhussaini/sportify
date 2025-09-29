import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  onClick, 
  hover = true,
  padding = true 
}) => {
  const baseClasses = `
    bg-white dark:bg-gray-800 
    rounded-xl 
    shadow-sm 
    border border-gray-200 dark:border-gray-700 
    transition-all duration-200
    ${hover ? 'hover:shadow-md hover:scale-[1.02]' : ''}
    ${onClick ? 'cursor-pointer' : ''}
    ${padding ? 'p-6' : ''}
  `;

  return (
    <div 
      className={`${baseClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
