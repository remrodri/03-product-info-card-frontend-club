import React from "react";
import headPhonePink from "../../assets/headphone-pink.png";
import headphoneBlack from "../../assets/headphone-black.png";
import headphoneWhite from "../../assets/headphone-white.png";
import MyVersionComponent from "./MyVersionComponent";

export type Variant = "pink" | "black" | "white";

export type VariantConfig = {
  image: string;
  gradient: string;
  dotBg: string;
  dotBorder?: string;
};

const VARIANTS: Record<Variant, VariantConfig> = {
  pink: {
    image: headPhonePink,
    gradient:
      "radial-gradient(circle, rgba(254,190,206,1) 0%, rgba(240,77,120,1) 100%)",
    dotBg: "#F2ACBF",
  },
  black: {
    image: headphoneBlack,
    gradient:
      "radial-gradient(circle, rgba(90,90,100,1) 0%, rgba(15,15,20,1) 100%)",
    dotBg: "#111",
  },
  white: {
    image: headphoneWhite,
    gradient:
      "radial-gradient(circle, rgba(250,250,255,1) 0%, rgba(210,220,245,1) 100%)",
    dotBg: "#fff",
    dotBorder: "1px solid #F2ACBF",
  },
};

type Phase = "idle" | "exit" | "enter";

/**
 * Lógica:
 * - selectedVariant: el que el usuario eligió (para UI del botón)
 * - displayVariant: el que se muestra actualmente (se actualiza después del "exit")
 * - phase: controla transform/opacity para animación
 */
const MyVersionComponentContainer: React.FC = () => {
  const [selectedVariant, setSelectedVariant] = React.useState<Variant>("pink");
  const [displayVariant, setDisplayVariant] = React.useState<Variant>("pink");
  const [phase, setPhase] = React.useState<Phase>("idle");

  const exitTimer = React.useRef<number | null>(null);
  const enterTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (exitTimer.current) window.clearTimeout(exitTimer.current);
      if (enterTimer.current) window.clearTimeout(enterTimer.current);
    };
  }, []);

  const handleVariantChange = (next: Variant) => {
    if (next === selectedVariant) return;

    // 1) UI seleccionada al instante
    setSelectedVariant(next);

    // limpiar timers previos
    if (exitTimer.current) window.clearTimeout(exitTimer.current);
    if (enterTimer.current) window.clearTimeout(enterTimer.current);

    // 2) fase salida: gradiente baja + imagen sube + fade out
    setPhase("exit");

    // 3) después de la salida, cambiamos contenido y preparamos entrada
    exitTimer.current = window.setTimeout(() => {
      setDisplayVariant(next);

      // fase enter: arrancamos desde offsets opuestos (para que al volver a idle:
      // gradiente se mueva hacia abajo, imagen hacia arriba)
      setPhase("enter");

      // 4) siguiente tick: entrar a "idle" => transiciona a transform 0 y opacity 1
      enterTimer.current = window.setTimeout(() => {
        setPhase("idle");
      }, 20);
    }, 200); // duración del exit
  };

  return (
    <MyVersionComponent
      selectedVariant={selectedVariant}
      displayVariant={displayVariant}
      phase={phase}
      allConfigs={VARIANTS}
      onVariantChange={handleVariantChange}
    />
  );
};

export default MyVersionComponentContainer;
