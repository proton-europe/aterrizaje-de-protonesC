import React from 'react'
export function Badge({ children, className = ''}){
  return <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full bg-red-700 text-white ${className}`}>{children}</span>
}
