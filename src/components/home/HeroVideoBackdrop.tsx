'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface HeroVideoBackdropProps {
  videoSrc?: string;
  posterSrc?: string;
}

export const HeroVideoBackdrop: React.FC<HeroVideoBackdropProps> = ({
  videoSrc = '/videos/hero-bg.mp4',
  posterSrc = '/images/hero-video-poster.jpg',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let unmounted = false;

    // Enforce muted/loop/inline attributes directly on the DOM node for Safari/iOS autoplay reliability
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const attemptPlay = () => {
      if (unmounted || !video) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!unmounted) setIsPlaying(true);
          })
          .catch(() => {
            // Autoplay blocked until interaction — handled by unlock listeners below
          });
      }
    };

    const handlePlaying = () => {
      if (!unmounted) setIsPlaying(true);
    };

    const handleEnded = () => {
      if (unmounted || !video) return;
      video.currentTime = 0;
      attemptPlay();
    };

    const handlePause = () => {
      if (unmounted || !video) return;
      if (document.visibilityState === 'visible') {
        attemptPlay();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        attemptPlay();
      }
    };

    const handleFirstInteraction = () => {
      attemptPlay();
    };

    video.addEventListener('loadedmetadata', attemptPlay);
    video.addEventListener('canplay', attemptPlay);
    video.addEventListener('playing', handlePlaying);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('pause', handlePause);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pointerdown', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true, passive: true });

    // Kick off playback immediately
    attemptPlay();

    return () => {
      unmounted = true;
      video.removeEventListener('loadedmetadata', attemptPlay);
      video.removeEventListener('canplay', attemptPlay);
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('pause', handlePause);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [videoSrc]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Instant LCP poster layer so there is never a blank frame before video buffers */}
      <Image
        src={posterSrc}
        alt=""
        fill
        priority
        quality={82}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Continuous Looping Background Video */}
      <video
        ref={videoRef}
        data-testid="hero-bg-video"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={posterSrc}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out will-change-transform ${
          isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Cinematic Directional Overlay: Ensures 100% typography contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#070709]/75 to-[#070709]/20 lg:from-[#070709]/92 lg:via-[#070709]/60 lg:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/80 via-transparent to-[#070709]" />

      {/* Soft Red Ambient Radial Core */}
      <div className="absolute bottom-0 left-0 w-[480px] h-[320px] bg-[#E50914]/15 blur-[140px] rounded-full pointer-events-none" />
    </div>
  );
};
