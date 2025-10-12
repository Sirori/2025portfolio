// import Image from "next/image";
import classes from "./Header.module.scss"

const Header = () => {
  return (
    <header className={classes.header}>
      <div>
        <img src="/layout/logo.svg" alt={"홈"} />
      </div>
    </header>
  );
};

export default Header;
