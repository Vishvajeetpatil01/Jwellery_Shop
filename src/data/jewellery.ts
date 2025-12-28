// ============================================
// DATA INTERFACES
// ============================================

export interface JewelleryItem {
  id: string;
  name: string;
  weight: string;
  image: string;
  description: string;
  price?: string;
  metalPurity?: string;
  productCategory?: string;
  productType?: string;
  certification?: string;
  // Visibility flags: when true, the corresponding detail will be hidden on public pages
  hidePurity?: boolean;
  hideCategory?: boolean;
  hideType?: boolean;
  hideCertification?: boolean;
  // Arbitrary custom sections stored as key -> value (shown on product pages)
  customSections?: Record<string, string>;
}

export interface CategoryData {
  rings: JewelleryItem[];
  necklaces: JewelleryItem[];
  earrings: JewelleryItem[];
  bangles: JewelleryItem[];
  bracelets: JewelleryItem[];
  anklets: JewelleryItem[];
  chains: JewelleryItem[];
  pendants: JewelleryItem[];
  nosejewelry: JewelleryItem[];
  mangalsutra: JewelleryItem[];
  other: JewelleryItem[];
}

export interface JewelleryData {
  gold: CategoryData;
  silver: CategoryData;
}

// ============================================
// NESTED JEWELLERY DATA STRUCTURE
// Flow: Metal Type → Category → Items
// ============================================

import supabase from "@/lib/supabase";

