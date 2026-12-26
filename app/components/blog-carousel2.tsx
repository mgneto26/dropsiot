import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { css } from "@emotion/react";
import type { AppTheme } from "~/styles/theme";

const s = {
  wrapperCarousel: css({
    display: "flex",
    height: "12rem",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden", // Evita barra de rolagem horizontal quando o texto sai para x: 300
    backgroundColor: "#FFFFFF",
    backgroundImage: "url('/assets/riscoFundo.png')", // Caminho direto da pasta public
    backgroundSize: "800px",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }),
  textStyle: (theme: AppTheme) =>
    css({
      userSelect: "none",
      whiteSpace: "normal",
      textAlign: "center",
      willChange: "transform, opacity",
      ...theme.typography.H3,
    }),
};

const phrases = [
  "Infraestrutura eficiente, com baixo custo",
  "Criptografia de ponta a ponta",
  "Arquitetura escalável",
  "Não intrusivo",
];

export default function BlogCarousel2() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIndex((prev) => (prev + 1) % phrases.length);
        },
      });

      tl.fromTo(
        ".carousel-phrase",
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
      ).to(".carousel-phrase", {
        x: 300,
        opacity: 0,
        duration: 1,
        ease: "power3.in",
        delay: 3, // 1s de entrada + 3s parado + 1s de saída = 5s totais
      });
    },
    { scope: containerRef, dependencies: [index] }
  );

  return (
    <div ref={containerRef} css={s.wrapperCarousel}>
      <h3 className="carousel-phrase" css={s.textStyle}>
        {phrases[index]}
      </h3>
    </div>
  );
}
