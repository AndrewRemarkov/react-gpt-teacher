import styles from './UserCard.module.scss'
import clsx from 'clsx'

type PropsType = {
  className?: string
  name: string
  age: number
  city: string,
  isOnline: boolean,
}

export default (props: PropsType) => {
  const {
    className,
    name,
    age,
    city,
    isOnline,
  } = props

  return (
    <div className={clsx(styles.usercard, className)}>
      <h2 className={styles.name}>{name}</h2>
      <p className={styles.details}>Возраст: {age}</p>
      <p className={styles.details}>Город: {city}</p>
      <span className={clsx(styles.status, {
        [styles.online]: isOnline,
        [styles.offline]: !isOnline,
      })}>
        {isOnline ? 'В сети' : 'Не в сети'}
      </span>
    </div>
  )
}