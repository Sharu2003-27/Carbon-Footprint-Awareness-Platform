// Standard Emission Factors (in kg CO2e)
export const EMISSION_FACTORS = {
  transportation: {
    car_petrol: 0.18, // per km
    car_diesel: 0.17, // per km
    car_hybrid: 0.10, // per km
    car_electric: 0.04, // per km (average grid charging)
    bus: 0.08, // per passenger km
    train: 0.03, // per passenger km
    flight: 0.15, // per passenger km
    motorbike: 0.11, // per km
    bicycle: 0,
    walking: 0
  },
  energy: {
    electricity: 0.35, // per kWh
    gas: 0.20, // per kWh
    oil: 0.28, // per kWh
    coal: 0.34, // per kWh
    solar: 0,
    wind: 0
  },
  food: {
    vegan: 1.5, // per day
    vegetarian: 2.5, // per day
    poultry_fish: 4.5, // per day
    medium_meat: 6.0, // per day
    heavy_meat: 8.5 // per day
  },
  waste: {
    general: 0.5, // per kg
    recycle: 0.05, // per kg
    compost: 0.02 // per kg
  }
};
// Calculate emissions for a specific activity
export const calculateEmissions = (category, type, value) => {
  const numValue = parseFloat(value) || 0;
  if (!EMISSION_FACTORS[category] || EMISSION_FACTORS[category][type] === undefined) {
    return 0;
  }
  return numValue * EMISSION_FACTORS[category][type];
};
// Suggested Actions & Challenges with estimated daily CO2 savings in kg
export const REDUCTION_CHALLENGES = [
  {
    id: 'carpool_or_transit',
    title: 'Ditch the Solo Drive',
    description: 'Use public transit, carpool, or ride a bike instead of driving alone today.',
    category: 'transportation',
    saving: 3.5, // estimated kg CO2e saved per 20km commute
    difficulty: 'Medium',
    icon: 'Car'
  },
  {
    id: 'meatless_day',
    title: 'Meatless Day',
    description: 'Eat entirely plant-based (vegetarian or vegan) meals for the whole day.',
    category: 'food',
    saving: 4.0, // difference between heavy meat and vegan/vegetarian day
    difficulty: 'Easy',
    icon: 'Utensils'
  },
  {
    id: 'unplug_standby',
    title: 'Vampire Power Hunt',
    description: 'Unplug chargers, computers, and appliances when they are not in use.',
    category: 'energy',
    saving: 0.8, // average standby power savings
    difficulty: 'Easy',
    icon: 'Zap'
  },
  {
    id: 'cold_wash',
    title: 'Cold Water Wash',
    description: 'Wash all your laundry loads in cold water instead of hot.',
    category: 'energy',
    saving: 0.6, // per laundry load
    difficulty: 'Easy',
    icon: 'Wind'
  },
  {
    id: 'zero_waste_day',
    title: 'Zero Single-Use Plastic',
    description: 'Avoid any single-use plastic bottles, bags, or packaging today.',
    category: 'waste',
    saving: 1.2, // reduction in packaging waste & production emissions
    difficulty: 'Hard',
    icon: 'Trash'
  },
  {
    id: 'local_produce',
    title: 'Eat Local',
    description: 'Choose only locally grown and seasonal ingredients for your meals.',
    category: 'food',
    saving: 1.5, // reduced food miles
    difficulty: 'Medium',
    icon: 'Leaf'
  },
  {
    id: 'lower_thermostat',
    title: 'Thermostat Adjustment',
    description: 'Lower your heating by 1°C (or raise your AC by 1°C) for the day.',
    category: 'energy',
    saving: 2.0, // average HVAC saving
    difficulty: 'Medium',
    icon: 'Thermometer'
  }
];
// Reference averages for standard carbon footprints (annual in tonnes, daily in kg)
// Global average is ~4.7 tonnes per year (~13 kg per day)
// US/Canada average is ~15-16 tonnes per year (~44 kg per day)
export const REGIONAL_AVERAGES = {
  global: { daily: 13.0, annual: 4.7 },
  us: { daily: 44.0, annual: 16.0 },
  europe: { daily: 22.0, annual: 8.0 },
  india: { daily: 5.5, annual: 2.0 }
};
