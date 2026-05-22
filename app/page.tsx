"use client"
import React, { useEffect } from 'react'
import VideoCard from '../components/VideoCard'
import videos from '../data/videos'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      () => {
        const cards = Array.from(document.querySelectorAll('.video-card')) as HTMLElement[]
        if (cards.length === 0) return

        const vh = window.innerHeight
        const viewportCenter = vh / 2

        let bestCard: HTMLElement | null = null
        let bestDistance = Infinity

        for (const card of cards) {
          const rect = card.getBoundingClientRect()
          const centerY = rect.top + rect.height / 2
          const distance = Math.abs(centerY - viewportCenter)
          if (distance < bestDistance) {
            bestDistance = distance
            bestCard = card
          }
        }

        const allVideos = Array.from(document.querySelectorAll('.video-card video')) as HTMLVideoElement[]
        allVideos.forEach((v) => v.pause())

        if (bestCard && bestDistance <= vh * 0.3) {
          const vid = bestCard.querySelector('video') as HTMLVideoElement | null
          if (vid) vid.play().catch(() => { })
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    )

    const cards = Array.from(document.querySelectorAll('.video-card'))
    cards.forEach((c) => observer.observe(c))

    return () => observer.disconnect()
  }, [])

  const scrollNext = () => {
    const feed = document.querySelector('.feed')
    if (feed) {
      feed.scrollBy({ top: feed.clientHeight, behavior: 'smooth' })
    }
  }

  const scrollPrev = () => {
    const feed = document.querySelector('.feed')
    if (feed) {
      feed.scrollBy({ top: -feed.clientHeight, behavior: 'smooth' })
    }
  }

  return (
    <div className="app-layout">
      <Header />
      <div className="main-content">
        <Sidebar />
        <main className="feed-container">
          <div className="feed">
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
          <div className="nav-controls">
            <button aria-label="Previous Video" onClick={scrollPrev}>
              <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 32L24 20L36 32" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button aria-label="Next Video" onClick={scrollNext}>
              <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M36 16L24 28L12 16" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