export const jewelleryData: JewelleryData = {
  // ==================== GOLD ====================
  gold: {
    // ----- RINGS -----
    rings: [
      {
        id: "GOLD-R-101",
        name: "Classic Gold Band Ring",
        weight: "5g",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600",
        description: "Timeless gold band ring with smooth polished finish, perfect for everyday elegance."
      },
      {
        id: "GOLD-R-102",
        name: "Heritage Gold Ring",
        weight: "8g",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600",
        description: "Classic gold ring with traditional patterns, perfect for engagements and daily wear."
      },
      {
        id: "GOLD-R-103",
        name: "Diamond Studded Gold Ring",
        weight: "6g",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
        description: "Elegant gold ring adorned with sparkling diamonds, perfect for special occasions."
      },
      {
        id: "GOLD-R-104",
        name: "Floral Gold Ring",
        weight: "7g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Beautiful floral design gold ring with intricate detailing, symbolizing nature's beauty."
      },
      {
        id: "GOLD-R-105",
        name: "Modern Gold Statement Ring",
        weight: "10g",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600",
        description: "Contemporary bold gold ring with unique geometric design, making a fashion statement."
      }
    ],

    // ----- NECKLACES -----
    necklaces: [
      {
        id: "GOLD-N-101",
        name: "Royal Gold Necklace",
        weight: "25g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Traditional handcrafted gold necklace with intricate floral patterns, perfect for weddings."
      },
      {
        id: "GOLD-N-102",
        name: "Bridal Gold Choker",
        weight: "55g",
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600",
        description: "Stunning bridal choker with kundan work and pearl drops, a masterpiece for your wedding day."
      },
      {
        id: "GOLD-N-103",
        name: "Gold Chain Necklace",
        weight: "15g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Simple and elegant gold chain necklace, versatile for daily wear or layering."
      },
      {
        id: "GOLD-N-104",
        name: "Antique Gold Long Necklace",
        weight: "45g",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
        description: "Traditional long gold necklace with antique finish and temple designs."
      },
      {
        id: "GOLD-N-105",
        name: "Gold Pendant Necklace",
        weight: "12g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Delicate gold necklace with decorative pendant, perfect for contemporary style."
      }
    ],

    // ----- EARRINGS -----
    earrings: [
      {
        id: "GOLD-E-101",
        name: "Temple Gold Earrings",
        weight: "12g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Exquisite temple-style gold earrings featuring divine motifs and precious stonework."
      },
      {
        id: "GOLD-E-102",
        name: "Gold Jhumka Earrings",
        weight: "18g",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600",
        description: "Traditional gold jhumka earrings with pearl drops and intricate detailing."
      },
      {
        id: "GOLD-E-103",
        name: "Gold Stud Earrings",
        weight: "4g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Simple gold stud earrings with diamond accents, perfect for everyday wear."
      },
      {
        id: "GOLD-E-104",
        name: "Gold Hoop Earrings",
        weight: "8g",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600",
        description: "Classic gold hoop earrings with modern twist, versatile and stylish."
      },
      {
        id: "GOLD-E-105",
        name: "Gold Chandbali Earrings",
        weight: "15g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Crescent-shaped gold earrings with traditional Indian craftsmanship."
      }
    ],

    // ----- BANGLES -----
    bangles: [
      {
        id: "GOLD-B-101",
        name: "Elegant Gold Bangles Set",
        weight: "40g",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
        description: "Set of 4 delicate gold bangles with traditional designs, symbolizing grace and elegance."
      },
      {
        id: "GOLD-B-104",
        name: "Antique Gold Bangles",
        weight: "50g",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
        description: "Traditional antique finish gold bangles with temple motifs and stone work."
      },
      {
        id: "GOLD-B-106",
        name: "Designer Gold Bangles",
        weight: "35g",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
        description: "Modern designer gold bangles with contemporary patterns."
      }
    ],

    // ----- BRACELETS -----
    bracelets: [
      {
        id: "GOLD-BR-102",
        name: "Gold Kada Bracelet",
        weight: "35g",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
        description: "Bold gold kada bracelet with carved patterns, perfect for making a statement."
      },
      {
        id: "GOLD-BR-103",
        name: "Gold Chain Bracelet",
        weight: "12g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Delicate gold chain bracelet with adjustable clasp, ideal for layering."
      },
      {
        id: "GOLD-BR-105",
        name: "Gold Charm Bracelet",
        weight: "18g",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
        description: "Trendy gold bracelet with hanging charms, adds personality to any outfit."
      }
    ],

    // ----- ANKLETS (PAYAL) -----
    anklets: [
      {
        id: "GOLD-A-103",
        name: "Gold Anklet Pair",
        weight: "18g",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
        description: "Traditional gold anklet with delicate bells, symbolizing femininity and grace."
      },
      {
        id: "GOLD-A-104",
        name: "Designer Gold Payal",
        weight: "22g",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
        description: "Modern gold anklet with contemporary design and comfortable fit."
      }
    ],

    // ----- CHAINS -----
    chains: [
      {
        id: "GOLD-C-101",
        name: "Gold Rope Chain",
        weight: "20g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Classic gold rope chain, durable and stylish for everyday wear."
      },
      {
        id: "GOLD-C-102",
        name: "Gold Box Chain",
        weight: "15g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Sleek gold box chain with modern aesthetic and strong links."
      },
      {
        id: "GOLD-C-103",
        name: "Gold Cable Chain",
        weight: "18g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Traditional gold cable chain, perfect for adding pendants."
      }
    ],

    // ----- PENDANTS -----
    pendants: [
      {
        id: "GOLD-P-101",
        name: "Gold Om Pendant",
        weight: "5g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Sacred Om symbol gold pendant, spiritual and elegant."
      },
      {
        id: "GOLD-P-102",
        name: "Gold Heart Pendant",
        weight: "4g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Romantic heart-shaped gold pendant with diamond accent."
      },
      {
        id: "GOLD-P-103",
        name: "Gold Locket Pendant",
        weight: "8g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Traditional gold locket pendant that opens to hold photos."
      }
    ],

    // ----- NOSE JEWELRY -----
    nosejewelry: [
      {
        id: "GOLD-NJ-102",
        name: "Gold Nose Ring",
        weight: "2g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Elegant gold nose ring with traditional design, adds grace to any look."
      },
      {
        id: "GOLD-NJ-103",
        name: "Gold Nose Stud",
        weight: "1g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Delicate gold nose stud with diamond, subtle elegance."
      }
    ],

    // ----- MANGALSUTRA -----
    mangalsutra: [
      {
        id: "GOLD-M-101",
        name: "Traditional Gold Mangalsutra",
        weight: "30g",
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600",
        description: "Classic black beads mangalsutra with gold pendant, symbol of marriage."
      },
      {
        id: "GOLD-M-102",
        name: "Modern Gold Mangalsutra",
        weight: "25g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Contemporary mangalsutra design with diamond accents for modern brides."
      },
      {
        id: "GOLD-M-103",
        name: "Designer Gold Mangalsutra",
        weight: "28g",
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600",
        description: "Unique designer mangalsutra combining tradition with fashion."
      }
    ],

    // ----- OTHER -----
    other: [
      {
        id: "GOLD-O-101",
        name: "Gold Maang Tikka",
        weight: "15g",
        image: "https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?w=600",
        description: "Beautiful gold maang tikka with kundan stones, perfect for traditional ceremonies."
      },
      {
        id: "GOLD-O-105",
        name: "Gold Waist Belt",
        weight: "60g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Traditional gold waist belt with intricate work, bridal jewelry essential."
      }
    ]
  },

  // ==================== SILVER ====================
  silver: {
    // ----- RINGS -----
    rings: [
      {
        id: "SIL-R-201",
        name: "Sterling Silver Ring",
        weight: "6g",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600",
        description: "Elegant sterling silver ring with minimalist design, perfect for everyday sophistication."
      },
      {
        id: "SIL-R-202",
        name: "Oxidized Silver Ring",
        weight: "7g",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600",
        description: "Vintage oxidized silver ring with tribal patterns, bohemian style."
      },
      {
        id: "SIL-R-203",
        name: "Silver Stone Ring",
        weight: "8g",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600",
        description: "Beautiful silver ring with semi-precious stone, adding a pop of color."
      },
      {
        id: "SIL-R-204",
        name: "Silver Band Ring Set",
        weight: "10g",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600",
        description: "Set of 3 stackable silver band rings, perfect for mixing and matching."
      },
      {
        id: "SIL-R-205",
        name: "Silver Filigree Ring",
        weight: "5g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Intricate filigree work silver ring showcasing artisan craftsmanship."
      }
    ],

    // ----- NECKLACES -----
    necklaces: [
      {
        id: "SIL-N-201",
        name: "Silver Filigree Necklace",
        weight: "30g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Delicate silver filigree necklace showcasing exceptional craftsmanship and timeless beauty."
      },
      {
        id: "SIL-N-202",
        name: "Silver Chain Necklace",
        weight: "20g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Simple and elegant silver chain necklace, perfect for everyday wear."
      },
      {
        id: "SIL-N-203",
        name: "Oxidized Silver Necklace",
        weight: "35g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Traditional oxidized silver necklace with tribal designs and turquoise accents."
      },
      {
        id: "SIL-N-204",
        name: "Silver Pendant Necklace",
        weight: "15g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Modern silver pendant necklace with geometric design, contemporary style."
      },
      {
        id: "SIL-N-205",
        name: "Silver Choker Necklace",
        weight: "25g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Trendy silver choker with intricate patterns, perfect for modern outfits."
      }
    ],

    // ----- EARRINGS -----
    earrings: [
      {
        id: "SIL-E-201",
        name: "Silver Moon Earrings",
        weight: "10g",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600",
        description: "Contemporary silver earrings with crescent moon design, blending tradition with modern aesthetics."
      },
      {
        id: "SIL-E-202",
        name: "Silver Jhumka Earrings",
        weight: "14g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Traditional silver jhumka earrings with oxidized finish and pearl drops."
      },
      {
        id: "SIL-E-203",
        name: "Silver Stud Earrings",
        weight: "3g",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600",
        description: "Minimalist silver stud earrings, perfect for daily wear."
      },
      {
        id: "SIL-E-204",
        name: "Silver Hoop Earrings",
        weight: "8g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Classic silver hoop earrings with textured finish, versatile style."
      },
      {
        id: "SIL-E-205",
        name: "Silver Drop Earrings",
        weight: "12g",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600",
        description: "Elegant silver drop earrings with gemstone accents, perfect for evenings."
      }
    ],

    // ----- BANGLES -----
    bangles: [
      {
        id: "SIL-B-201",
        name: "Oxidized Silver Bangles",
        weight: "35g",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600",
        description: "Set of oxidized silver bangles with tribal patterns, perfect for bohemian style lovers."
      },
      {
        id: "SIL-B-205",
        name: "Silver Bangle Set",
        weight: "30g",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600",
        description: "Set of 6 sleek silver bangles, perfect for stacking."
      },
      {
        id: "SIL-B-206",
        name: "Designer Silver Bangles",
        weight: "28g",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600",
        description: "Modern designer silver bangles with contemporary patterns."
      }
    ],

    // ----- BRACELETS -----
    bracelets: [
      {
        id: "SIL-BR-202",
        name: "Silver Statement Cuff",
        weight: "45g",
        image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600",
        description: "Bold silver cuff bracelet with geometric patterns, making a powerful style statement."
      },
      {
        id: "SIL-BR-203",
        name: "Silver Chain Bracelet",
        weight: "15g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Delicate silver chain bracelet with charm accents, perfect for layering."
      },
      {
        id: "SIL-BR-204",
        name: "Silver Kada Set",
        weight: "40g",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600",
        description: "Pair of thick silver kada bracelets with traditional engravings."
      }
    ],

    // ----- ANKLETS (PAYAL) -----
    anklets: [
      {
        id: "SIL-A-201",
        name: "Silver Anklet Pair",
        weight: "20g",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
        description: "Traditional silver anklets with tiny bells, creating melodious sounds with every step."
      },
      {
        id: "SIL-A-202",
        name: "Oxidized Silver Payal",
        weight: "25g",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
        description: "Bohemian oxidized silver anklets with tribal designs."
      }
    ],

    // ----- CHAINS -----
    chains: [
      {
        id: "SIL-C-201",
        name: "Silver Rope Chain",
        weight: "18g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Classic silver rope chain, versatile and durable."
      },
      {
        id: "SIL-C-202",
        name: "Silver Box Chain",
        weight: "12g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Sleek silver box chain with modern aesthetic."
      },
      {
        id: "SIL-C-203",
        name: "Silver Ball Chain",
        weight: "15g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Trendy silver ball chain, contemporary style."
      }
    ],

    // ----- PENDANTS -----
    pendants: [
      {
        id: "SIL-P-201",
        name: "Silver Om Pendant",
        weight: "4g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Sacred Om symbol silver pendant, spiritual elegance."
      },
      {
        id: "SIL-P-202",
        name: "Silver Moon Pendant",
        weight: "5g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Crescent moon silver pendant with mystical charm."
      },
      {
        id: "SIL-P-203",
        name: "Silver Stone Pendant",
        weight: "6g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Silver pendant with turquoise stone, bohemian vibe."
      }
    ],

    // ----- NOSE JEWELRY -----
    nosejewelry: [
      {
        id: "SIL-NJ-203",
        name: "Silver Nose Pin",
        weight: "1g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Delicate silver nose pin with stone accent, traditional charm."
      },
      {
        id: "SIL-NJ-204",
        name: "Silver Nose Ring",
        weight: "2g",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
        description: "Classic silver nose ring, simple and elegant."
      }
    ],

    // ----- MANGALSUTRA -----
    mangalsutra: [
      {
        id: "SIL-M-201",
        name: "Silver Mangalsutra",
        weight: "25g",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
        description: "Traditional silver mangalsutra with black beads, affordable elegance."
      },
      {
        id: "SIL-M-202",
        name: "Oxidized Silver Mangalsutra",
        weight: "22g",
        image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600",
        description: "Vintage oxidized silver mangalsutra with unique design."
      }
    ],

    // ----- OTHER -----
    other: [
      {
        id: "SIL-O-202",
        name: "Silver Toe Rings",
        weight: "5g",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600",
        description: "Set of adjustable silver toe rings with traditional significance."
      },
      {
        id: "SIL-O-204",
        name: "Silver Waist Belt",
        weight: "50g",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
        description: "Traditional silver waist belt with intricate designs, perfect for special occasions."
      }
    ]
  }
};

