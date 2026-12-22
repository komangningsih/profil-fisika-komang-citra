const paths = {
  instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M12 2.9a9.1 9.1 0 0 0-7.9 13.6L2.9 21.1l4.7-1.2A9.1 9.1 0 1 0 12 2.9Z" />
      <path d="M9.1 7.9c.4-.2.7-.1.9.3l.8 1.5c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.5 1 1.2 1.7 2.2 2.2.2.1.4.1.6-.1l.7-.6c.2-.2.4-.2.7-.1l1.5.8c.4.2.5.5.3.9-.4.9-1.3 1.5-2.3 1.4-3-.4-5.6-3-6-6-.1-1 .5-1.9 1.4-2.3Z" />
    </>
  ),
  email: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
      <path d="m3.8 6.8 8.2 5.7 8.2-5.7" />
    </>
  ),
}

export default function SocialIcon({ name, className = 'h-4 w-4', strokeWidth = 1.75 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
