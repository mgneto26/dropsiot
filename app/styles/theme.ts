// ou 1024 em 992

export const mq = [480, 768, 992, 1300].map(
  (bp) => `@media(max-width: ${bp}px)`
);
const mqm = [768].map((bp) => `@media(min-width: ${bp}px)`);

const unit = 8;

const widths = {
  largePageWidth: 1600,
  regularPageWidth: 1100,
  textPageWidth: 800,
};

const constantsSystem = {
  largePageWidth: 1600,
  regularPageWidth: 1100,
  textPageWidth: 800,
  widthSidebar: "180px",
  heightTopbar: "37px",
  heightHeader: "68px",
};

const colorsRaw = {
  interface: {
    blue: "#0071B5",
    orange: "#F77F00",
    hotpink: "#FF69B4",
    redBright: "#F43648",
    orangeBright: "#FFBC0A",
    pinkInspiration: "#F09BBE",
    blueVivid: "#03A9F4",
    blueLight: "#48CAE4",
    bluePale: "#CAF0F8",
    blueInspiration: "#0096E1",
  },
  layout: {
    whiteSmoke: "#F5F5F5",
    terra: "#272103",
    white: "#FFFFFF",
    redGrayish: "#E7D1C9",
    orangeGrayish: "#D0B49F",
    redGrayishLight: "#F3E7E4",
    orangeGrayishLight: "#F1E7DD",
    black: "#000000",
  },
  semantic: {
    terraClara: "#9C806B",
    cooper: "#B7410E", //600
    textGrey: "#274159", //700
    textBlackGrey: "#052136", //800
    textBlack: "#252525", //900
    sucess: "#008000",
    warning: "#FFFF47",
    error: "#FF0000",
  },
  gradients: {
    primary:
      "linear-gradient(354.93deg, #F77F00 1.94%, #F5F5F5 49.1%, #0071B5 94.33%)",
    secondary: "linear-gradient(177deg, #F43648 0%, #F5F5F5 50%, #03A9F4 100%)",
  },
};

const breakpoints = {
  xs: 480,
  sm: 768,
  md: 992,
  lg: 1300,
};

