// "use client";

// import { useEffect } from "react";
// import classes from "./main.module.scss";
// import gsap from "gsap";

// const Home = () => {
//   useEffect(() => {
//     const eyes = document.querySelectorAll<HTMLImageElement>(`.${classes.eye}`);

//     const handleMove = (e: MouseEvent) => {
//       eyes.forEach((eye) => {
//         const parent = eye.parentElement;
//         if (!parent) return;

//         const rect = parent.getBoundingClientRect();
//         const centerX = rect.left + rect.width / 2;
//         const centerY = rect.top + rect.height / 2;

//         // 👁️ 마우스 → 눈 중심 거리
//         const dx = e.clientX - centerX;
//         const dy = e.clientY - centerY;

//         // 📏 눈 크기 기준으로 이동 범위 비율 지정 (뷰포트 독립적)
//         const maxMove = rect.width * 0.25; // 부모 폭의 25%까지만 이동
//         const angle = Math.atan2(dy, dx);
//         const distance = Math.min(Math.hypot(dx, dy) / 8, maxMove);

//         const x = Math.cos(angle) * distance;
//         const y = Math.sin(angle) * distance - 50;

//         // 💫 GSAP 애니메이션 적용
//         gsap.to(eye, {
//           x,
//           y,
//           duration: 0.35,
//           ease: "power3.out",
//         });
//       });
//     };

//     window.addEventListener("mousemove", handleMove);
//     return () => window.removeEventListener("mousemove", handleMove);
//   }, []);

//   return (
//     <main className={classes.main}>
//       <section className={classes.section_main}>
//         <div className={`${classes.eyeHall} ${classes.eyehallLeft}`}>
//           <img
//             className={classes.eyeHallImg}
//             src="/main/eyehall_left.svg"
//             alt="left eye hall"
//           />
//           <img className={classes.eye} src="/main/eye_left.svg" alt="leftEye" />
//         </div>

//         <div className={`${classes.eyeHall} ${classes.eyehallRight}`}>
//           <img
//             className={classes.eyeHallImg}
//             src="/main/eyehall_right.svg"
//             alt="right eye hall"
//           />
//           <img className={classes.eye} src="/main/eye_right.svg" alt="rightEye" />
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Home;


"use client";

import { useEffect } from "react";
import classes from "./main.module.scss";
import gsap from "gsap";

const Home = () => {
  useEffect(() => {
    const eyes = document.querySelectorAll<HTMLImageElement>(`.${classes.eye}`);

    const handleMove = (e: MouseEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // 💡 문서 기준 비율 (0 ~ 1)
      const relX = e.clientX / vw;
      const relY = e.clientY / vh;

      // 🎯 중심 기준 (-0.5 ~ 0.5)
      const offsetX = (relX - 0.5) * 2;
      const offsetY = (relY - 0.5) * 2;

      eyes.forEach((eye) => {
        const parent = eye.parentElement;
        if (!parent) return;

        const rect = parent.getBoundingClientRect();

        // 👁️ eyeHall 기준 최대 이동 거리 (비율로)
        const maxMoveX = rect.width * 0.15;
        const maxMoveY = rect.height * 0.15;

        const x = offsetX * maxMoveX;
        const y = offsetY * maxMoveY - 30;

        gsap.to(eye, {
          x,
          y,
          duration: 0.45,
          ease: "power3.out",
        });
      });
    };

    // 마우스 나가면 원위치
    const resetEyes = () => {
      gsap.to(`.${classes.eye}`, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", resetEyes);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", resetEyes);
    };
  }, []);

  return (
    <main className={classes.main}>
      <section className={classes.section_main}>
        <div className={`${classes.eyeHall} ${classes.eyehallLeft}`}>
          <img
            className={classes.eyeHallImg}
            src="/main/eyehall_left.svg"
            alt="left eye hall"
          />
          <img className={classes.eye} src="/main/eye_left.svg" alt="leftEye" />
        </div>

        <div className={`${classes.eyeHall} ${classes.eyehallRight}`}>
          <img
            className={classes.eyeHallImg}
            src="/main/eyehall_right.svg"
            alt="right eye hall"
          />
          <img className={classes.eye} src="/main/eye_right.svg" alt="rightEye" />
        </div>
      </section>
    </main>
  );
};

export default Home;
