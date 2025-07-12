import { useContext } from "react";
import { DarkModeContext } from "../contexts/dark-mode/dark-mode-context";

export default function useDarkMode() {
  const context = useContext(DarkModeContext);

  if (!context) {
    throw new Error("useDarkMode 사용 불가");
  }

  return context;
}
