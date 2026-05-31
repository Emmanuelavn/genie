import "./globals.css";

export const metadata = {
  title: "Éveille le Génie en Ton Enfant — ELYX",
  description:
    "Le guide complet pour booster l'intelligence, la mémoire et la concentration de ton enfant dès le plus jeune âge. Méthodes simples, 100% adaptées à l'Afrique. + Bonus offert : 20 recettes du génie.",
  keywords:
    "éducation enfant, intelligence, mémoire, concentration, parents afrique, génie enfant",
  openGraph: {
    title: "Éveille le Génie en Ton Enfant — ELYX",
    description:
      "Des méthodes simples et puissantes pour booster l'intelligence de ton enfant. + Bonus : 20 recettes du génie.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A1410",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
