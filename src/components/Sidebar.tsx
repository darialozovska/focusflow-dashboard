import styles from "./Sidebar.module.css"

const Sidebar = () => {
  return (
    <aside className={styles.aside}>
        <h2 className={styles.logo}>
            FocusFlow
        </h2>

        <nav className={styles.nav}>
            <button className={styles.navElActive}>
                Dashboard
            </button>
            <button className={styles.navEl}>
                Tasks
            </button>
            <button className={styles.navEl}>
                Projects
            </button>
            <button className={styles.navEl}>
                Focus Mode
            </button>
            <button className={styles.navEl}>
                Calendar
            </button>
            <button className={styles.navEl}>
                Analytics
            </button>
            <button className={styles.navEl}>
                AI Assistant
            </button>
        </nav>
        <span className={styles.line}></span>
        <nav className={styles.nav2}>
            <button className={styles.navEl}>
                Settings
            </button>
            <button className={styles.navEl}>
                Help & Support
            </button>
        </nav>
    </aside>
  );
};

export default Sidebar;