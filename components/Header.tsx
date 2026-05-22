"use client"
import React from 'react'

export default function Header() {
  return (
    <header className="header">
      <div className="header-center">
        <div className="search-bar">
          <input type="text" placeholder="Tìm kiếm" />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18C12.3551 18 14.0537 17.3262 15.3789 16.2074L19.4697 20.2982C19.7626 20.5911 20.2374 20.5911 20.5303 20.2982C20.8232 20.0053 20.8232 19.5305 20.5303 19.2376L16.4394 15.1467C17.5583 13.8216 18 12.3551 18 10.5C18 6.35786 14.6421 3 10.5 3ZM5 10.5C5 7.46243 7.46243 5 10.5 5C13.5376 5 16 7.46243 16 10.5C16 13.5376 13.5376 16 10.5 16C7.46243 16 5 13.5376 5 10.5Z" fill="currentColor" />
          </svg>
        </div>
      </div>
      {/* 
      <div className="header-right">
        <button className="header-btn">
          <span>Nhận Xu</span>
        </button>
        <button className="header-btn" style={{ background: 'var(--tiktok-primary)' }}>
          <span>Tải ứng dụng</span>
        </button>
        <div className="header-profile"></div>
      </div> */}
    </header>
  )
}
