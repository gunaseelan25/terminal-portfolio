import React, {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import _ from "lodash";
import Output from "./Output";
import TermInfo from "./TermInfo";
import {
  Bars,
  BarStripe,
  BarTitle,
  CmdNotFound,
  Empty,
  Form,
  Hints,
  Input,
  MobileBr,
  MobileSpan,
  Shell,
  Wrapper,
} from "./styles/Terminal.styled";
import { argTab } from "../utils/funcs";
import { commands as commandList } from "../data/portfolio";
import TypedOutput from "./TypedOutput";

type Command = Array<{
  cmd: string;
  desc: string;
  tab: number;
}>;

export const commands: Command = commandList;

type Term = {
  arg: string[];
  history: string[];
  rerender: boolean;
  index: number;
  clearHistory?: () => void;
};

type HistoryEntry = {
  id: number;
  cmd: string;
};

export const termContext = createContext<Term>({
  arg: [],
  history: [],
  rerender: false,
  index: 0,
});

const Terminal = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextHistoryId = useRef(1);

  const [inputVal, setInputVal] = useState("");
  const [cmdHistory, setCmdHistory] = useState<HistoryEntry[]>([
    { id: nextHistoryId.current++, cmd: "welcome" },
  ]);
  const [rerender, setRerender] = useState(false);
  const [hints, setHints] = useState<string[]>([]);
  const [pointer, setPointer] = useState(-1);

  const historyValues = cmdHistory.map(({ cmd }) => cmd);
  const renderedHistory = cmdHistory
    .map((entry, index) => ({ entry, index }))
    .reverse();

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setRerender(false);
    setInputVal(e.target.value);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submittedCommand = inputVal.trim();
    setCmdHistory(prevHistory => [
      { id: nextHistoryId.current++, cmd: submittedCommand },
      ...prevHistory,
    ]);
    setInputVal("");
    setRerender(true);
    setHints([]);
    setPointer(-1);
  };

  const clearHistory = () => {
    setCmdHistory([]);
    setHints([]);
  };

  const handleShellClick = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (!wrapperRef.current) return;
    wrapperRef.current.scrollTop = wrapperRef.current.scrollHeight;
  }, [cmdHistory.length, hints.length]);

  // Keyboard Press
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setRerender(false);
    const ctrlI = e.ctrlKey && e.key.toLowerCase() === "i";
    const ctrlL = e.ctrlKey && e.key.toLowerCase() === "l";

    if (e.key === "Escape") {
      setInputVal("");
      setHints([]);
    }

    // if Tab or Ctrl + I
    if (e.key === "Tab" || ctrlI) {
      e.preventDefault();
      if (!inputVal) return;

      let hintsCmds: string[] = [];
      commands.forEach(({ cmd }) => {
        if (_.startsWith(cmd, inputVal)) {
          hintsCmds = [...hintsCmds, cmd];
        }
      });

      const returnedHints = argTab(inputVal, setInputVal, setHints, hintsCmds);
      hintsCmds = returnedHints ? [...hintsCmds, ...returnedHints] : hintsCmds;

      // if there are many command to autocomplete
      if (hintsCmds.length > 1) {
        setHints(hintsCmds);
      }
      // if only one command to autocomplete
      else if (hintsCmds.length === 1) {
        const currentCmd = _.split(inputVal, " ");
        setInputVal(
          currentCmd.length !== 1
            ? `${currentCmd[0]} ${currentCmd[1]} ${hintsCmds[0]}`
            : hintsCmds[0]
        );

        setHints([]);
      }
    }

    // if Ctrl + L
    if (ctrlL) {
      clearHistory();
    }

    // Go previous cmd
    if (e.key === "ArrowUp") {
      if (pointer >= historyValues.length) return;

      if (pointer + 1 === historyValues.length) return;

      setInputVal(historyValues[pointer + 1]);
      setPointer(prevState => prevState + 1);
    }

    // Go next cmd
    if (e.key === "ArrowDown") {
      if (pointer < 0) return;

      if (pointer === 0) {
        setInputVal("");
        setPointer(-1);
        return;
      }

      setInputVal(historyValues[pointer - 1]);
      setPointer(prevState => prevState - 1);
    }
  };

  return (
    <Shell data-testid="terminal-shell" onClick={handleShellClick}>
      <Bars aria-hidden="true">
        <BarTitle>WebTerminal</BarTitle>
        <BarStripe size={4} offset={1} />
        <BarStripe size={3} offset={2} />
        <BarStripe size={2} offset={3} />
        <BarStripe size={1} offset={4} />
      </Bars>
      <Wrapper data-testid="terminal-wrapper" ref={wrapperRef}>
        {renderedHistory.map(({ entry, index }) => {
          const commandArray = _.split(_.trim(entry.cmd), " ");
          const validCommand = _.find(commands, { cmd: commandArray[0] });
          const contextValue = {
            arg: _.drop(commandArray),
            history: historyValues,
            rerender,
            index,
            clearHistory,
          };
          return (
            <div key={entry.id}>
              <div>
                <TermInfo />
                <MobileBr />
                <MobileSpan>&#62;</MobileSpan>
                <span data-testid="input-command">{entry.cmd}</span>
              </div>
              {validCommand ? (
                <termContext.Provider value={contextValue}>
                  <Output index={index} cmd={commandArray[0]} />
                </termContext.Provider>
              ) : entry.cmd === "" ? (
                <Empty />
              ) : (
                <CmdNotFound data-testid={`not-found-${index}`}>
                  <TypedOutput
                    lines={[
                      {
                        content: `command not found: ${entry.cmd}`,
                        text: `command not found: ${entry.cmd}`,
                      },
                    ]}
                  />
                </CmdNotFound>
              )}
            </div>
          );
        })}
        {hints.length > 1 && (
          <div>
            {hints.map(hCmd => (
              <Hints key={hCmd}>{hCmd}</Hints>
            ))}
          </div>
        )}
        <Form onSubmit={handleSubmit}>
          <label htmlFor="terminal-input">
            <TermInfo /> <MobileBr />
            <MobileSpan>&#62;</MobileSpan>
          </label>
          <Input
            title="terminal-input"
            type="text"
            id="terminal-input"
            autoComplete="off"
            spellCheck="false"
            autoFocus
            autoCapitalize="off"
            ref={inputRef}
            value={inputVal}
            onKeyDown={handleKeyDown}
            onChange={handleChange}
          />
        </Form>
      </Wrapper>
    </Shell>
  );
};

export default Terminal;
