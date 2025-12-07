import React, { useState } from 'react'
import { useRipple } from '../hooks/useRipple'
import snowballImage from '../images/snowball.png'
import styles from '../css/RippleButton/RippleButton.module.css'

function RippleButton({ children, onClick, className, ...props }) {
  const { ripples, addRipple } = useRipple()
  const [snowballs, setSnowballs] = useState([])

  const handleClick = (e) => {
    addRipple(e)
    
    // Snowball effekti əlavə et
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const newSnowball = {
      id: Date.now() + Math.random(),
      x,
      y,
    }
    
    setSnowballs(prev => [...prev, newSnowball])
    
    // Snowball-u sil
    setTimeout(() => {
      setSnowballs(prev => prev.filter(sb => sb.id !== newSnowball.id))
    }, 800)
    
    if (onClick) onClick(e)
  }

  return (
    <button
      className={`${styles.rippleButton} ${className || ''}`}
      onClick={handleClick}
      {...props}
    >
      {children}
      <div className={styles.rippleContainer}>
        {ripples.map(ripple => (
          <span
            key={ripple.id}
            className={styles.ripple}
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
          />
        ))}
      </div>
      <div className={styles.snowballContainer}>
        {snowballs.map(snowball => (
          <img
            key={snowball.id}
            src={snowballImage}
            alt=""
            className={styles.snowball}
            style={{
              left: `${snowball.x}px`,
              top: `${snowball.y}px`,
            }}
          />
        ))}
      </div>
    </button>
  )
}

export default RippleButton

