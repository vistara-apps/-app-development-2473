import React from 'react'

export const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary',
    secondary: 'bg-textSecondary text-white hover:bg-textSecondary/90 focus:ring-textSecondary',
    outline: 'border border-border text-textPrimary hover:bg-border focus:ring-primary'
  }

  const disabledClasses = 'opacity-50 cursor-not-allowed'

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${disabled ? disabledClasses : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}