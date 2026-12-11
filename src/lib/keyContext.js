import { createContext, useContext } from "react";

// Shares the visitor's key state (Claude mode) between the header and the brief page
export const KeyContext = createContext({ apiKey: "", setApiKey: () => {}, claudeOn: false, setClaudeOn: () => {}, openPanel: () => {} });
export const useKeyState = () => useContext(KeyContext);
