import { useCallback, useEffect, useState } from "react";
import themes from "../components/styles/themes";
import { setToLS, getFromLS } from "../utils/storage";
import { DefaultTheme } from "styled-components";

export const useTheme = () => {
  const [theme, setTheme] = useState<DefaultTheme>(themes.cyberpunk);
  const [themeLoaded, setThemeLoaded] = useState(false);

  const setMode = useCallback((mode: DefaultTheme) => {
    setToLS("terminal-portfolio-theme", mode.name);
    setTheme(mode);
  }, []);

  useEffect(() => {
    const localThemeName = getFromLS("terminal-portfolio-theme");
    const savedTheme = localThemeName ? themes[localThemeName] : undefined;
    setTheme(savedTheme ?? themes.cyberpunk);
    setThemeLoaded(true);
  }, []);

  return { theme, themeLoaded, setMode };
};
