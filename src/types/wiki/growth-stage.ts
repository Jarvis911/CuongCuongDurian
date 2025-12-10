/**
 * Growth Stage Interface (Giai đoạn phát triển & Quy trình chăm sóc)
 * Comprehensive data structure for durian cultivation stages
 */

/** Growth stage category */
export type StageCategory = 
  | "Establishment"  // Giai đoạn kiến thiết (Year 1-3)
  | "PreFlowering"   // Trước ra hoa
  | "Flowering"      // Làm bông
  | "FruitSet"       // Đậu trái
  | "FruitDevelopment" // Nuôi trái
  | "Harvest"        // Thu hoạch
  | "PostHarvest";   // Sau thu hoạch

/** Water requirement level */
export type WaterNeedLevel = "Low" | "Medium" | "High" | "VeryHigh" | "Restricted";

/** Task priority */
export type TaskPriority = "Required" | "Recommended" | "Optional";

export interface GrowthStageTask {
  /** Task ID */
  id: string;
  
  /** Task name in Vietnamese (e.g., "Tỉa cành", "Xiết nước") */
  name: string;
  
  /** Detailed description of how to perform the task */
  description: string;
  
  /** Priority level */
  priority: TaskPriority;
  
  /** When in the stage to perform (e.g., "Week 1-2", "Daily") */
  timing?: string;
  
  /** Tools or supplies needed */
  toolsRequired?: string[];
}

export interface FertilizerRequirement {
  /** Type of fertilizer (Organic/Inorganic) */
  type: "Organic" | "Inorganic" | "Foliar";
  
  /** NPK ratio or fertilizer name (e.g., "NPK 20-20-15", "Phân gà ủ hoai") */
  name: string;
  
  /** Amount per tree or per hectare */
  dosage: string;
  
  /** Application frequency */
  frequency: string;
  
  /** Application method (e.g., "Bón gốc", "Phun lá") */
  method: string;
}

export interface GrowthStage {
  /** Unique identifier */
  id: string;
  
  /** Vietnamese stage name (e.g., "Giai đoạn kiến thiết", "Làm bông") */
  stageName: string;
  
  /** English name for reference */
  stageNameEn?: string;
  
  /** Stage category for grouping */
  category: StageCategory;
  
  /** Duration of this stage (e.g., "Năm 1-3", "45 ngày", "3-4 tháng") */
  duration: string;
  
  /** Order in the growth cycle (1, 2, 3...) */
  order: number;
  
  /** Brief description of this growth phase */
  description: string;
  
  /** Water/irrigation requirements */
  waterNeeds: {
    level: WaterNeedLevel;
    description: string;
    /** Frequency (e.g., "2-3 lần/tuần", "Giảm tưới") */
    frequency?: string;
  };
  
  /** Fertilizer requirements for this stage */
  fertilizerNeeds: FertilizerRequirement[];
  
  /** Common diseases and pests during this stage */
  commonRisks: {
    /** Reference to PestAndDisease ID */
    diseaseId: string;
    /** Risk level during this stage */
    riskLevel: "Low" | "Medium" | "High";
    /** Why it's common during this stage */
    reason?: string;
  }[];
  
  /** Checklist of tasks to perform */
  tasks: GrowthStageTask[];
  
  /** Key success indicators for this stage */
  successIndicators?: string[];
  
  /** Reference images */
  images?: string[];
  
  /** SEO-friendly URL slug */
  slug: string;
}

/** Stage category mapping for Vietnamese display */
export const stageCategoryMap: Record<StageCategory, string> = {
  Establishment: "Giai đoạn kiến thiết",
  PreFlowering: "Trước ra hoa",
  Flowering: "Làm bông",
  FruitSet: "Đậu trái",
  FruitDevelopment: "Nuôi trái",
  Harvest: "Thu hoạch",
  PostHarvest: "Sau thu hoạch",
};
