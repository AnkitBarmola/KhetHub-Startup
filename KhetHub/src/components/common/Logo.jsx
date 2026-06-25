function Logo({ light = false }) {
  return (
    <a href="#" className={`logo ${light ? 'logo--light' : ''}`}>
      <div className="logo__mark">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3C8 3 4 7 4 12s4 9 8 9 8-4 8-9-4-9-8-9z" />
          <path d="M12 3v18M4 12h16" />
        </svg>
      </div>
      <span className="logo__text">KhetHub</span>
    </a>
  )
}

export default Logo
