import { css } from "@emotion/react";
import type { ComponentProps } from "react";

type WrapVariant = "yes" | "no";
type ColorVariant = "primary" | "secondary";

export type CardsProps = ComponentProps<"p"> & {
  wrap?: WrapVariant;
  color?: ColorVariant;
};

const s = {
  base: css({
    margin: "1rem",
    marginTop: "auto",
    marginBottom: "auto",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    maxWidth: "20rem",
    minWidth: "20rem",
    borderRadius: "0.5rem",
    padding: "0.75rem 2rem",
    textAlign: "center",
  }),
  wrap: {
    yes: css({
      whiteSpace: "normal", // text-wrap
      textWrap: "wrap",
    }),
    no: css({
      whiteSpace: "nowrap", // text-nowrap
    }),
  },
  color: {
    primary: css({
      color: "#000000",
      backgroundColor: "rgba(250, 214, 165, 0.7)",
      boxShadow:
        "0 10px 15px -3px rgba(212, 102, 23, 0.25), 0 4px 6px -4px rgba(60, 22, 249, 0.25)",
    }),
    secondary: css({
      backgroundColor: "#ffa600", // Substitua por bg-interface-orangeCheese
      color: "#1e293b", // Substitua por text-textBrand
      boxShadow:
        "0 10px 15px -3px rgba(249, 115, 22, 0.25), 0 4px 6px -4px rgba(249, 115, 22, 0.25)",
    }),
  },
};

export const CardFuncoes = ({
  wrap = "yes",
  color = "primary",
  children,
}: CardsProps) => {
  return <h4 css={[s.base, s.wrap[wrap], s.color[color]]}>{children}</h4>;
};
