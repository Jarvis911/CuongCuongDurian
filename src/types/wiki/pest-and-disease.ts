/**
 * Pest and Disease Interface (Sâu bệnh hại)
 * Comprehensive data structure for durian plant diseases and pests
 */

/** Type of pathogen or condition affecting the plant */
export type PestDiseaseType = 
  | "Fungus"        // Nấm
  | "Insect"        // Côn trùng
  | "Bacteria"      // Vi khuẩn
  | "Physiological"; // Sinh lý (non-pathogenic disorders)

/** Parts of the plant that can be affected */
export type AffectedPart = 
  | "Leaf"   // Lá
  | "Root"   // Rễ
  | "Bark"   // Vỏ thân
  | "Fruit"  // Trái
  | "Flower" // Hoa
  | "Branch"; // Cành

/** Severity level of the condition */
export type SeverityLevel = "Low" | "Medium" | "High" | "Critical";

export interface PestAndDisease {
  /** Unique identifier */
  id: string;
  
  /** Vietnamese common name (e.g., "Rệp sáp", "Nấm Phytophthora") */
  name: string;
  
  /** Scientific/Latin name (e.g., "Phytophthora palmivora") */
  scientificName?: string;
  
  /** Classification of the pest or disease */
  type: PestDiseaseType;
  
  /** Vietnamese type name for display */
  typeVi: "Nấm" | "Côn trùng" | "Vi khuẩn" | "Sinh lý";
  
  /** Parts of the plant affected by this condition */
  affectedParts: AffectedPart[];
  
  /** Detailed description of visible symptoms and signs */
  symptoms: string;
  
  /** List of individual symptom points for easier display */
  symptomsList?: string[];
  
  /** Prevention methods and best practices */
  prevention: string;
  
  /** Specific treatment methods */
  treatment: {
    /** Active ingredients or chemicals (hoạt chất) */
    activeIngredients?: string[];
    
    /** Organic/biological treatment options */
    organicMethods?: string[];
    
    /** Application method and dosage */
    applicationMethod: string;
    
    /** Treatment frequency */
    frequency?: string;
  };
  
  /** Severity/danger level */
  severity: SeverityLevel;
  
  /** Seasons when this is most common */
  peakSeasons?: string[];
  
  /** Reference images */
  images: string[];
  
  /** Related diseases or pests */
  relatedIds?: string[];
  
  /** SEO-friendly URL slug */
  slug: string;
}

/** Type mapping for Vietnamese display */
export const pestDiseaseTypeMap: Record<PestDiseaseType, string> = {
  Fungus: "Nấm",
  Insect: "Côn trùng",
  Bacteria: "Vi khuẩn",
  Physiological: "Sinh lý",
};

/** Affected part mapping for Vietnamese display */
export const affectedPartMap: Record<AffectedPart, string> = {
  Leaf: "Lá",
  Root: "Rễ",
  Bark: "Vỏ thân",
  Fruit: "Trái",
  Flower: "Hoa",
  Branch: "Cành",
};
