import React, { useEffect, useRef, useState } from 'react'
import styles from '../css/Snow/Snow.module.css'
import snowfallImage from '../images/snow.png'

function Snow() {
  const canvasRef = useRef(null)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let isAnimating = false

    // Canvas ölçüsünü təyin et
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Şəkli yüklə
    const snowImage = new Image()
    snowImage.src = snowfallImage

    // Qar dənəcikləri
    const snowflakes = []
    const snowflakeCount = 80

    class Snowflake {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 15 + 8 // 8-23px arası kiçik ölçü
        this.speedY = Math.random() * 1 + 0.5
        this.speedX = Math.random() * 0.5 - 0.25
        this.opacity = Math.random() * 0.4 + 0.4
        this.wobble = Math.random() * 0.5
        this.wobbleSpeed = Math.random() * 0.02 + 0.01
        this.rotation = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() - 0.5) * 0.05
      }

      update() {
        this.y += this.speedY
        this.x += this.speedX + Math.sin(this.wobble) * 0.5
        this.wobble += this.wobbleSpeed
        this.rotation += this.rotationSpeed

        // Ekranın aşağısına çatdıqda yuxarıdan başla
        if (this.y > canvas.height) {
          this.y = -20
          this.x = Math.random() * canvas.width
        }

        // Ekranın kənarına çatdıqda
        if (this.x > canvas.width) {
          this.x = 0
        } else if (this.x < 0) {
          this.x = canvas.width
        }
      }

      draw() {
        if (!snowImage.complete) return

        ctx.save()
        ctx.globalAlpha = this.opacity
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.drawImage(
          snowImage,
          -this.size / 2,
          -this.size / 2,
          this.size,
          this.size
        )
        ctx.restore()
      }
    }

    // Qar dənəciklərini yarat
    for (let i = 0; i < snowflakeCount; i++) {
      snowflakes.push(new Snowflake())
    }

    // Animasiya döngüsü
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      snowflakes.forEach(snowflake => {
        snowflake.update()
        snowflake.draw()
      })

      if (isAnimating) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    // Şəkil yüklənəndən sonra animasiyanı başlat
    snowImage.onload = () => {
      setImageLoaded(true)
      if (!isAnimating) {
        isAnimating = true
        animate()
      }
    }

    // Əgər şəkil artıq yüklənibsə
    if (snowImage.complete) {
      setImageLoaded(true)
      isAnimating = true
      animate()
    }

    // Təmizləmə
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      isAnimating = false
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={styles.snowCanvas}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999
      }}
    />
  )
}

export default Snow

