import UserCard from '@/ui/components/UserCard'
import styles from './UserList.module.scss'
import clsx from 'clsx'

const users = [
  { id: 1, name: 'Анна', age: 25, city: 'Москва', isOnline: true },
  { id: 2, name: 'Иван', age: 30, city: 'Казань', isOnline: false },
  { id: 3, name: 'Ольга', age: 27, city: 'Минск', isOnline: true },
]


type PropsType = {
  className?: string
}

export default (props: PropsType) => {
  const {
    className,
  } = props

  return (
    <div className={clsx(styles.userlist, className)}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          age={user.age}
          city={user.city}
          isOnline={user.isOnline}
        />
      ))}
    </div>
  )
}