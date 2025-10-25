import React from 'react'
export function Card({ children, className = ''}){
  return <div className={`bg-white rounded-2xl shadow border border-neutral-200 ${className}`}>{children}</div>
}
export function CardHeader({ children, className = ''}){
  return <div className={`p-5 ${className}`}>{children}</div>
}
export function CardTitle({ children, className = ''}){
  return <h3 className={`text-lg font-bold ${className}`}>{children}</h3>
}
export function CardContent({ children, className = ''}){
  return <div className={`p-5 pt-0 text-neutral-700 ${className}`}>{children}</div>
}
