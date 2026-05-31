import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    id: string;
    name: string;
    displayName: string;
    colors: {
      body: string;
      surface: string;
      border: string;
      scrollHandle: string;
      scrollHandleHover: string;
      primary: string;
      secondary: string;
      promptDefault: string;
      ascii: string;
      input: string;
      link: string;
      command: string;
      output: string;
      keys: string;
      text: {
        100: string;
        200: string;
        300: string;
      };
    };
  }
}
