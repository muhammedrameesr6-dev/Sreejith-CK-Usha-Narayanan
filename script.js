(() => {
  const PEACOCK_FEATHER_SVG = `
    <svg viewBox="0 0 64 76" fill="none" aria-hidden="true">
      <path d="M32 72C32 54 32 34 32 14" stroke="#e9cfa7" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M32 6C20 15 14 29 18 44C21 55 29 63 32 65C35 63 43 55 46 44C50 29 44 15 32 6Z" fill="url(#pfOuter)" opacity="0.92"/>
      <path d="M32 13C24 19 20 29 22 39C24 46 29 51 32 53C35 51 40 46 42 39C44 29 40 19 32 13Z" fill="url(#pfMid)"/>
      <ellipse cx="32" cy="29" rx="6.2" ry="8.5" fill="#1f6d78" stroke="#ebd1a7" stroke-width="1"/>
      <ellipse cx="32" cy="29" rx="3.4" ry="5" fill="#172b52"/>
      <circle cx="30.6" cy="27.2" r="1.1" fill="#f9ead8"/>
      <path d="M19 38L27 42M18 30L26 33M22 21L28 25M45 38L37 42M46 30L38 33M42 21L36 25" stroke="#ebd1a7" stroke-width="0.9" stroke-linecap="round" opacity="0.7"/>
      <defs>
        <linearGradient id="pfOuter" x1="16" y1="6" x2="48" y2="65" gradientUnits="userSpaceOnUse">
          <stop stop-color="#8ec7b7"/>
          <stop offset="0.55" stop-color="#538f96"/>
          <stop offset="1" stop-color="#b78962"/>
        </linearGradient>
        <linearGradient id="pfMid" x1="22" y1="13" x2="42" y2="53" gradientUnits="userSpaceOnUse">
          <stop stop-color="#d7b67b"/>
          <stop offset="1" stop-color="#4d8f8c"/>
        </linearGradient>
      </defs>
    </svg>
  `;

  const LOTUS_MOTIF_SVG = `
    <svg width="26" height="18" viewBox="0 0 26 18" fill="none" aria-hidden="true">
      <path d="M13 2C15 6 15 10 13 14C11 10 11 6 13 2Z" stroke="#f5e3cc" stroke-width="1.2" fill="rgba(245,227,204,0.2)"/>
      <path d="M13 14C9 12 6 9 5 5C8 6 11 9 13 14Z" stroke="#f5e3cc" stroke-width="1.1" fill="rgba(245,227,204,0.14)"/>
      <path d="M13 14C17 12 20 9 21 5C18 6 15 9 13 14Z" stroke="#f5e3cc" stroke-width="1.1" fill="rgba(245,227,204,0.14)"/>
      <path d="M13 14C8 14 4 13 2 10C6 10 10 12 13 14Z" stroke="#f5e3cc" stroke-width="1"/>
      <path d="M13 14C18 14 22 13 24 10C20 10 16 12 13 14Z" stroke="#f5e3cc" stroke-width="1"/>
    </svg>
  `;

  const SCALLOPED_ARCH_SVG = `
    <svg viewBox="0 0 400 560" preserveAspectRatio="none" fill="none" aria-hidden="true" style="width:100%;height:100%">
      <path
        d="M24 548 V120
           C24 96 42 84 62 84
           C62 60 84 44 108 48
           C114 28 138 18 162 28
           C172 12 186 8 200 8
           C214 8 228 12 238 28
           C262 18 286 28 292 48
           C316 44 338 60 338 84
           C358 84 376 96 376 120
           V548"
        stroke="rgba(245, 224, 198, 0.42)"
        stroke-width="1.4"
      />
      <path
        d="M32 540 V126
           C32 106 48 94 68 94
           C68 72 88 56 112 60
           C118 40 140 30 164 40
           C174 24 186 18 200 18
           C214 18 226 24 236 40
           C260 30 282 40 288 60
           C312 56 332 72 332 94
           C352 94 368 106 368 126
           V540"
        stroke="rgba(245, 224, 198, 0.22)"
        stroke-width="1"
      />
    </svg>
  `;

  function populateOrnaments() {
    document.querySelectorAll('.peacock-feather').forEach((el) => {
      el.innerHTML = PEACOCK_FEATHER_SVG;
    });
    document.querySelectorAll('.lotus-divider').forEach((el) => {
      el.innerHTML = LOTUS_MOTIF_SVG;
    });
    document.querySelectorAll('.arch-svg-frame').forEach((el) => {
      el.innerHTML = SCALLOPED_ARCH_SVG;
    });
  }

  const YT_VIDEO_ID = 'z_e1d5_VVfw';

  function setupMusicPlayer() {
    const audio = document.getElementById('bg-music');
    const toggleBtn = document.getElementById('music-toggle-btn');
    if (!toggleBtn) return;

    let ytPlayer = null;
    let ytReady = false;
    let pendingPlay = false;
    let isPlaying = false;

    const updateUI = (playing) => {
      isPlaying = playing;
      toggleBtn.classList.toggle('is-playing', playing);
      toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    };

    // Load YouTube IFrame API for Mangal Rang (From "Ramayana")
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => {
      ytPlayer = new window.YT.Player('yt-music-player', {
        height: '124',
        width: '220',
        videoId: YT_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          mute: 0,
          loop: 1,
          playlist: YT_VIDEO_ID,
          playsinline: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            ytReady = true;
            ytPlayer.unMute();
            ytPlayer.setVolume(100);
            if (pendingPlay) {
              ytPlayer.playVideo();
              updateUI(true);
            }
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              ytPlayer.unMute();
              ytPlayer.setVolume(100);
              updateUI(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              updateUI(false);
            }
          },
        },
      });
    };

    const startPlayback = () => {
      if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
        ytPlayer.unMute();
        ytPlayer.setVolume(100);
        ytPlayer.playVideo();
        updateUI(true);
      } else {
        pendingPlay = true;
        if (audio) {
          audio.play().then(() => updateUI(true)).catch(() => {});
        }
      }
    };

    const pausePlayback = () => {
      pendingPlay = false;
      if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        ytPlayer.pauseVideo();
      }
      if (audio && !audio.paused) {
        audio.pause();
      }
      updateUI(false);
    };

    toggleBtn.addEventListener('click', () => {
      if (isPlaying) {
        pausePlayback();
      } else {
        startPlayback();
      }
    });

    return {
      revealAndPlay() {
        toggleBtn.classList.remove('is-hidden');
        startPlayback();
      },
    };
  }

  function setupEnvelope(musicPlayer) {
    const overlay = document.getElementById('envelope-overlay');
    const openBtn = document.getElementById('open-invite-btn');
    if (!overlay || !openBtn) return;

    document.body.classList.add('envelope-locked');

    const openInvitation = () => {
      if (overlay.classList.contains('opening')) return;
      overlay.classList.add('opening');
      if (musicPlayer) musicPlayer.revealAndPlay();

      setTimeout(() => {
        overlay.classList.add('opened');
        document.body.classList.remove('envelope-locked');
        revealHeroItems();
      }, 720);

      setTimeout(() => {
        overlay.style.display = 'none';
      }, 1600);
    };

    openBtn.addEventListener('click', openInvitation);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.closest('.envelope-card')) {
        openInvitation();
      }
    });
  }

  function revealHeroItems() {
    const heroItems = document.querySelectorAll('#hero .reveal');
    heroItems.forEach((item) => {
      const delay = Number(item.dataset.delay || 0);
      setTimeout(() => item.classList.add('is-visible'), delay);
    });
  }

  function setupScrollReveals() {
    const targets = document.querySelectorAll('.reveal:not(#hero .reveal)');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add('is-visible'), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    populateOrnaments();
    const musicPlayer = setupMusicPlayer();
    setupEnvelope(musicPlayer);
    setupScrollReveals();
  });
})();
