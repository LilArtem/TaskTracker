import React from "react";
import styles from "./styles.module.css";

const Footer = () => {
  return (
    <footer className={styles.appFooter}>
      <div className={styles.container}>
        <p>Krytoy prodyct. Все права защищены.</p>
        <nav>
          <a href="">Contacts</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;