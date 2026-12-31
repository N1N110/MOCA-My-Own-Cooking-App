// Every icon in the app, drawn once here and reused by <Icon name="..." />.
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5" />
        </symbol>
        <symbol id="i-heart" viewBox="0 0 24 24">
          <path d="M12 20S3.5 15 3.5 8.9A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.5C20.5 15 12 20 12 20Z" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7v5l3.3 2" />
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" />
        </symbol>
        <symbol id="i-minus" viewBox="0 0 24 24">
          <path d="M5 12h14" />
        </symbol>
        <symbol id="i-x" viewBox="0 0 24 24">
          <path d="m6 6 12 12M18 6 6 18" />
        </symbol>
        <symbol id="i-left" viewBox="0 0 24 24">
          <path d="m14.5 5-7 7 7 7" />
        </symbol>
        <symbol id="i-right" viewBox="0 0 24 24">
          <path d="m9.5 5 7 7-7 7" />
        </symbol>
        <symbol id="i-up" viewBox="0 0 24 24">
          <path d="m5 14.5 7-7 7 7" />
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <path d="M8 5.500v13l10.5-6.500Z" fill="currentColor" />
        </symbol>
        <symbol id="i-pause" viewBox="0 0 24 24">
          <path d="M8.5 5.500v13M15.5 5.500v13" />
        </symbol>
        <symbol id="i-reset" viewBox="0 0 24 24">
          <path d="M5 12a7 7 0 1 0 2.3-5.200L5 9M5 4.500V9h4.5" />
        </symbol>
        <symbol id="i-edit" viewBox="0 0 24 24">
          <path d="M4.5 19.5 5.5 15 16 4.500l3.5 3.500L9 18.500Z" />
        </symbol>
        <symbol id="i-trash" viewBox="0 0 24 24">
          <path d="M4.5 7h15M9.5 7V4.500h5V7M6.5 7l1 12.500h9l1-12.5" />
        </symbol>
        <symbol id="i-grid" viewBox="0 0 24 24">
          <path d="M4.5 4.500h6v6h-6zM13.5 4.500h6v6h-6zM4.5 13.500h6v6h-6zM13.5 13.500h6v6h-6z" />
        </symbol>
        <symbol id="i-list" viewBox="0 0 24 24">
          <path d="M4.5 6h15M4.5 12h15M4.5 18h15" />
        </symbol>
        <symbol id="i-home" viewBox="0 0 24 24">
          <path d="M4 11.5 12 5l8 6.500M6.5 10v9h11v-9" />
        </symbol>
        <symbol id="i-book" viewBox="0 0 24 24">
          <path d="M12 6.500C10 5 7 4.5 4 5v13.500c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.500V5c-3-.5-6 0-8 1.500ZM12 6.500V20" />
        </symbol>
        <symbol id="i-sun" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.5 12H21M5.6 5.600l1.8 1.800M16.6 16.600l1.8 1.800M18.4 5.600l-1.8 1.800M7.4 16.600l-1.8 1.8" />
        </symbol>
        <symbol id="i-palette" viewBox="0 0 24 24">
          <path d="M12 3.500a8.500 8.500 0 0 0 0 17c1.600 0 2.200-1 1.900-2.200-.5-1.900.5-3.300 2.400-3.300h1.700a2.500 2.500 0 0 0 2.500-2.500C20.500 7.300 16.700 3.500 12 3.500Z" />
          <path d="M7.700 12.500h.01M9.500 8.300h.01M14.300 7.800h.01" strokeWidth="2.600" />
        </symbol>
        <symbol id="i-moon" viewBox="0 0 24 24">
          <path d="M19.5 14.2A8 8 0 0 1 9.800 4.500a8 8 0 1 0 9.700 9.700Z" />
        </symbol>
        <symbol id="fork" viewBox="0 0 100 100">
          <path d="M39 12v20M46 12v20M54 12v20M61 12v20" fill="none" strokeWidth="4.500" />
          <path d="M36.700 30h26.600c0 12-4 17-9.300 19.500L55.500 86a5.500 5.500 0 0 1-11 0L46 49.500C40.700 47 36.700 42 36.700 30Z" />
        </symbol>
        <symbol id="spoon" viewBox="0 0 100 100">
          <path d="M50 8c8 0 13.500 8 13.500 18S57.500 43 53.500 46L55.500 86a5.500 5.500 0 0 1-11 0L46.500 46C42.500 43 36.500 36 36.500 26S42 8 50 8Z" />
        </symbol>
        <symbol id="woodspoon" viewBox="0 0 100 100">
          <path d="M50 52c9 0 15 7.500 15 18s-6.500 20-15 20-15-9.500-15-20 6-18 15-18Z" />
          <path d="M46.500 6a3.500 3.500 0 0 1 7 0L54.500 60h-9Z" />
          <path
            d="M50 60c5 0 8 4.500 8 10.500S54.500 82 50 82"
            fill="none"
            stroke="#0003"
            strokeWidth="2.500"
          />
        </symbol>
        <symbol id="whisk" viewBox="0 0 100 100">
          <path d="M45.500 8a4.500 4.500 0 0 1 9 0L53.500 42h-7Z" />
          <path
            d="M50 40C28 54 28 92 50 94 72 92 72 54 50 40ZM50 40c-11 16-11 50 0 54 11-4 11-38 0-54ZM50 40v54"
            fill="none"
            strokeWidth="2.600"
          />
        </symbol>
        <symbol id="cloche" viewBox="0 0 100 100">
          <circle cx="50" cy="27" r="4.500" />
          <path d="M14 66a36 34 0 0 1 72 0Z" />
          <path d="M9 69.500h82" fill="none" strokeWidth="5" />
          <path d="M25 58a27 24 0 0 1 14-18" fill="none" stroke="#0004" strokeWidth="3" />
        </symbol>
        <symbol id="knife" viewBox="0 0 100 100">
          <path d="M46 10c12 6 15 24 13 43l-4 1 1 32a5.500 5.500 0 0 1-11 0Z" />
        </symbol>
        <symbol id="i-system" viewBox="0 0 24 24">
          <path d="M3.500 5h17v11h-17ZM12 16v3.500M8 19.500h8" />
        </symbol>
        <symbol id="i-photo" viewBox="0 0 24 24">
          <path d="M4 7.500h4l1.5-2.500h5L16 7.500h4v11H4Z" />
          <circle cx="12" cy="12.8" r="3.2" />
        </symbol>
        <symbol id="i-plate" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="3.4" />
          <path d="M3 5v14M21 5v14" />
        </symbol>
        <symbol id="i-down" viewBox="0 0 24 24">
          <path d="m5 9 7 7 7-7" />
        </symbol>
        <symbol id="i-user" viewBox="0 0 24 24">
          <circle cx="12" cy="8.500" r="4" />
          <path d="M4.500 20c.8-4 3.700-6 7.500-6s6.700 2 7.500 6" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="m5 12.5 4.5 4.500L19 7.5" />
        </symbol>
        <symbol id="i-globe" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.500" />
          <path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17" />
        </symbol>
      </defs>
    </svg>
  );
}
