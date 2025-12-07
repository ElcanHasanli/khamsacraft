import React, { useState, useEffect } from 'react'
import snowballImage from '../images/snowball.png'
import styles from '../css/ScrollToTopButton/ScrollToTopButton.module.css'

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  // Scroll pozisiyasını izləmək
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  // Yuxarı scroll etmək
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className={styles.scrollToTop}
          aria-label="Yuxarı qayıt"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.arrowIcon}
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
          <img 
            src={snowballImage} 
            alt="" 
            className={styles.snowballHover}
          />
        </button>
      )}
    </>
  )
}

export default ScrollToTopButton
