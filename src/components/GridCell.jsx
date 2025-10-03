import React from 'react'
import './grid-cell.css'

export default function GridCell({filled, onClick, isDisabled, label}) {
  return (
    <button 
        type='button'
        className={filled ? 'grid-cell grid-cell-active' : 'grid-cell'}
        onClick={onClick}
        aria-label={label}
        disabled={isDisabled}
    />
  )
}
