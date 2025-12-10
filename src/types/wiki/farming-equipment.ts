/**
 * Farming Equipment Interface (Thiết bị nông nghiệp)
 * Comprehensive data structure for durian farming tools and equipment
 */

/** Category of farming equipment */
export type EquipmentCategory = 
  | "Irrigation"    // Tưới tiêu
  | "Pruning"       // Cắt tỉa
  | "Spraying"      // Phun xịt
  | "Monitoring"    // Giám sát
  | "Harvesting"    // Thu hoạch
  | "SoilWork"      // Làm đất
  | "Transport"     // Vận chuyển
  | "Storage"       // Bảo quản
  | "Safety";       // An toàn lao động

/** Power source type */
export type PowerSource = 
  | "Manual"        // Thủ công
  | "Electric"      // Điện
  | "Battery"       // Pin
  | "Gasoline"      // Xăng
  | "Diesel"        // Dầu diesel
  | "Solar";        // Năng lượng mặt trời

/** Equipment size/scale */
export type EquipmentScale = 
  | "Handheld"      // Cầm tay
  | "Portable"      // Di động
  | "Mounted"       // Gắn trên xe
  | "Stationary";   // Cố định

export interface EquipmentSpecification {
  /** Capacity or size */
  capacity?: string;
  
  /** Power rating */
  power?: string;
  
  /** Weight */
  weight?: string;
  
  /** Dimensions */
  dimensions?: string;
  
  /** Material */
  material?: string;
  
  /** Other specifications */
  [key: string]: string | undefined;
}

export interface FarmingEquipment {
  /** Unique identifier */
  id: string;
  
  /** Equipment name in Vietnamese */
  name: string;
  
  /** English name for reference */
  nameEn?: string;
  
  /** Category of equipment */
  category: EquipmentCategory;
  
  /** Vietnamese category name for display */
  categoryVi: string;
  
  /** Primary function/purpose description */
  function: string;
  
  /** Detailed description */
  description?: string;
  
  /** Power source type */
  powerSource?: PowerSource;
  
  /** Size/scale of equipment */
  scale?: EquipmentScale;
  
  /** Technical specifications */
  specifications?: EquipmentSpecification;
  
  /** Usage instructions */
  usageInstructions?: string[];
  
  /** Maintenance tips */
  maintenanceTips?: string[];
  
  /** Safety precautions */
  safetyPrecautions?: string[];
  
  /** Suitable for which growth stages (references to GrowthStage IDs) */
  applicableStageIds?: string[];
  
  /** Related equipment IDs */
  relatedEquipmentIds?: string[];
  
  /** Popular brands */
  popularBrands?: string[];
  
  /** Price range (VND) */
  priceRange?: string;
  
  /** Product images */
  images?: string[];
  
  /** SEO-friendly URL slug */
  slug: string;
}

/** Category mapping for Vietnamese display */
export const equipmentCategoryMap: Record<EquipmentCategory, string> = {
  Irrigation: "Tưới tiêu",
  Pruning: "Cắt tỉa",
  Spraying: "Phun xịt",
  Monitoring: "Giám sát",
  Harvesting: "Thu hoạch",
  SoilWork: "Làm đất",
  Transport: "Vận chuyển",
  Storage: "Bảo quản",
  Safety: "An toàn lao động",
};

/** Power source mapping for Vietnamese display */
export const powerSourceMap: Record<PowerSource, string> = {
  Manual: "Thủ công",
  Electric: "Điện",
  Battery: "Pin sạc",
  Gasoline: "Xăng",
  Diesel: "Dầu diesel",
  Solar: "Năng lượng mặt trời",
};

/** Scale mapping for Vietnamese display */
export const equipmentScaleMap: Record<EquipmentScale, string> = {
  Handheld: "Cầm tay",
  Portable: "Di động",
  Mounted: "Gắn trên xe",
  Stationary: "Cố định",
};
