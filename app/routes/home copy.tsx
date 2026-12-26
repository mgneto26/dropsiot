import { css } from "@emotion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const s = {
  wrapperStyle: css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "80vh",
    gap: "1.5rem",
    // font-family: system-ui, sans-serif;
  }),
  boxStyle: css({
    width: "100px",
    height: "100px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #0ae448, #00bae2)",
  }),
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(".caixa-gsap", {
        rotation: 360,
        scale: 1.1,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
      });
    },
    { scope: containerRef }
  );

  return (
    <main ref={containerRef} css={s.wrapperStyle}>
      <div className="caixa-gsap" css={s.boxStyle} />
      <h1>GSAP + Emotion + SSR funcionando!</h1>
    </main>
  );
}
