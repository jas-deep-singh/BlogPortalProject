import React from 'react'

function Button({
    children,
    type = 'button',
    bgColor = 'bg-purple-600',
    transition = 'hover:bg-purple-500 transition',
    rounded = 'rounded-lg',
    className = '',
    ...props 
}) {
  return (
      <button type={type} className={`${bgColor} ${transition} ${rounded} ${className}`} {...props}>{children}</button>
  )
}

export default Button;
