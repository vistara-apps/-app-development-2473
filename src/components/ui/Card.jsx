import React from 'react'

export const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-surface rounded-lg shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}