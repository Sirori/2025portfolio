import Image from "next/image";
import classes from "./main.module.scss";

export default function Home() {
  return (
    <main className={classes.main}>
      <section className={classes.section_main}>
        <Image src="/layout/logo.svg" alt={"dd"} />
      </section>
    </main>
  );
}
