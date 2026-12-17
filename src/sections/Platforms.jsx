import { siGoogleads, siMeta, siTiktok, siYoutube } from 'simple-icons'
function Platform({ icon, children, className }) {
  return (
    <span className={className}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
      {children}
    </span>
  )
}

export default function Platforms() {
  return (
    <div className="platforms" role="group" aria-label="Advertising platforms">
      <div className="wrap platform-list">
        <Platform icon={siGoogleads} className="google">
          Google Ads
        </Platform>
        <Platform icon={siMeta} className="meta">
          Meta
        </Platform>
        <span className="linkedin">
          Linked<b>in</b>
        </span>
        <Platform icon={siTiktok} className="tiktok">
          TikTok
        </Platform>
        <Platform icon={siYoutube} className="youtube">
          <b>YouTube</b>
        </Platform>
        <span className="microsoft">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z" />
          </svg>
          Microsoft
        </span>
      </div>
    </div>
  )
}
