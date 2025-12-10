/**
 * Wiki Types - Barrel Export
 * Central export for all Wiki-related TypeScript interfaces
 */

// Pest and Disease
export type {
  PestAndDisease,
  PestDiseaseType,
  AffectedPart,
  SeverityLevel,
} from "./pest-and-disease";

export {
  pestDiseaseTypeMap,
  affectedPartMap,
} from "./pest-and-disease";

// Growth Stages
export type {
  GrowthStage,
  GrowthStageTask,
  FertilizerRequirement,
  StageCategory,
  WaterNeedLevel,
  TaskPriority,
} from "./growth-stage";

export {
  stageCategoryMap,
} from "./growth-stage";

// Agricultural Supplies
export type {
  AgriculturalSupply,
  ActiveIngredient,
  UsageInstruction,
  SupplyCategory,
  ToxicityLevel,
  TargetType,
} from "./agricultural-supplies";

export {
  supplyCategoryMap,
  toxicityLevelMap,
} from "./agricultural-supplies";

// Farming Equipment
export type {
  FarmingEquipment,
  EquipmentSpecification,
  EquipmentCategory,
  PowerSource,
  EquipmentScale,
} from "./farming-equipment";

export {
  equipmentCategoryMap,
  powerSourceMap,
  equipmentScaleMap,
} from "./farming-equipment";
