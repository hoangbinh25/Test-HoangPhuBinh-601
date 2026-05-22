"use client"
import React, { useEffect, useRef, useState } from 'react'

type Video = {
  id: string
  videoUrl: string
  authorName: string
  description: string
  likesCount: number
}

export default function VideoCard({ video }: { video: Video }) {
  const vidRef = useRef<HTMLVideoElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(video.likesCount)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [comments, setComments] = useState<Array<{ id: string; author: string; text: string; createdAt: string }>>(() => {
    try {
      if (typeof window !== 'undefined') {
        const raw = localStorage.getItem(`comments:${video.id}`)
        if (raw) return JSON.parse(raw)
      }
    } catch (e) { }
    return (video as any).comments || []
  })
  const [commentText, setCommentText] = useState('')

  useEffect(() => {
    const v = vidRef.current
    if (!v) return

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)

    return () => {
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
    }
  }, [])

  const togglePlay = () => {
    const v = vidRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    setLikes((prev) => prev + (next ? 1 : -1));
  }

  return (
    <div className="video-card" ref={containerRef}>
      <div className="frame" onClick={togglePlay}>
        <video
          ref={vidRef}
          src={video.videoUrl}
          className="video-player"
          loop
          muted
          playsInline
          controls={false}
        />

        <div className="info">
          <h3>{video.authorName}</h3>
          <p>{video.description}</p>
          <div className="music-info">
            <svg width="16" height="16" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 40C15.3137 40 18 37.3137 18 34C18 30.6863 15.3137 28 12 28C8.68629 28 6 30.6863 6 34C6 37.3137 8.68629 40 12 40Z" fill="currentColor" /><path d="M18 34V8L38 12V18.1751L18 14.2861V34Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>Nhạc nền - {video.authorName}</span>
          </div>
        </div>

        <div className="action-bar" onClick={(e) => e.stopPropagation()}>
          <div className="avatar-wrap">
            <img src={`https://i.pravatar.cc/80?u=${video.id}`} alt={video.authorName} className="avatar" />
            <button className="follow-btn">+</button>
          </div>

          <div className="action-item" onClick={(e) => { e.stopPropagation(); toggleLike(e) }}>
            <button className={`action-btn like ${liked ? 'liked' : ''}`} aria-label="Like" style={{ color: liked ? 'var(--tiktok-primary)' : 'white' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-7-4.35-9.16-6.64C.8 11.9 3.08 7 6.5 7c1.7 0 3.04 1 3.5 2.09C10.96 8 12.3 7 14 7c3.42 0 5.7 4.9 3.66 7.36C19 16.65 12 21 12 21z" fill="currentColor" /></svg>
            </button>
            <span className="count">{likes > 1000 ? (likes / 1000).toFixed(1) + 'K' : likes}</span>
          </div>

          <div className="action-item" onClick={(e) => { e.stopPropagation(); setCommentsOpen(true) }}>
            <button className="action-btn" aria-label="Comment">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" fill="currentColor" /></svg>
            </button>
            <span className="count">42</span>
          </div>

          <div className="action-item" onClick={(e) => e.stopPropagation()}>
            <button className="action-btn" aria-label="Bookmark">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 2h12v20l-6-3-6 3V2z" fill="currentColor" /></svg>
            </button>
            <span className="count">1514</span>
          </div>

          <div className="action-item" onClick={(e) => e.stopPropagation()}>
            <button className="action-btn" aria-label="Share">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 12L11 4V9C6 9 3 13 2 20C4.5 16.5 8 15 11 15V20L20 12Z" fill="currentColor" /></svg>
            </button>
            <span className="count">843</span>
          </div>
        </div>

        {!playing && (
          <div className="play-indicator">
            <svg width="72" height="72" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 10V38L38 24L16 10Z" fill="white" fillOpacity="0.8" />
            </svg>
          </div>
        )}
      </div>

      {commentsOpen && (
        <div className="comment-panel" onClick={(e) => e.stopPropagation()}>
          <div className="comment-header">
            <strong>Comments</strong>
            <button className="close-btn" onClick={() => setCommentsOpen(false)}>×</button>
          </div>
          <div className="comment-list">
            {comments.length === 0 && <div className="empty">No comments yet — be the first!</div>}
            {comments.map((c) => (
              <div key={c.id} className="comment-item">
                <div className="comment-author">{c.author}</div>
                <div className="comment-text">{c.text}</div>
                <div className="comment-date">{c.createdAt}</div>
              </div>
            ))}
          </div>
          <form
            className="comment-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!commentText.trim()) return;
              const newC = { id: `${Date.now()}`, author: 'You', text: commentText.trim(), createdAt: new Date().toISOString().slice(0, 10) };
              const next = [newC, ...comments];
              setComments(next);
              try { localStorage.setItem(`comments:${video.id}`, JSON.stringify(next)); } catch (e) { }
              setCommentText('');
            }}
          >
            <input value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Add a comment..." className="comment-input" />
            <button type="submit" className="comment-submit">Send</button>
          </form>
        </div>
      )}
    </div>
  )
}
