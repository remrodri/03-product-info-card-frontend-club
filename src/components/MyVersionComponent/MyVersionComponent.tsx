import React from "react";
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardMedia,
  Chip,
  Divider,
  Typography,
} from "@mui/material";
import type { Variant, VariantConfig } from "./MyVersionComponentContainer";

type Phase = "idle" | "exit" | "enter";

type Props = {
  selectedVariant: Variant; // para resaltar botón
  displayVariant: Variant; // para mostrar imagen/gradiente con delay
  phase: Phase;
  allConfigs: Record<Variant, VariantConfig>;
  onVariantChange: (v: Variant) => void;
};

const MyVersionComponent: React.FC<Props> = ({
  selectedVariant,
  displayVariant,
  phase,
  allConfigs,
  onVariantChange,
}) => {
  const cfg = allConfigs[displayVariant];
  const variants = Object.keys(allConfigs) as Variant[];

  // Animación por CSS transitions (transform + opacity) [1](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions/Using)[2](https://www.w3schools.com/css/css3_transitions.asp)
  // gradiente baja (exit) y entra moviéndose hacia abajo (enter->idle)
  const gradientTransform =
    phase === "exit"
      ? "translateY(26px)" // baja al salir
      : phase === "enter"
        ? "translateY(-26px)" // empieza arriba para bajar al entrar
        : "translateY(0px)";

  // imagen sube (exit) y entra moviéndose hacia arriba (enter->idle)
  const imageTransform =
    phase === "exit"
      ? "translateY(-26px) translateX(-20%)" // sube al salir
      : phase === "enter"
        ? "translateY(26px) translateX(-20%)" // empieza abajo para subir al entrar
        : "translateY(0px) translateX(-20%)";

  const layerOpacity = phase === "idle" ? 1 : 0;

  return (
    <Card
      sx={{
        width: "757px",
        height: "531px",
        backgroundColor: "#fff",
        borderRadius: "10px",
        display: "flex",
        fontFamily: "'Poppins', sans-serif",
        boxShadow: "20px 20px 10px rgba(113, 159, 185, 0.1)",
      }}
    >
      {/* LADO IZQUIERDO */}
      <Box
        sx={{
          width: "30rem",
          height: "531px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Escena */}
        <Box
          sx={{
            height: "100%",
            width: "100%",
            position: "relative",
          }}
        >
          {/* BOX GRADIENTE */}
          <Box
            sx={{
              width: "10em",
              height: "23rem",
              background: cfg.gradient,

              position: "absolute",
              right: 0,
              top: "4rem",
              zIndex: 1,
              overflow: "hidden",
              borderRadius: "10px",
              boxShadow: "20px 20px 10px rgba(19, 26, 31, 0.18)",

              // 👇 animación
              transform: gradientTransform,
              opacity: layerOpacity,
              transition: "transform 320ms ease, opacity 200ms ease",
              willChange: "transform, opacity",
            }}
          />

          {/* IMAGEN */}
          <CardMedia
            component="img"
            image={cfg.image}
            alt={`headphone-${displayVariant}`}
            sx={{
              width: "15rem",
              height: "15rem",
              position: "absolute",
              right: 0,
              top: "8.5rem",
              zIndex: 2,
              pointerEvents: "none",

              // 👇 animación (sube/baja)
              transform: imageTransform,
              opacity: layerOpacity,
              transition: "transform 320ms ease, opacity 200ms ease",
              willChange: "transform, opacity",
              filter: "drop-shadow(0 18px 18px rgba(0,0,0,0.18))",
            }}
          />
        </Box>

        {/* Selector colores */}
        <ButtonGroup
          sx={{
            height: "60px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "1rem",
          }}
        >
          {variants.map((v) => {
            const isActive = selectedVariant === v;
            const vcfg = allConfigs[v];

            return (
              <Button
                key={v}
                onClick={() => onVariantChange(v)}
                sx={{
                  minWidth: 0,
                  height: "30px",
                  width: "30px",
                  borderRadius: "50%",
                  bgcolor: vcfg.dotBg,
                  border: vcfg.dotBorder ?? "none",
                  p: 0,

                  boxShadow: isActive
                    ? "0 0 0 4px rgba(25,24,71,0.15)"
                    : "none",
                  transform: isActive ? "scale(1.06)" : "scale(1)",
                  transition: "transform 200ms ease, box-shadow 200ms ease",
                  "&:hover": {
                    bgcolor: vcfg.dotBg,
                    filter: "brightness(0.98)",
                  },
                }}
              />
            );
          })}
        </ButtonGroup>
      </Box>

      {/* LADO DERECHO */}
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: "2.5rem",
          gap: "1.2rem",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Chip
            label="Free shipping"
            sx={{
              height: "24px",
              px: "0.5rem",
              backgroundColor: "rgb(25, 24, 71)",
              color: "#fff",
              borderRadius: "50px",
              fontSize: "12px",
              fontWeight: 500,
            }}
          />
        </Box>

        {/* Title */}
        <Typography
          sx={{
            fontSize: "26px",
            lineHeight: 1.2,
            color: "rgb(25, 24, 71)",
            fontWeight: 700,
            maxWidth: "26rem",
          }}
        >
          Razer Kraken Kitty
          <Box component="span" sx={{ fontWeight: 500 }}>
            {" "}
            Gaming Headset
          </Box>
        </Typography>

        {/* Divider */}
        <Divider sx={{ width: "26rem", opacity: 0.6 }} />

        {/* Product info */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          <Typography
            sx={{
              fontSize: "12px",
              letterSpacing: "0.08em",
              fontWeight: 600,
              color: "rgb(25, 24, 71)",
            }}
          >
            PRODUCT INFO
          </Typography>

          <Typography
            sx={{
              color: "rgba(95,95,110,1)",
              fontSize: "14px",
              lineHeight: 1.6,
              maxWidth: "26rem",
            }}
          >
            Premium wired gaming headset with iconic RGB lighting, crystal‑clear
            audio, and ultra‑soft cushions designed for long gaming sessions.
          </Typography>
        </Box>

        {/* Price section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "baseline",
            gap: "1rem",
            mt: "0.5rem",
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              color: "rgba(120,120,140,1)",
              textDecoration: "line-through",
            }}
          >
            $1,599
          </Typography>

          <Typography
            sx={{
              fontSize: "36px",
              fontWeight: 800,
              color: "rgb(25, 24, 71)",
              letterSpacing: "-0.02em",
            }}
          >
            $799
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: "12px",
            color: "rgba(95,95,110,1)",
          }}
        >
          Offer valid until April 3 or while stock lasts.
        </Typography>

        {/* CTA buttons */}
        <Box
          sx={{
            display: "flex",
            gap: "1rem",
            mt: "1rem",
          }}
        >
          <Button
            sx={{
              flex: 1,
              height: "3rem",
              backgroundColor: "rgb(71, 135, 233)",
              color: "#fff",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "0 10px 20px rgba(71,135,233,0.25)",
              "&:hover": {
                backgroundColor: "rgb(60,120,215)",
              },
            }}
          >
            Add to cart
          </Button>

          <Button
            sx={{
              flex: 1,
              height: "3rem",
              backgroundColor: "rgba(240, 37, 37, 1)",
              color: "#fff",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "rgba(220,30,30,1)",
              },
            }}
          >
            Wishlist
          </Button>
        </Box>
      </Box>
    </Card>
  );
};

export default MyVersionComponent;