export const theme = {
  colors: {
    text: {
      primary: colorsRaw.semantic.textBlack,
      secondary: colorsRaw.semantic.textGrey,
      strong: colorsRaw.semantic.textBlackGrey,
      brown: colorsRaw.semantic.terraClara,
      inverse: colorsRaw.layout.whiteSmoke,
    },
    background: {
      primary: colorsRaw.layout.white,
      secondary: colorsRaw.layout.whiteSmoke,
      muted: colorsRaw.layout.redGrayishLight,
    },
    border: {
      default: colorsRaw.layout.redGrayish,
      muted: colorsRaw.layout.orangeGrayishLight,
      black: colorsRaw.layout.black,
    },
    action: {
      primary: colorsRaw.interface.blue,
      secondary: colorsRaw.interface.orange,
      accent: colorsRaw.interface.blueVivid,
      yellow: colorsRaw.interface.orangeBright,
    },
    feedback: {
      success: colorsRaw.semantic.sucess,
      warning: colorsRaw.semantic.warning,
      error: colorsRaw.semantic.error,
    },
    gradients: {
      primary: colorsRaw.gradients.primary,
      secondary: colorsRaw.gradients.secondary,
    },
  },
  typography: {
    display: {
      padding: 0,
      margin: "0 0 1rem", // +16px
      fontFamily: "Inter",
      fontSize: "3.5rem", // 56px
      lineHeight: 1.1, // 61.1px
      fontWeight: 700, // bold

      "@media (max-width: 768px)": {
        fontSize: "2.2rem", // 32px
        lineHeight: "2.5rem", // 36px
      },
    },
    // 	Título principal da página 36px
    H1: {
      fontFamily: "Lora",
      fontSize: "2.25rem", // 36px
      lineHeight: "2.75rem", // 48px
      fontWeight: 700, // bold
      color: colorsRaw.semantic.textBlack,

      "@media (max-width: 768px)": {
        fontSize: "2rem", // 32px
        lineHeight: "2.25rem", // 36px
      },
    },
    // Título de seção
    H2: {
      fontFamily: "Inter",
      fontSize: "2rem", // 32px
      lineHeight: 1.25, // 40px
      fontWeight: 600, // semibold
      color: colorsRaw.semantic.textBlackGrey,

      "@media (max-width: 768px)": {
        fontSize: "1.625rem", // 26px
      },
    },
    // Subtítulo de seção
    H3: {
      fontFamily: "Inter",
      fontSize: "1.5rem", // 24px
      lineHeight: 1.3, // 31.2px
      fontWeight: 600, // semibold
      color: colorsRaw.semantic.textGrey,

      "@media (max-width: 768px)": {
        fontSize: "1.25rem", // 20px
        lineHeight: "1.2rem", // 19.2px
      },
    },
    // Título de conteúdo ou card
    H4: {
      fontFamily: "Lora",
      fontSize: "1.25rem", // 20px
      lineHeight: 1.3, // 26px
      fontWeight: 600, // semibold
      color: colorsRaw.semantic.textBlack,
    },
    // 	Título secundário
    H5: {
      fontFamily: "Lora",
      fontSize: "1.125rem", // 18px
      lineHeight: 1.125, // 20.25px
      fontWeight: 500, // medium
      color: colorsRaw.semantic.textBlack,
    },
    // 	Título de pequenos blocos
    H6: {
      fontFamily: "Inter",
      fontSize: "1rem", // 16px
      lineHeight: 1.4, // 22.4px
      fontWeight: 700, // bold
      color: colorsRaw.semantic.textBlack,
    },
    subtitle: {
      fontFamily: "Lora",
      fontSize: "1rem", // 16px
      lineHeight: 1.2, // 19.2px
      fontWeight: 500, // medium
      color: colorsRaw.semantic.textGrey,
    },
    comum: {
      fontFamily: "Inter",
      fontSize: "1rem", // 16px
      lineHeight: 1.2, // 19.2px
      fontWeight: 500, // medium
      color: colorsRaw.semantic.textBlack,
    },
    caption: {
      fontFamily: "Inter",
      fontSize: "0.875rem", //14px
      lineHeight: 1.3, // 18.2px
      fontWeight: 600, //semibold
      color: colorsRaw.semantic.textGrey,
    },
    label: {
      padding: 0,
      margin: 0,
      fontFamily: "Inter",
      fontSize: "0.875rem", // 14px
      lineHeight: 1.2, // 16.8px
      fontWeight: 600, // semibold
      color: colorsRaw.semantic.textGrey,
    },
    overline: {
      fontFamily: "Inter",
      fontSize: "0.75rem", // 12px
      letterSpacing: "0.08em", // ??
      fontWeight: 700, // bold
      textTransform: "uppercase",
    },
    bodySmall: {
      padding: 0,
      margin: 0,
      fontFamily: "Lora",
      fontSize: "0.75rem", // 12px
      lineHeight: 1.15, // 13.8px
      fontWeight: 400, // regular
      color: colorsRaw.semantic.textBlackGrey,
    },
    CTA: {
      fontFamily: "Inter",
      fontSize: "1rem", // 16px
      fontWeight: 700, // bold
      textTransform: "uppercase",
    },
  },
  mediaQueries: {
    xs: `@media (max-width: ${breakpoints.xs}px)`,
    sm: `@media (max-width: ${breakpoints.sm}px)`,
    smi: `@media (min-width: ${breakpoints.sm}px)`,
    md: `@media (max-width: ${breakpoints.md}px)`,
    lg: `@media (max-width: ${breakpoints.lg}px)`,
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },
};

// Criamos um tipo baseado no nosso objeto de tema para o TypeScript nos ajudar
export type AppTheme = typeof theme;
