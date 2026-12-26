import { useBreakpoint } from "../hooks/use-breakpoint";
import LinkedIn from "../assets/InBug-Black.png";
import WhatsApp from "../assets/Print_Glyph_Black_CMYK_2026.svg";
import { useTransition, type ComponentProps } from "react";
import { css } from "@emotion/react";
import { mq, type AppTheme } from "../styles/theme";
// import { getDB } from "../db.server";

type Props = {
  linkedin: string;
  whatsapp: string;
  slug: string;
};

export type LinkProps = Props & ComponentProps<"a"> & Props;

const s = {
  WrapperButton: css({
    display: "flex",
    paddingBlock: 16,
    gap: 12,

    [mq[0]]: {
      gap: 18,
    },
  }),
  tagSpan: (theme: AppTheme) =>
    css({
      background: "#212121",
      borderRadius: 6,
      paddingInline: 4,
      paddingBlock: 2,
      marginBlock: "auto",

      fontSize: "0.5rem",
      lineHeight: "0.75rem",
      fontWeight: 800,
      color: theme.colors.text.inverse,
      cursor: "default",

      [mq[0]]: {
        fontSize: "0.8rem",
        paddingInline: 6,
        paddingBlock: 4,
      },
    }),
};

// async function buscarDadosDoBanco(prevState: any, formData: FormData) {
//   try {
//     const resposta = await fetch("/api/dados-mongodb");
//     const dados = await resposta.json();
//     return { dados, erro: null };
//   } catch (erro) {
//     return { dados: null, erro: "Falha ao buscar dados." };
//   }
// }

// 1. REGRA DE NEGÓCIO NO SERVIDOR (Executa no Node)

export default function BTAShare({
  linkedin,
  whatsapp,
  slug,
  ...props
}: LinkProps) {
  const monitor = useBreakpoint();
  const [isPending, startTransition] = useTransition();

  const handleShareClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    shareUrl: string
  ) => {
    e.preventDefault();

    const idLink = e.currentTarget.id;

    startTransition(async () => {
      try {
        await fetch("/api/contar-clique", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-App-Secret": "token-blogiot",
          },
          body: JSON.stringify({ idLink, slug }),
        });
      } catch (error) {
        console.error("Erro ao computar clique:", error);
      } finally {
        // 3. Abre a rede social na nova aba com segurança após a tentativa do fetch
        window.open(shareUrl, "_blank", "noopener,noreferrer");
      }
    });
  };

  return (
    <div css={s.WrapperButton}>
      <span css={s.tagSpan}>{props.children}</span>
      <a
        id="btn-share-Linkedin"
        href={linkedin}
        onClick={(e) => handleShareClick(e, linkedin)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {monitor == "mobile" ? (
          <img src={LinkedIn} height={24} />
        ) : (
          <img src={LinkedIn} height={16} />
        )}
      </a>
      <a
        id="btn-share-Whatsapp"
        href={whatsapp}
        onClick={(e) => handleShareClick(e, whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {monitor == "small" ? (
          <img src={WhatsApp} height={24} />
        ) : (
          <img src={WhatsApp} height={16} />
        )}
      </a>
    </div>
  );
}
