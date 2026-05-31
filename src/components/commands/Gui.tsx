import { useContext, useEffect } from "react";
import _ from "lodash";
import { termContext } from "../Terminal";
import { profile } from "../../data/portfolio";

const Gui: React.FC = () => {
  const { history, index, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentInput = history[0] ?? "";

  /* ===== check current command makes redirect ===== */
  useEffect(() => {
    const currentCommand = _.split(currentInput, " ");
    if (index === 0 && rerender && currentCommand[0] === "gui") {
      window.open(profile.guiUrl, "_blank");
    }
  }, [currentInput, index, rerender]);

  return <span></span>;
};

export default Gui;
