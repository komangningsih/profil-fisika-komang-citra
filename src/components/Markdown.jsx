import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { cn, slugify } from '../lib/utils'

function nodeText(children) {
  if (typeof children === 'string' || typeof children === 'number') return String(children)
  if (Array.isArray(children)) return children.map(nodeText).join('')
  if (children && typeof children === 'object' && children.props) return nodeText(children.props.children)
  return ''
}

const heading = (Tag) =>
  function Heading({ children, ...props }) {
    const id = slugify(nodeText(children))
    return (
      <Tag id={id || undefined} {...props}>
        {children}
      </Tag>
    )
  }

const components = {
  h2: heading('h2'),
  h3: heading('h3'),
  h4: heading('h4'),
  a({ node, href, children, ...props }) {
    const external = typeof href === 'string' && /^https?:\/\//i.test(href)
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
      </a>
    )
  },
  table({ node, children, ...props }) {
    return (
      <div className="my-5 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table {...props}>{children}</table>
      </div>
    )
  },
}

export default function Markdown({ children, className }) {
  return (
    <div className={cn('prose-physics', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={components}
      >
        {children || ''}
      </ReactMarkdown>
    </div>
  )
}