// LocalStorage helpers so admin edits can persist in-browser
const LS_KEY = "jg_jewellery_data_v1";

const LS_CAT_KEY = "jg_jewellery_categories_v1";
const LS_ORDERS_KEY = "jg_custom_orders_v1";

export function loadJewelleryData(): JewelleryData {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw) as JewelleryData;
  } catch (e) {
    // ignore
  }
  return jewelleryData;
}

export function saveJewelleryData(data: JewelleryData) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save jewellery data", e);
  }

  // Also try saving remotely to Supabase (if configured)
  async function _saveRemote() {
    try {
      if (!supabase) return;
      const row = { key: 'jewellery', value: data };
      const { error } = await supabase.from('app_data').upsert(row);
      if (error) console.error('Supabase save error', error);
    } catch (e) {
      console.error('Failed to save remote jewellery data', e);
    }
  }

  void _saveRemote();
}

/**
 * Fetch latest data from Supabase and store into localStorage.
 * Requires a table `app_data` with columns: key (text primary key), value (jsonb)
 */
export async function syncFromSupabase(): Promise<JewelleryData | null> {
  try {
    if (!supabase) return null;
    const { data, error } = await supabase.from('app_data').select('value').eq('key', 'jewellery').single();
    if (error) {
      // no data or error
      return null;
    }
    if (data && data.value) {
      try { localStorage.setItem(LS_KEY, JSON.stringify(data.value)); } catch(e){}
      return data.value as JewelleryData;
    }
  } catch (e) {
    console.error('Failed to sync from Supabase', e);
  }
  return null;
}

