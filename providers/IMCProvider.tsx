import React from "react";
import { IMCContext } from "../context/IMCContext";
import type { CategoriaIMC } from "../models/imc";

type Props = { children: React.ReactNode };

function calcularCategoria(imc: number): CategoriaIMC {
  if (imc < 18.5) return "Bajo peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  return "Obesidad";
}

function redondear2(n: number): number {
  return Math.round(n * 100) / 100;
}

export default function IMCProvider({ children }: Props) {
  const [peso, setPeso] = React.useState<number>(70);
  const [altura, setAltura] = React.useState<number>(1.7);

  const [imc, setImc] = React.useState<number>(0);
  const [categoria, setCategoria] = React.useState<CategoriaIMC>("Peso normal");

  React.useEffect(() => {
    if (altura <= 0) {
      setImc(0);
      setCategoria("Bajo peso");
      return;
    }

    const valor = peso / (altura * altura);
    const imcRedondeado = redondear2(valor);

    setImc(imcRedondeado);
    setCategoria(calcularCategoria(imcRedondeado));
  }, [peso, altura]);

  function subirPeso() {
    setPeso((prev) => prev + 1);
  }

  function bajarPeso() {
    setPeso((prev) => (prev > 1 ? prev - 1 : 1));
  }

  function subirAltura() {
    setAltura((prev) => redondear2(prev + 0.01));
  }

  function bajarAltura() {
    setAltura((prev) => {
      const nueva = prev - 0.01;
      return redondear2(nueva > 0.5 ? nueva : 0.5);
    });
  }

  return (
    <IMCContext.Provider
      value={{
        peso,
        altura,
        imc,
        categoria,
        subirPeso,
        bajarPeso,
        subirAltura,
        bajarAltura,
      }}
    >
      {children}
    </IMCContext.Provider>
  );
}

export function useIMC() {
  return React.useContext(IMCContext);
}
