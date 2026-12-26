import { useRef, useState } from "react";
import { useBreakpoint } from "../hooks/use-breakpoint";
import { gsap } from "gsap/dist/gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { css } from "@emotion/react";
import { theme } from "../styles/theme";

type Props = {
  children: React.ReactNode[];
};

const s = {
  WrapperCarousel: css({
    position: "relative",
    overflow: "hidden",
  }),
  LayoutCarousel: css({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  }),
  LauoutButton: css({
    display: "flex",
    alignItems: "center",
    gap: 16,

    button: {
      border: "none",
      textDecoration: "none",
      background: "transparent",
      cursor: "pointer",
    },
  }),
};

export default function BlogCarousel({ children }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const breakpoint = useBreakpoint();

  const itemsPerPage = breakpoint === "desktop" ? 3 : 1;

  const pages = Math.ceil(children.length / itemsPerPage);

  const isPrevDisabled = index === 0;
  const isNextDisabled = index >= pages - 1;

  const next = () => {
    if (!isNextDisabled) setIndex(index + 1);
  };

  const prev = () => {
    if (!isPrevDisabled) setIndex(index - 1);
  };

  useGSAP(
    () => {
      gsap.to(track.current, {
        xPercent: -index * (100 / pages),
        duration: 0.6,
        ease: "power3.out",
      });
    },
    { dependencies: [index, breakpoint], scope: container }
  );

  return (
    <div ref={container} css={s.WrapperCarousel}>
      <div css={s.LayoutCarousel}>
        <h2 css={{ ...theme.typography.H6 }}>Memorial</h2>
        <div css={s.LauoutButton}>
          <button
            id="prev"
            onClick={prev}
            disabled={isPrevDisabled}
            css={{ opacity: !isPrevDisabled ? 1 : 0.3 }}
          >
            <ChevronLeft size={32} color="#274159" />
          </button>
          <button
            id="next"
            onClick={next}
            disabled={isNextDisabled}
            css={{ opacity: !isNextDisabled ? 1 : 0.3 }}
          >
            <ChevronRight size={32} color="#274159" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        css={{ display: "flex" }}
        style={{ width: `${pages * 100}%` }}
      >
        {Array.from({ length: pages }).map((_, pageIndex) => (
          <div key={pageIndex} css={{ display: "flex", width: "100%" }}>
            {children
              .slice(
                pageIndex * itemsPerPage,
                pageIndex * itemsPerPage + itemsPerPage
              )
              .map((child, i) => (
                <div key={i} css={{ flex: "1 1 0%", paddingInline: 16 }}>
                  {child}
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
