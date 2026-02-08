import { createContext } from "react";
import type { CategoriaIMC } from "../models/imc";

export type IMCContextType = {
  peso: number;
  altura: number;
  imc: number;
  categoria: CategoriaIMC;

  subirPeso: () => void;
  bajarPeso: () => void;
  subirAltura: () => void;
  bajarAltura: () => void;
};

export const IMCContext = createContext<IMCContextType>({
  peso: 70,
  altura: 1.7,
  imc: 0,
  categoria: "Peso normal",

  subirPeso: () => {},
  bajarPeso: () => {},
  subirAltura: () => {},
  bajarAltura: () => {},
});
