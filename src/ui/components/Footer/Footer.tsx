import styles from './Footer.module.scss'
import clsx from 'clsx'

type PropsType = {
  className?: string
}

export default (props: PropsType) => {
  const {
    className,
  } = props

  return (
    <div className={clsx(styles.footer, className)}>Footer</div>
  )
}