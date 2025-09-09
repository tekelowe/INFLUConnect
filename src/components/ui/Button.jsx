import React from 'react'

export default function Button({ children, variant = 'default', className = '', ...props }) {
  const classes = [
    'nav-btn',
    variant === 'primary' ? 'nav-btn--primary' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
} 