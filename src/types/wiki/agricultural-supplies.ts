/**
 * Agricultural Supplies Interface (Vật tư & Phân bón)
 * Comprehensive data structure for farming supplies and fertilizers
 */

/** Category of agricultural supply */
export type SupplyCategory = 
  | "InorganicFertilizer"  // Phân vô cơ
  | "OrganicFertilizer"    // Phân hữu cơ
  | "Pesticide"            // Thuốc BVTV (Bảo vệ thực vật)
  | "Fungicide"            // Thuốc trừ nấm
  | "Insecticide"          // Thuốc trừ sâu
  | "Herbicide"            // Thuốc trừ cỏ
  | "Stimulant"            // Kích thích tố / Điều hòa sinh trưởng
  | "Micronutrient"        // Vi lượng
  | "SoilAmendment";       // Cải tạo đất

/** Toxicity/Safety classification */
export type ToxicityLevel = 
  | "I"    // Cực độc (Extremely hazardous)
  | "II"   // Rất độc (Highly hazardous)
  | "III"  // Trung bình (Moderately hazardous)
  | "IV"   // Ít độc (Slightly hazardous)
  | "Safe"; // An toàn / Hữu cơ

/** Target pest type for pesticides */
export type TargetType = 
  | "Fungus" 
  | "Insect" 
  | "Bacteria" 
  | "Mite" 
  | "Nematode" 
  | "Weed"
  | "General";

export interface ActiveIngredient {
  /** Chemical name (e.g., "Paclobutrazol", "Thiamethoxam") */
  name: string;
  
  /** Concentration (e.g., "250g/L", "25%") */
  concentration?: string;
  
  /** Mode of action */
  modeOfAction?: string;
}

export interface UsageInstruction {
  /** Application method (e.g., "Phun lá", "Tưới gốc", "Rắc quanh gốc") */
  method: string;
  
  /** Dosage per application (e.g., "2-3ml/lít nước", "500g/gốc") */
  dosage: string;
  
  /** Dilution ratio if applicable */
  dilution?: string;
  
  /** Frequency of application */
  frequency?: string;
  
  /** Best time to apply (e.g., "Sáng sớm hoặc chiều mát") */
  timing?: string;
  
  /** Waiting period before harvest (PHI - Pre-Harvest Interval) */
  preHarvestInterval?: string;
}

export interface AgriculturalSupply {
  /** Unique identifier */
  id: string;
  
  /** Product name (e.g., "Ridomil Gold 68WG", "DAP 18-46-0") */
  name: string;
  
  /** Brand name if applicable */
  brand?: string;
  
  /** Category of the supply */
  category: SupplyCategory;
  
  /** Vietnamese category name for display */
  categoryVi: string;
  
  /** Chemical composition / Active ingredients */
  activeIngredients: ActiveIngredient[];
  
  /** NPK ratio for fertilizers (e.g., "20-20-15") */
  npkRatio?: string;
  
  /** Target pests/diseases (for pesticides) */
  targets?: TargetType[];
  
  /** Specific diseases this product treats (references to PestAndDisease IDs) */
  treatedDiseaseIds?: string[];
  
  /** Usage instructions */
  usage: UsageInstruction;
  
  /** Safety information */
  safety: {
    /** Toxicity classification */
    toxicityLevel: ToxicityLevel;
    
    /** WHO classification label */
    whoClassification?: string;
    
    /** Safety precautions */
    precautions: string[];
    
    /** Restricted use conditions */
    restrictions?: string[];
    
    /** First aid measures */
    firstAid?: string;
  };
  
  /** Product form (e.g., "Bột", "Hạt", "Dung dịch", "EC", "WG") */
  formulation?: string;
  
  /** Packaging sizes available */
  packagingSizes?: string[];
  
  /** Price range (VND) */
  priceRange?: string;
  
  /** Product images */
  images?: string[];
  
  /** Registration number (if regulated) */
  registrationNumber?: string;
  
  /** SEO-friendly URL slug */
  slug: string;
}

/** Category mapping for Vietnamese display */
export const supplyCategoryMap: Record<SupplyCategory, string> = {
  InorganicFertilizer: "Phân vô cơ",
  OrganicFertilizer: "Phân hữu cơ",
  Pesticide: "Thuốc BVTV",
  Fungicide: "Thuốc trừ nấm",
  Insecticide: "Thuốc trừ sâu",
  Herbicide: "Thuốc trừ cỏ",
  Stimulant: "Kích thích tố",
  Micronutrient: "Phân vi lượng",
  SoilAmendment: "Cải tạo đất",
};

/** Toxicity level mapping for Vietnamese display */
export const toxicityLevelMap: Record<ToxicityLevel, { label: string; color: string }> = {
  I: { label: "Cực độc", color: "red" },
  II: { label: "Rất độc", color: "orange" },
  III: { label: "Trung bình", color: "yellow" },
  IV: { label: "Ít độc", color: "blue" },
  Safe: { label: "An toàn", color: "green" },
};
