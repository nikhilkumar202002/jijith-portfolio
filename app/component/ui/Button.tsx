import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'inverse' | 'light' | 'ghost-light'

type ButtonStyleProps = {
  /** primary: solid foreground · secondary: outlined · inverse: for foreground-coloured panels ·
   * light / ghost-light: for dark photo or video backgrounds. */
  variant?: ButtonVariant
  size?: 'default' | 'compact'
  icon?: 'arrow' | 'download'
  /** Optional second line under the label. */
  caption?: ReactNode
  children: ReactNode
}

const icons = {
  arrow: <path d="M3 8h10M9 4l4 4-4 4" />,
  download: <path d="M8 2.5v9M4 7.5l4 4 4-4M3 13.5h10" />,
}

const ButtonInner = ({ children, caption, icon = 'arrow' }: Pick<ButtonStyleProps, 'children' | 'caption' | 'icon'>) => {
  const copy = (
    <span className="btn__copy">
      <span>{children}</span>
      {caption && <span className="btn__caption">{caption}</span>}
    </span>
  )

  return (
    <>
      {copy}
      {/* The fill that sweeps across on hover carries a second copy of the label */}
      <span className="btn__reveal" aria-hidden="true">
        {copy}
      </span>
      <span className="btn__arrow" aria-hidden="true">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icons[icon]}
        </svg>
      </span>
    </>
  )
}

const styleAttrs = ({ variant = 'primary', size = 'default', icon = 'arrow' }: ButtonStyleProps) => ({
  'data-variant': variant,
  'data-size': size,
  'data-icon': icon,
})

type ButtonLinkProps = ButtonStyleProps & Omit<ComponentProps<typeof Link>, 'children'>

export const ButtonLink = ({ variant, size, icon, caption, children, className = '', ...props }: ButtonLinkProps) => (
  <Link {...props} {...styleAttrs({ variant, size, icon, children })} className={`btn ${className}`}>
    <ButtonInner caption={caption} icon={icon}>
      {children}
    </ButtonInner>
  </Link>
)

type ButtonProps = ButtonStyleProps & Omit<ComponentProps<'button'>, 'children'>

export const Button = ({
  variant,
  size,
  icon,
  caption,
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) => (
  <button {...props} type={type} {...styleAttrs({ variant, size, icon, children })} className={`btn ${className}`}>
    <ButtonInner caption={caption} icon={icon}>
      {children}
    </ButtonInner>
  </button>
)
