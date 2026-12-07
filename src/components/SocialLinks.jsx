import socialLinks from "../data/socialLinks.js"

function SocialLinks() {
  return (
    <div className="social-links">
      {socialLinks.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
        >
          {social.name} ↗
        </a>
      ))}
    </div>
  )
}

export default SocialLinks