/**
 * Wiki Data - Barrel Export
 * Central export for all Wiki mock data
 */

// Diseases
export { 
  durianDiseases,
  getDiseaseById,
  getDiseaseBySlug,
  getDiseasesByType,
  getDiseasesByAffectedPart,
} from "./diseases";

// Lifecycle / Growth Stages
export { 
  durianLifecycle,
  getStageById,
  getStageBySlug,
  getStagesByCategory,
  getProductionCycleStages,
  getOrderedStages,
} from "./lifecycle";

// Agricultural Supplies
export { 
  agriculturalSupplies,
  getSupplyById,
  getSupplyBySlug,
  getSuppliesByCategory,
  getFertilizers,
  getChemicals,
  getSuppliesByToxicity,
} from "./supplies";

// Farming Equipment
export { 
  farmingEquipment,
  getEquipmentById,
  getEquipmentBySlug,
  getEquipmentByCategory,
  getIrrigationEquipment,
  getMonitoringEquipment,
} from "./equipment";