// Categories (metadata) persistence
export function loadCategoryInfo() {
  try {
    const raw = localStorage.getItem(LS_CAT_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return categoryInfo;
}

export function saveCategoryInfo(obj: any) {
  try {
    localStorage.setItem(LS_CAT_KEY, JSON.stringify(obj));
  } catch (e) {
    console.error("Failed to save category info", e);
  }
}

// Custom orders persistence
export interface CustomOrder {
  id: string;
  name: string;
  mobile: string;
  description: string;
  minWeight: string;
  maxWeight: string;
  image?: string | null;
  createdAt: string;
}

export function loadCustomOrders(): CustomOrder[] {
  try {
    const raw = localStorage.getItem(LS_ORDERS_KEY);
    if (raw) return JSON.parse(raw) as CustomOrder[];
  } catch (e) {}
  return [];
}

export function saveCustomOrders(list: CustomOrder[]) {
  try {
    localStorage.setItem(LS_ORDERS_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("Failed to save custom orders", e);
  }
}

export function addCustomOrder(order: Omit<CustomOrder, 'createdAt'>) {
  const list = loadCustomOrders();
  const o: CustomOrder = { ...order, createdAt: new Date().toISOString() } as CustomOrder;
  list.unshift(o);
  saveCustomOrders(list);
  return o;
}

// ============================================
// CATEGORY DEFINITIONS WITH METADATA
// ============================================

export const categoryInfo = {
  rings: {
    name: "Rings",
    description: "Elegant rings for every occasion",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600",
    icon: "💍"
  },
  necklaces: {
    name: "Necklaces",
    description: "Beautiful necklaces to adorn your neck",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
    icon: "📿"
  },
  earrings: {
    name: "Earrings",
    description: "Stunning earrings for every style",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
    icon: "👂"
  },
  bangles: {
    name: "Bangles",
    description: "Traditional and modern bangles",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
    icon: "⭕"
  },
  bracelets: {
    name: "Bracelets",
    description: "Stylish bracelets for your wrist",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
    icon: "🔗"
  },
  anklets: {
    name: "Payal (Anklets)",
    description: "Traditional anklets with melodious bells",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
    icon: "🦶"
  },
  chains: {
    name: "Chains",
    description: "Classic chains for layering",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
    icon: "⛓️"
  },
  pendants: {
    name: "Pendants",
    description: "Beautiful pendants to express yourself",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
    icon: "🔸"
  },
  nosejewelry: {
    name: "Nose Pin",
    description: "Delicate nose jewelry",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
    icon: "👃"
  },
  mangalsutra: {
    name: "Mangalsutra",
    description: "Traditional mangalsutras",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600",
    icon: "💝"
  },
  other: {
    name: "Other Traditional",
    description: "Other traditional jewelry pieces",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
    icon: "✨"
  }
};

// ============================================
// SHOP INFORMATION
// ============================================

export const shopInfo = {
  name: "Elegance Jewellers",
  tagline: "Gold & Silver Jewellery Crafted with Elegance",
  owner: "Vishvajeet Patil",
  phone: "+919876543210",
  whatsapp: "+919876543210",
  email: "info@elegancejewellers.com",
  address: "123 Jewellery Lane, Gold Market, Mumbai - 400001, Maharashtra, India",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.5030811046!2d72.8315!3d18.9442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU2JzM5LjEiTiA3MsKwNDknNTMuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
};
