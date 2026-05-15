
export interface Ingredient {
  name: string;
  cp: number; // Crude Protein %
  tdn: number; // Total Digestible Nutrients %
  pricePerKg: number;
  icon: string;
}

export const INGREDIENTS: Record<string, Ingredient> = {
  maize: { name: 'Maize (Makka)', cp: 9, tdn: 85, pricePerKg: 22, icon: '🌽' },
  cottonseedCake: { name: 'Cottonseed Cake', cp: 22, tdn: 75, pricePerKg: 35, icon: '🧺' },
  wheatBran: { name: 'Wheat Bran (Chokar)', cp: 14, tdn: 65, pricePerKg: 20, icon: '🌾' },
  riceBran: { name: 'Rice Bran', cp: 12, tdn: 60, pricePerKg: 18, icon: '🍚' },
  mineralMix: { name: 'Mineral Mixture', cp: 0, tdn: 0, pricePerKg: 80, icon: '🧪' },
  salt: { name: 'Salt', cp: 0, tdn: 0, pricePerKg: 10, icon: '🧂' },
};

export interface CowProfile {
  breed: string;
  weight: number;
  currentYield: number;
  targetYield: number;
}

export interface FormulationResult {
  recipe: { ingredient: Ingredient; amount: number }[];
  totalCost: number;
  marketCost: number;
  savings: number;
  nutrients: {
    providedCp: number;
    requiredCp: number;
    providedTdn: number;
    requiredTdn: number;
  };
}

export function calculateNutrition(profile: CowProfile): FormulationResult {
  const { weight, targetYield } = profile;

  // Maintenance Requirements (Rough estimates for Zebu/Crossbred cattle)
  // CP requirement: ~0.6g per kg of body weigh
  // TDN requirement: ~0.8% of body weight
  const maintenanceCp = (weight * 0.6) / 1000; // in kg
  const maintenanceTdn = (weight * 0.008); // in kg

  // Production Requirements (per kg of milk)
  // ~85g CP per kg of milk
  // ~0.3kg TDN per kg of milk
  const productionCp = (targetYield * 85) / 1000; // in kg
  const productionTdn = (targetYield * 0.32); // in kg

  const totalRequiredCp = maintenanceCp + productionCp;
  const totalRequiredTdn = maintenanceTdn + productionTdn;

  // Simplistic formulation logic:
  // We want to create a mix that satisfies these requirements.
  // Standard mix ratio example: Grain 40%, Oil Cake 30%, Brans 27%, Minerals 2%, Salt 1%
  const totalFeedDmi = (weight * 0.025) + (targetYield / 2.5); // total dry matter capacity
  
  // For easy mixing for farmers, we calculate based on a concentrate mix + roughage
  // But the app focuses on the CONCENTRATE part vs buying commercial pellets.
  // Let's assume we are formulating 4-10kg of concentrate based on yield.
  const concentrateAmount = 1.5 + (targetYield * 0.4); // Approx concentrate needed

  const recipe = [
    { ingredient: INGREDIENTS.maize, ratio: 0.40 },
    { ingredient: INGREDIENTS.cottonseedCake, ratio: 0.30 },
    { ingredient: INGREDIENTS.wheatBran, ratio: 0.27 },
    { ingredient: INGREDIENTS.mineralMix, ratio: 0.02 },
    { ingredient: INGREDIENTS.salt, ratio: 0.01 },
  ].map(item => ({
    ingredient: item.ingredient,
    amount: parseFloat((concentrateAmount * item.ratio).toFixed(2))
  }));

  const totalCost = recipe.reduce((sum, item) => sum + (item.amount * item.ingredient.pricePerKg), 0);
  
  // Market pellets usually cost more, e.g., 45-50 per kg
  const marketCost = concentrateAmount * 48; 
  const savings = marketCost - totalCost;

  // Calculate provided nutrients
  const providedCp = recipe.reduce((sum, item) => sum + (item.amount * (item.ingredient.cp / 100)), 0);
  const providedTdn = recipe.reduce((sum, item) => sum + (item.amount * (item.ingredient.tdn / 100)), 0);

  return {
    recipe,
    totalCost,
    marketCost,
    savings,
    nutrients: {
      providedCp: parseFloat(providedCp.toFixed(3)),
      requiredCp: parseFloat(totalRequiredCp.toFixed(3)),
      providedTdn: parseFloat(providedTdn.toFixed(3)),
      requiredTdn: parseFloat(totalRequiredTdn.toFixed(3)),
    }
  };
}
