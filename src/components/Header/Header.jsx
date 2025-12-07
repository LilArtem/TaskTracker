import React from "react";
import styles from "./styles.module.css";

const Header = () => {
  return (
    <header className={styles.appHeader}>
      <div className={styles.container}>
        <h1>Здарова</h1>
        <nav>
          <a href="">Home</a>
          <a href="">Tasks</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;