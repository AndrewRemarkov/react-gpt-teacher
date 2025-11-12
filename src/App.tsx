import styles from "./App.module.scss"
import Header from "@/ui/components/Header"
import Footer from "@/ui/components/Footer"
import UserList from "@/ui/components/UserList"
import clsx from "clsx"

const App = () => {

  return (
    <div className={styles.layout}>
      <Header title="User List" />
      <main className={clsx(styles.main, styles.container)}>
        <UserList />
      </main>
      <Footer />
    </div>
  )
}

export default App
