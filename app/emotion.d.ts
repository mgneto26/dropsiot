// Para que o seu editor autocomplete propriedades como props
// theme.colors.primary perfeitamente, crie um arquivo declarativo
// na raiz do seu projeto app/

import "@emotion/react";
import { AppTheme } from "./styles/theme";

declare module "@emotion/react" {
  export interface Theme extends AppTheme {}
}
