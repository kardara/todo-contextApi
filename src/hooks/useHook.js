import { useContext } from "react";
import { ThemeContext } from "../context/context";

export const useHook = () => useContext(ThemeContext);
