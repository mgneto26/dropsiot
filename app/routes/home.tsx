import { css } from "@emotion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NavLink, useNavigate } from "react-router";

import logodrops from "../assets/logoDropsColor.svg";
import imagemMain from "../assets/dashdrops.webp";
import ondaRF from "../assets/simulacaoRF.png";
import cc from "../assets/cc.webp";
import InBug from "../assets/InBug-Black.png";
import LiBug from "../assets/Instagram_Glyph_Black.png";
import BNeubrutalism from "~/components/bta-neubrutalism";
import { theme, type AppTheme } from "~/styles/theme";
import { useEffect, useRef, useState } from "react";
import BlogCarousel2 from "~/components/blog-carousel2";
import { CardFuncoes } from "~/components/card-funcoes";
import { Menu, X } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const s = {
  WrapperStyle: css({
    minWidth: 320,
    maxWidth: 1400,
    marginInline: "auto",
    background: "#F5F5F5",
  }),
  LayoutNavigation: css({
    display: "flex",
    gap: 20,
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 24px",
  }),

  linkStyle: (theme: AppTheme) =>
    css({
      position: "relative",
      transition: "color 0.25s ease",
      ...theme.typography.CTA,
      color: theme.colors.action.secondary,

      "&:hover": {
        color: theme.colors.action.primary,
      },

      "&.active": {
        color: theme.colors.text.primary,
      },

      // "&.pending": {
      //   opacity: 0.6,
      // },
    }),
  linkStyle2: (theme: AppTheme) =>
    css({
      position: "relative",
      transition: "color 0.25s ease",
      ...theme.typography.CTA,
      color: "#ffffff",
      background: "linear-gradient(90deg, #ff512f, #dd2476, #4a00e0)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextStroke: "4px transparent",
      paintOrder: "stroke fill",
      "&:hover": {
        color: theme.colors.action.accent,
      },

      "&.active": {
        color: theme.colors.text.primary,
      },

      // "&.pending": {
      //   opacity: 0.6,
      // },
    }),

  LayoutHeader: (theme: AppTheme) =>
    css({
      display: "flex",
      gap: 36,
      justifyContent: "center",
      alignItems: "center",
      marginInline: "auto",

      paddingInline: 50,

      span: {
        ...theme.typography.overline,
        marginLeft: 32,
        color: theme.colors.action.secondary,
      },
      h2: {
        ...theme.typography.display,
        textAlign: "center",
      },
      p: {
        marginInline: "auto",
        ...theme.typography.subtitle,
        textAlign: "center",
      },

      [theme.mediaQueries.sm]: {
        flexDirection: "column",
        gap: 16,
        paddingInline: 24,

        span: {
          marginLeft: 12,
        },
      },
    }),
  LayoutBox: css({
    maxWidth: 480,
  }),
  wrapperIcon: (theme: AppTheme) =>
    css({
      [theme.mediaQueries.sm]: {
        width: 16,
      },
    }),
  wrapperImagem: (theme: AppTheme) =>
    css({
      [theme.mediaQueries.sm]: {
        width: 300,
      },
    }),

  section2: css({
    backgroundColor: "#f3f4f6",
    padding: "2.75rem",
  }),

  title: (theme: AppTheme) =>
    css({
      ...theme.typography.H2,
      textWrap: "pretty",
      textAlign: "center",
    }),
  highlight: css({
    position: "relative",
    display: "inline-block",
    fontWeight: 700,
    color: "#f97316", // Sua cor interface-orange

    "&::after": {
      content: '""',
      position: "absolute",
      left: "-2%",
      bottom: "-10px",
      width: "104%", // Passa um pouquinho das bordas da palavra
      height: "12px", // Altura que define a profundidade da curva
      borderTop: "6px solid #f97316", // Espessura e cor do traço
      borderRadius: "50% 50% 0 0 / 100% 100% 0 0", // Cria o arco suave
      transform: "rotate(-2deg)", // Leve inclinação para cima
      pointerEvents: "none",
    },
  }),
  subtitle: (theme: AppTheme) =>
    css({
      ...theme.typography.subtitle,

      marginBottom: 40,
      textWrap: "pretty",
      textAlign: "center",
    }),
  cardsGrid: css({
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    rowGap: "2rem", // gap-y-8 (32px - mobile)
    "@media (min-width: 640px)": {
      rowGap: "1.5rem", // sm:gap-y-6 (24px - telas >= 640px)
    },
  }),

  // --- SEÇÃO PROJETOS ---
  section: css({
    width: "100%",
  }),
  sectionContainer: css({
    margin: "auto",
    display: "flex",

    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: "1.5rem",
    padding: "1.75rem 2.75rem",
  }),
  textColumn: css({
    transition: "opacity 300ms ease",
    display: "flex",
    width: "554px",
    flexDirection: "column",
    flexWrap: "wrap",
    gap: "0.5rem",
    textAlign: "center",

    "@media (max-width: 767px)": {
      width: "270px",
    },
  }),
  headerGroup: css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.5rem",
  }),
  kicker: (theme: AppTheme) =>
    css({
      ...theme.typography.overline,
      color: theme.colors.action.secondary,
    }),
  heading: (theme: AppTheme) =>
    css({
      ...theme.typography.H2,
      textWrap: "pretty",
    }),
  paragraph: css({
    color: "#111827",
    textWrap: "pretty",
  }),
  responsiveImage: css({
    height: "auto",
    width: "50%", // w-2/4
    borderRadius: "0.5rem", // rounded-lg
    "@media (max-width: 767px)": {
      // md:w-72
      width: "18rem",
    },
    "@media (max-width: 639px)": {
      // sm:w-[200px]
      width: "200px",
    },
  }),

  // --- FOOTER ---
  footer: css({
    width: "100%",
    backgroundImage: "linear-gradient(to bottom, #f5f5f5, #f97316)", // from-layout-whiteSmoke to-interface-orange
  }),
  footerGrid: css({
    position: "relative",
    margin: "auto",
    display: "grid",
    minWidth: "320px",
    maxWidth: "1320px",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))", // grid-cols-3
    alignItems: "baseline",
    gap: "0.5rem", // gap-2
    paddingLeft: "7rem", // px-28
    paddingRight: "7rem",
    "@media (max-width: 767px)": {
      // md:grid-cols-2 md:px-7
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      paddingLeft: "1.75rem",
      paddingRight: "1.75rem",
    },
    "@media (max-width: 639px)": {
      // sm:grid-cols-1 sm:gap-0
      gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
      gap: 0,
    },
  }),
  logoMobileWrapper: css({
    marginTop: "0.5rem", // mt-2
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    "@media (min-width: 640px)": {
      // smm:hidden (esconde em telas maiores)
      display: "none",
    },
    "@media (max-width: 639px)": {
      // sm:visible sm:col-span-2 sm:my-5
      visibility: "visible",
      gridColumn: "span 2 / span 2",
      marginTop: "1.25rem",
      marginBottom: "1.25rem",
    },
  }),
  logoDesktopWrapper: css({
    marginTop: "0.5rem", // mt-2
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    "@media (max-width: 639px)": {
      // sm:hidden
      display: "none",
    },
  }),
  logoImg: css({
    margin: "0.5rem", // m-2
  }),
  footerHeading: css({
    paddingTop: "0.5rem", // py-2
    paddingBottom: "0.5rem",
    fontSize: "1.25rem", // text-xl
    lineHeight: "1.75rem",
    fontWeight: 700, // font-bold
  }),
  address: css({
    fontSize: "1.125rem", // text-lg
    lineHeight: "1.75rem",
    letterSpacing: "0.025em", // tracking-wide
    fontStyle: "normal",
    "@media (max-width: 639px)": {
      // sm:text-sm
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
    },
  }),
  purposeColumn: css({
    textAlign: "right",
    "@media (max-width: 767px)": {
      // md:col-span-2 md:my-5
      gridColumn: "span 2 / span 2",
      marginTop: "1.25rem",
      marginBottom: "1.25rem",
    },
  }),
  purposeText: css({
    marginBottom: "1.25rem", // mb-5
    fontSize: "1.125rem", // text-lg
    lineHeight: "1.25rem", // leading-5
    letterSpacing: "0.025em", // tracking-wide
  }),
  ccWrapper: css({
    display: "flex",
    justifyContent: "flex-end",
  }),
  spacerDiv: css({
    paddingTop: "1rem", // py-4
    paddingBottom: "1rem",
    fontSize: "1.125rem",
    "@media (max-width: 639px)": {
      textAlign: "center",
      fontSize: "0.75rem",
    },
  }),
  copyrightBar: css({
    position: "relative",
    margin: "auto",
    display: "grid",
    minWidth: "320px",
    maxWidth: "1320px",
    paddingBottom: "0.25rem", // pb-1
  }),
  copyrightText: (theme: AppTheme) =>
    css({
      ...theme.typography.comum,
      paddingInline: 8,
      textAlign: "center",
      marginBottom: 8,
    }),
  layoutNavigation: css({
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1rem 2rem",

    "@media (max-width: 768px)": {
      padding: "1rem 1.25rem",
    },
  }),
  logo: css({
    width: "6rem",
    height: "auto",

    "@media (max-width: 768px)": {
      width: "3.5rem",
    },
  }),
  menuButton: css({
    display: "none",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "0.5rem",
    color: "#1e293b",

    "@media (max-width: 768px)": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  }),
  layoutLink: (isOpen: boolean) =>
    css({
      display: "flex",
      alignItems: "center",
      gap: "2rem",
      listStyle: "none",
      margin: 0,
      padding: 0,

      "@media (max-width: 768px)": {
        display: isOpen ? "flex" : "none",
        flexDirection: "column",
        width: "100%",
        justifyContent: "center",
        position: "absolute",
        top: "100%",
        background: "#ffffff",
        padding: "1.5rem",
        gap: "1.25rem",
        boxShadow: "0 20px 15px -3px rgba(0, 0, 0, 0.1)",
        borderTop: "1px solid #000000",
        zIndex: 50,
      },
    }),
};

