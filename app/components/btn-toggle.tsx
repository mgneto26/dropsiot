import { css } from "@emotion/react";
import { mq } from "../styles/theme";

type Modo = "visualizar" | "editar";

interface BtnToggleProps {
  modo: Modo;
  toggleModo: () => void;
}

const s = {
  ToggleContainer: css({
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
    userSelect: "none",
    position: "relative",
  }),
  HiddenInput: css({
    position: "absolute",
    opacity: 0,
    width: 0,
    height: 0,
    margin: 0,
    // Adiciona contorno de foco acessível quando navegado via teclado (Tab)
    "&:focus-visible + span": {
      outline: "2px solid #0071B5",
      outlineOffset: 2,
    },
  }),
  SwitchTrack: (isEditar: boolean) =>
    css({
      width: 64,
      height: 32,
      backgroundColor: isEditar ? "#0071B5" : "#a6a7b1",
      borderRadius: 20,
      position: "relative",
      padding: 3,
      transition: "background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",

      [mq[0]]: {
        width: 44,
        height: 22,
      },
    }),
  SwitchThumb: (isEditar: boolean) =>
    css({
      width: 26,
      height: 26,
      backgroundColor: "#fff",
      borderRadius: "50%",
      position: "absolute",
      top: 3,
      left: isEditar ? 35 : 3,
      transition: "left 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.1s ease",
      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",

      [mq[0]]: {
        width: 16,
        height: 16,
        left: isEditar ? 25 : 3, // Ajuste proporcional para não vazar na largura 44
      },
    }),
};

export function BtnToggle({ toggleModo, modo }: BtnToggleProps) {
  const isEditar = modo === "editar";

  return (
    <label css={s.ToggleContainer}>
      <input
        type="checkbox"
        role="switch"
        checked={isEditar}
        onChange={toggleModo}
        aria-label={`Modo atual: ${modo}`}
        css={s.HiddenInput}
      />
      <span css={s.SwitchTrack(isEditar)}>
        <span css={s.SwitchThumb(isEditar)} />
      </span>
    </label>
  );
}
