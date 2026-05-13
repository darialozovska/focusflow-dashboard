import Sidebar from "../components/Sidebar";
import styles from "./DashboardLayout.module.css"

const DashboardLayout = () => {
  return (
    <div className={styles.div}>
      <Sidebar />

      <main className={styles.main}>
        <h1 className={styles.title}>Hello, Daria!</h1>
        <p className={styles.text}>
          Let’s make today productive.
        </p>

        <ul className={styles.listCards}>
          <li className={styles.itemCards}></li>
            <li className={styles.itemCards}></li>
            <li className={styles.itemCards}></li>
            <li className={styles.itemCards}></li>
        </ul>

        <div className={styles.divBlock2}>
          <div className={styles.prodBlock2}></div>
          <div className={styles.aiBlock2}></div>
        </div>

        <div className={styles.divBlock3}>
          <div className={styles.tasksBlock3}></div>
          <div className={styles.timeBlock3}></div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;