export default function Home() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main css={s.WrapperStyle}>
      <header>
        <nav css={s.layoutNavigation}>
          <img
            src={logodrops}
            width={120}
            height="auto"
            css={s.logo}
            alt="Logomarca dropsIoT, no topo do site"
          />
          <button
            type="button"
            css={s.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              // Ícone X (Fechar)
              <X size={28} />
            ) : (
              // Ícone Hambúrguer
              <Menu size={28} />
            )}
          </button>

          <ul css={s.layoutLink(menuOpen)}>
            <li key={1}>
              <NavLink css={s.linkStyle} to="/sobre" onClick={closeMenu}>
                Sobre
              </NavLink>
            </li>
            <li key={2}>
              <NavLink
                css={s.linkStyle}
                to="https://www.app.dropsiot.com.br"
                onClick={closeMenu}
              >
                Documentação
              </NavLink>
            </li>
            <li key={3}>
              <NavLink
                css={s.linkStyle2}
                to="https://www.app.dropsiot.com.br"
                onClick={closeMenu}
              >
                Dashboard
              </NavLink>
            </li>
          </ul>
        </nav>
        <div css={s.LayoutHeader}>
          <div css={s.LayoutBox}>
            <span>venha conferir nossa</span>
            <h2>Plataforma para gerenciamento de sensores</h2>
            <p>
              trabalhamos na diversidade de sensores, em redes LoRaWAN, levando
              IoT para seu negócio
            </p>
            {/* <div
              css={{
                display: "flex",
                paddingBlock: 24,
                justifyContent: "center",
              }}
            >
              <BNeubrutalism
                type="submit"
                label="Ler mais"
                variant="secondary"
                onClick={() => navigate("/saiba-mais")}
              />
            </div> */}
            <div
              css={{
                display: "flex",
                gap: 12,
                marginTop: 24,
                alignItems: "center",
              }}
            >
              <address>Sigam-nos:</address>
              <a
                href="https://www.linkedin.com/company/dropsiot"
                target="_blank"
                rel="nofollow noreferrer"
                aria-label="Link para rede sociais, Linkedin"
              >
                <img src={InBug} css={s.wrapperIcon} width={32} />
              </a>
              {/* <a
                href=""
                target="_blank"
                rel="nofollow noreferrer"
                aria-label="Link para rede sociais, Instagram"
              >
                <img src={LiBug} width={32} />
              </a> */}
            </div>
          </div>
          <div css={s.LayoutBox}>
            <img src={imagemMain} css={s.wrapperImagem} width={480} />
          </div>
        </div>
      </header>
      <section css={{ marginTop: 24 }}>
        <BlogCarousel2 />
      </section>
      <section css={s.section2}>
        <div>
          <h2 css={s.title}>
            Arquitetura modular para <span css={s.highlight}>LoRaWAN</span>
          </h2>
          <br />
          <p css={s.subtitle}>
            facilidade e menor custo de infraestrutura, com uma tecnologia não
            intrusiva
          </p>
          <div css={s.cardsGrid}>
            <CardFuncoes>Alertas</CardFuncoes>
            <CardFuncoes>Broker MQTT</CardFuncoes>
            <CardFuncoes color="secondary">Infraestrutura</CardFuncoes>
            <CardFuncoes>API</CardFuncoes>
            <CardFuncoes>Gerenciamento de usuários</CardFuncoes>
            <CardFuncoes>Armazenamento dos dados</CardFuncoes>
            <CardFuncoes>Editor de dashboards</CardFuncoes>
          </div>
        </div>
      </section>
      <section css={s.section}>
        <div css={s.sectionContainer}>
          <div css={s.textColumn}>
            <div css={s.headerGroup}>
              <span css={s.kicker}>Projetos</span>
              <h2 css={s.heading}>Planejamento de RF</h2>
            </div>
            <p css={s.subtitle}>
              análise de cenários de implantação, realização de estudos de
              propagação e participação no desenvolvimento de arquiteturas para
              redes IoT baseadas em LoRa.
            </p>
            {/* <div
              css={{
                display: "flex",
                paddingBlock: 24,
                justifyContent: "center",
              }}
            >
              <BNeubrutalism type="submit" label="Ler mais" variant="secondary">
                saiba mais
              </BNeubrutalism>
            </div> */}
          </div>
          <img alt="Imagem responsiva" css={s.responsiveImage} src={ondaRF} />
        </div>
      </section>

      <footer css={s.footer}>
        <div css={s.footerGrid}>
          <div css={s.logoMobileWrapper}>
            <img
              css={s.logoImg}
              width={142}
              height={142}
              src={logodrops}
              alt="Logomarca no topbar"
            />
          </div>

          <div>
            <h4 css={s.footerHeading}>Contato</h4>
            <address css={s.address}>
              <p>
                mgneto26@gmail.com <br />
                Campo Belo - MG / Brasil
              </p>
              <div
                css={{
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  marginTop: 16,
                }}
              >
                <a
                  href="https://www.linkedin.com/company/dropsiot"
                  target="_blank"
                  rel="nofollow noreferrer"
                  aria-label="Link para rede sociais, Linkedin"
                >
                  <img src={InBug} width={32} />
                </a>
                {/* <a
                  href=""
                  target="_blank"
                  rel="nofollow noreferrer"
                  aria-label="Link para rede sociais, Instagram"
                >
                  <img src={LiBug} width={32} />
                </a> */}
              </div>
            </address>
            <div></div>
          </div>

          <div css={s.logoDesktopWrapper}>
            <img
              css={s.logoImg}
              width={142}
              height={142}
              src={logodrops}
              alt="Logomarca no topbar"
            />
          </div>

          <div css={s.purposeColumn}>
            <h4 css={s.footerHeading}>Propósito</h4>
            <p css={s.purposeText}>
              Oferecer experiências relevantes e históricas.
            </p>
            <div css={s.ccWrapper}>
              <a
                href="http://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="license noreferrer"
              >
                <img
                  src={cc}
                  width={80}
                  height={15}
                  alt="Licença Creative Commons"
                  title="CC"
                />
              </a>
            </div>
            <div css={s.spacerDiv} />
          </div>
        </div>

        <div css={s.copyrightBar}>
          <span css={s.copyrightText}>
            © 2027 dropsIoT. Todos os Direitos Reservados
          </span>
        </div>
      </footer>
      <section></section>
    </main>
  );
}
