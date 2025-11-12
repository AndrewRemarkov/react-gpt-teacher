import styles from './Header.module.scss'
import clsx from 'clsx'

type PropsType = {
  className?: string,
  title: string,
}

export default (props: PropsType) => {
  const {
    className,
    title,
  } = props

  return (
    <header className={clsx(styles.header, className)}>
      {title}
    </header>
  )
}