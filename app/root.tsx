import { css, Global, ThemeProvider } from "@emotion/react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import { theme } from "./styles/theme";

export const links: Route.LinksFunction = () => [
  { rel: "manifest", href: "/manifest.json" },
];

export const globalStyles = css`
  @font-face {
    font-family: "Lora";
    src: url("/fonts/Lora-VariableFont_wght.ttf") format("truetype");
    font-weight: 400 700;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Lora";
    src: url("/fonts/Lora-Italic-VariableFont_wght.ttf") format("truetype");
    font-weight: 400 700;
    font-style: italic;
    font-display: swap;
  }
  @font-face {
    font-family: "Inter";
    src: url("/fonts/Inter-VariableFont_opsz,wght.ttf") format("truetype");
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    font-family: "Inter", sans-serif;
  }

  body {
    margin: 0;
    padding: 0;
    background-color: #F5F5F5;
    color: ${theme.colors.text.primary};
    font-family: inherit;
    font-size: 1rem; // 16px
    line-height: 1.6; // 25.6px
    font-weight: 400; // regular
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0;
    padding: 0;
  }

  // 	Texto principal
  p {
    margin: 0;
    padding: 0,
    font-family: "Lora";
    font-size: 1.125rem; // 18px
    line-height: 1.3; // 23.4px
    font-weight: 500; // medium
    color: ${theme.colors.text.primary};
  }

  // Direitos autorais, avisos legais ou observações laterais
  small {
    font-family: "Inter";
    font-size: 0.875rem; //14px
  }

  a {
    color: ${theme.colors.action.primary};
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: ${theme.colors.action.secondary};
    }
  }
`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <Global styles={globalStyles} />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Global styles={globalStyles} />
      <Outlet />
    </ThemeProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "Ocorreu um erro inesperado.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Erro";
    details =
      error.status === 404
        ? "A página solicitada não foi encontrada."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main
      css={css`
        padding: 4rem 1.5rem;
        max-width: 64rem;
        margin: 0 auto;
      `}
    >
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre
          css={css`
            width: 100%;
            padding: 1rem;
            overflow-x: auto;
            background: #f4f4f5;
            margin-top: 1rem;
          `}
        >
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
