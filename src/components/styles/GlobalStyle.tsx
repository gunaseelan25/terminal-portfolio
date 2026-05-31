import { createGlobalStyle, DefaultTheme } from "styled-components";
import { normalize } from "styled-normalize";

const GlobalStyle = createGlobalStyle<{ theme: DefaultTheme }>`
  ${normalize}
  
  blockquote, dl, dd, h1, h2, h3,
  h4, h5, h6, hr, figure, p, pre {
    margin: 0;
  }

  h1, h2, h3, h4, h5, h6 {
    font-size: inherit;
    font-weight: inherit;
  }

  img, svg, video, canvas, audio, 
  iframe, embed, object {
    display: block;
  }

  *, ::before, ::after {
    box-sizing: border-box;
    border-width: 0;
    border-style: solid;
  }

  html {
    height: 100%;
    overflow: hidden;
  }

  body {
    min-height: 100%;
    padding: 16px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 16px;
    font-weight: 300;
    background-color: ${({ theme }) => theme.colors?.body};
    color: ${({ theme }) => theme.colors?.text[100]};
    transition: background-color 0.4s ease, color 0.4s ease;
  }

  #root {
    min-height: calc(100vh - 32px);
  }

  a {
    color: ${({ theme }) => theme.colors?.link};
    text-decoration: underline;
    text-decoration-style: dotted;
    text-underline-offset: 0.2rem;
    transition: color 0.4s ease, background-color 0.4s ease;
  }

  a:hover {
    background-color: ${({ theme }) => theme.colors?.border};
    color: ${({ theme }) => theme.colors?.body};
  }

  pre {
    margin: 0;
    color: ${({ theme }) => theme.colors?.ascii};
    font-family: 'IBM Plex Mono', monospace;
    line-height: 1.05rem;
    transition: color 0.4s ease;
  }

  /* ===== Custom Scroll Bar ===== */
  /* width */
  ::-webkit-scrollbar {
    width: 15px;
  }
  /* Track */
  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors?.body};
  }
  /* Handle */
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors?.scrollHandle};
  }
  /* Handle on hover */
  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors?.scrollHandleHover};
  }

  input[type=text] {
    background-color: transparent;
    color: ${({ theme }) => theme.colors?.input};
    caret-color: ${({ theme }) => theme.colors?.promptDefault};
    font: inherit;
    padding: 0;
  }
  input[type=text]:focus-visible {
    outline: none;
  }

  .sr-only {
    position: absolute;
    left: -10000px;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  @media (max-width: 600px) {
    body {
      padding: 2px;
      font-size: 11px;
      font-weight: 300;
    }

    #root {
      min-height: calc(100vh - 4px);
    }

    pre {
      line-height: 0.8rem;
    }
  }
`;

export default GlobalStyle;
