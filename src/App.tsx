import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DefaultTheme, ThemeProvider } from "styled-components";
import { useTheme } from "./hooks/useTheme";
import GlobalStyle from "./components/styles/GlobalStyle";
import Terminal from "./components/Terminal";
import themes from "./components/styles/themes";
import { profile } from "./data/portfolio";

type ThemeContextValue = {
  theme: DefaultTheme;
  switchTheme: (switchTheme: DefaultTheme) => void;
  cycleTheme: () => DefaultTheme;
};

export const themeContext = createContext<ThemeContextValue | null>(null);

function App() {
  // themes
  const { theme, themeLoaded, setMode } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(theme);

  // Disable browser's default behavior
  // to prevent the page go up when Up Arrow is pressed
  useEffect(() => {
    window.addEventListener(
      "keydown",
      e => {
        ["ArrowUp", "ArrowDown"].indexOf(e.code) > -1 && e.preventDefault();
      },
      false
    );
  }, []);

  useEffect(() => {
    setSelectedTheme(theme);
  }, [theme, themeLoaded]);

  // Update meta tag colors when switching themes
  useEffect(() => {
    const themeColor = theme.colors?.body;

    const metaThemeColor = document.querySelector("meta[name='theme-color']");
    const maskIcon = document.querySelector("link[rel='mask-icon']");
    const metaMsTileColor = document.querySelector(
      "meta[name='msapplication-TileColor']"
    );

    metaThemeColor && metaThemeColor.setAttribute("content", themeColor);
    metaMsTileColor && metaMsTileColor.setAttribute("content", themeColor);
    maskIcon && maskIcon.setAttribute("color", themeColor);
  }, [selectedTheme]);

  const themeSwitcher = useCallback(
    (switchTheme: DefaultTheme) => {
      setSelectedTheme(switchTheme);
      setMode(switchTheme);
    },
    [setMode]
  );

  const themeController = useMemo<ThemeContextValue>(() => {
    const themeNames = Object.keys(themes);
    const currentIndex = themeNames.indexOf(selectedTheme.name);

    return {
      theme: selectedTheme,
      switchTheme: themeSwitcher,
      cycleTheme: () => {
        const nextTheme =
          themes[themeNames[(currentIndex + 1) % themeNames.length]];
        themeSwitcher(nextTheme);
        return nextTheme;
      },
    };
  }, [selectedTheme, themeSwitcher]);

  return (
    <>
      <h1 className="sr-only" aria-label={`${profile.name} Terminal Portfolio`}>
        {profile.name} Terminal Portfolio
      </h1>
      {themeLoaded && (
        <ThemeProvider theme={selectedTheme}>
          <GlobalStyle />
          <themeContext.Provider value={themeController}>
            <Terminal />
          </themeContext.Provider>
        </ThemeProvider>
      )}
    </>
  );
}

export default App;
