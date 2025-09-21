import React from 'react'

function InfoFields({
    children,
    bgColor = 'bg-[#1e293b]',
    rounded = 'rounded-xl',
    border = 'border border-purple-500',
    shadow = 'shadow-md',
    className = '',
    ...props
}) {
  return (
    <div>
      <div className={`${bgColor} ${rounded} ${border} ${shadow} ${className}`} {...props}>
        {children}
      </div>
    </div>
  )
}

export default InfoFields
