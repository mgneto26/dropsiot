// Descrição: Referência de Botão Neubrutalim, sem icone.
// Confere: Ok
// StoryBook: yes
// Date: 14/06/23
// Update: 4/05/24
// By: Mário Neto
// Argumentos: sixeText: 16px
//             colorbox: variações
//             responsivo
// ----------------------------------------------------

import React, { type ButtonHTMLAttributes } from "react";

import { css } from "@emotion/react";
import { mq, theme, type AppTheme } from "../styles/theme";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string | "click";
  variant: string;
}

const s = {
  ButtonContainer: (theme: AppTheme) =>
    css({
      paddingBlock: "2px",
      borderRadius: 6,
      cursor: "pointer",
      transition: "0.1s",

      ...theme.typography.CTA,
      letterSpacing: 6,
      whiteSpace: "nowrap",

      [mq[1]]: {
        padding: "6px 16px",
        fontSize: 12,
      },

      [mq[0]]: {
        padding: "4px 8px",
      },

      "&.primary": {
        color: theme.colors.text.strong,
        background: theme.colors.action.accent,
        border: `2px solid ${theme.colors.border.black}`,
        // boxShadow: `4px 4px ${theme.colors.brand.blue}`,
      },

      "&.secondary": {
        color: theme.colors.text.primary,
        background: theme.colors.background.primary,
        border: `2px solid ${theme.colors.border.black}`,
        // boxShadow: `4px 4px ${colorInterface.orange}`,
      },

      "&.terciary": {
        color: theme.colors.text.primary,
        background: theme.colors.action.yellow,
        border: `2px solid ${theme.colors.border.black}`,
        // boxShadow: `4px 4px ${colorLayout.black}`,
      },

      "&:hover": {
        letterSpacing: 4,
        // transform: 'scale(0.7)'
      },

      "&:active": {
        color: "#fff",
        backgroundColor: "#F43648",
      },
    }),
};

const BNeubrutalism: React.FC<ButtonProps> = (props) => {
  const { label, variant } = props;

  return (
    <button
      data-testid="button"
      css={s.ButtonContainer}
      className={variant}
      {...props}
    >
      {label || "click"}
    </button>
  );
};
export default BNeubrutalism;
