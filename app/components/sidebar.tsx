import { type Dispatch } from "react";
import { css } from "@emotion/react";
import { Lightbulb, User, Workflow } from "lucide-react";
import { NavLink } from "react-router"; // Trocado Link por NavLink
import type { AppTheme } from "../styles/theme";

export type MyComponentProps = {
  myProps: boolean;
  setMyProps: Dispatch<React.SetStateAction<boolean>>;
};

const s = {
  SidebarContainer: (theme: AppTheme) =>
    css({
      position: "fixed",
      top: 0,
      left: 0,
      width: 180,
      height: "100dvh",
      boxSizing: "border-box",
      overflowY: "auto",
      background: theme.colors.action.primary,
      zIndex: 1200,

      transition: "transform 0.3s ease",

      "&.opened": {
        transform: "translateX(0)",
      },

      "&.closed": {
        transform: "translateX(-100%)",
      },
    }),
  SidebarHeader: (theme: AppTheme) =>
    css({
      height: 70,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 8px",
      span: {
        fontSize: 14,
        color: theme.colors.text.inverse,
        fontWeight: 600,
        whiteSpace: "nowrap",
      },
    }),
  // O estilo agora é aplicado DIRETAMENTE no NavLink (tag <a>) de forma limpa
  SidebarNavItem: (theme: AppTheme) =>
    css({
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "18px 24px",
      textDecoration: "none",
      transition: "all 200ms",
      backgroundColor: "transparent",

      span: {
        fontWeight: 600,
        color: theme.colors.text.inverse,
      },

      // Quando a URL do navegador bater com o link, o React Router bota a classe .active
      "&.active": {
        backgroundColor: theme.colors.action.accent,
      },

      "&:hover": {
        backgroundColor: "rgba(255, 255, 255, 0.1)",
      },
    }),
  ListContainer: css({
    display: "flex",
    flexDirection: "row",
    gap: 42,
    listStyle: "none",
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
};

export const Sidebar = ({ myProps, setMyProps }: MyComponentProps) => {
  const visibility = myProps ? "opened" : "closed";

  const menuItems = [
    {
      id: 1,
      label: "Sobre",
      path: `/sobre`,
      icon: Workflow,
    },
    {
      id: 2,
      label: "Documentação",
      path: "https://www.app.dropsiot.com.br",
      icon: Lightbulb,
    },
    {
      id: 3,
      label: "Dashboard",
      path: "https://www.app.dropsiot.com.br",
      icon: User,
    },
  ];

  // A função agora serve APENAS para fechar o menu em telas menores (Mobile)
  const handleNavigation = (): void => {
    if (window.innerWidth < 813) {
      setMyProps(false);
    }
  };

  return (
    <aside className={visibility} css={s.SidebarContainer}>
      <nav>
        <ul css={s.ListContainer}>
          {menuItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                onClick={handleNavigation}
                css={s.linkStyle}
                // O end=false permite que sub-rotas como /system/posts/seu-post mantenham o botão Posts aceso!
                end={false}
              >
                <item.icon color="#e50808" size={22} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
