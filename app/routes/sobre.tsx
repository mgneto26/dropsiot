import { css } from "@emotion/react";
import logodrops from "../assets/logoDropsColor.svg";
import type { AppTheme } from "~/styles/theme";

const s = {
  WrapperStyle: (theme: AppTheme) =>
    css({
      minWidth: 320,
      maxWidth: 780,
      marginInline: "auto",
      paddingInline: 32,
      background: "#F5F5F5",

      img: {
        width: "100%",
        display: "flex",
        justifyContent: "center",
        marginBottom: 32,
      },

      h2: {
        ...theme.typography.H3,
        marginBottom: 8,
      },
      p: {
        ...theme.typography.comum,
      },
      li: {
        ...theme.typography.comum,
      },
    }),
};

export default function page() {
  return (
    <div css={s.WrapperStyle}>
      <div>
        <img
          width={100}
          height={100}
          src={logodrops}
          alt="Logomarca dropsIoT, no topo do site"
        />
      </div>
      <h2>Sobre nós</h2>
      <p>
        A dropsIoT é uma empresa focada no produto, para atender demandas de
        internet das coisas. Este foi um projeto complemento do blogIoT, cujo a
        intensão sempre foi desenvolver uma plataforma para gerenciamento de
        sensores. Mas, além disso, também conseguimos aprender sobre a rede
        LoRaWAN.
      </p>
      <p css={{ marginBottom: 32 }}>
        Reafirmamos nosso compromisso com a inovação no setor de IoT, fornecendo
        desde projeto de redes LoRaWAN a plataformas com dashboards.
      </p>
      <h2>Missão</h2>
      <ul>
        <li>Transformar o comum em coisas interessantes.</li>
        <li>Fazer do nós uma comunidade</li>
        <li>Alcançar sustentabilidade</li>
      </ul>
    </div>
  );
}
