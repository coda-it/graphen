import { createContext } from "react";

const ValidationContext = createContext<string | undefined>(undefined);

export default ValidationContext;
