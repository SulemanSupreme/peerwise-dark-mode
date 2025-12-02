// PeerWise Beautify - Content Script
(function() {
  'use strict';

  // Apply saved theme immediately to prevent flash
  const savedTheme = localStorage.getItem('pw-theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.style.backgroundColor = '#09090b';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    document.body.classList.add('pw-beautified');
    initTheme();
    addThemeToggle();
    cleanupInlineStyles();
  }

  function initTheme() {
    const savedTheme = localStorage.getItem('pw-theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('pw-dark-mode');
    } else if (savedTheme === 'light') {
      document.body.classList.remove('pw-dark-mode');
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.body.classList.add('pw-dark-mode');
    }
    cleanupInlineStyles();
  }

  function cleanupInlineStyles() {
    // Remove inline background styles from answer display divs
    const elements = document.querySelectorAll('#alternativesDisplay, #alternativesDisplay *, #displayQuestionTable td, #displayQuestionTable div, #displayQuestionTable p, .displayAltText, .displayAltText *, .displayPlain, #questionDisplay, #previewTextFormat');
    elements.forEach(el => {
      if (el.style.background) el.style.background = '';
      if (el.style.backgroundColor) el.style.backgroundColor = '';
    });

    // Also clean any divs inside tables
    const tableDivs = document.querySelectorAll('table div, table p');
    tableDivs.forEach(el => {
      if (el.style.background) el.style.background = '';
      if (el.style.backgroundColor) el.style.backgroundColor = '';
    });
  }

  function addThemeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'pw-theme-toggle';
    toggle.setAttribute('title', 'Toggle theme');
    toggle.setAttribute('aria-label', 'Toggle theme');
    
    toggle.innerHTML = `
      <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
      </svg>
      <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
    
    toggle.addEventListener('click', toggleTheme);
    document.body.appendChild(toggle);
  }

  function toggleTheme() {
    const isDark = document.body.classList.toggle('pw-dark-mode');
    localStorage.setItem('pw-theme', isDark ? 'dark' : 'light');
    cleanupInlineStyles();
  }

  // Listen for system theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('pw-theme')) {
        document.body.classList.toggle('pw-dark-mode', e.matches);
        cleanupInlineStyles();
      }
    });
  }

  // Run cleanup after a short delay to catch dynamically loaded content
  setTimeout(cleanupInlineStyles, 500);
  setTimeout(cleanupInlineStyles, 1000);
})();
