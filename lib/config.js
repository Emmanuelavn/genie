// ═══════════════════════════════════════════════════════════════
//  ⚙️  CONFIGURATION ELYX — MODIFIE UNIQUEMENT CE FICHIER
// ═══════════════════════════════════════════════════════════════

export const CONFIG = {
  // 🔗 REMPLACE ce lien par ton vrai lien de paiement Chariow / MyMaketou
  CHECKOUT_URL: "#CHECKOUT_URL_A_REMPLACER",

  // 📱 Numéro WhatsApp (format international, sans + ni espaces)
  WHATSAPP_NUMBER: "2290148065585",

  // 💬 Message pré-rempli pour WhatsApp
  WHATSAPP_MESSAGE:
    "Bonjour ELYX 👋 J'ai une question sur l'ebook « Éveille le Génie en Ton Enfant ».",

  // 💰 Prix
  PRICE: "3 500",
  CURRENCY: "FCFA",
  OLD_PRICE: "12 000",

  // 🏪 Boutique
  STORE_NAME: "ELYX",
};

export const WHATSAPP_LINK = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
  CONFIG.WHATSAPP_MESSAGE
)}`;
