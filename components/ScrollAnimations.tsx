"use client"

import React, { useEffect, useState } from 'react'
import UserPrograms from '@/components/UserPrograms'

const ScrollAnimations = () => {
  const [scrollY, setScrollY] = useState(0)
  const [windowHeight, setWindowHeight] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    const handleResize = () => setWindowHeight(window.innerHeight)
    
    setWindowHeight(window.innerHeight)
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleResize)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Calculate panel animation progress - starts immediately on scroll
  const panelProgress = windowHeight > 0 ? Math.min(1, scrollY / (windowHeight * 0.3)) : 0

  return (
    <>
      {/* Animated Black Panel */}
      <div 
        className="fixed inset-0 bg-black transform z-20 pointer-events-none"
        style={{
          transform: `translateY(${100 - (panelProgress * 100)}%)`,
          transition: 'none' // Remove transition for direct scroll response
        }}
      />
      
      {/* Programs Section */}
      <div className="relative z-30">
        <UserPrograms scrollY={scrollY} />
      </div>
    </>
  )
}

export default ScrollAnimations
