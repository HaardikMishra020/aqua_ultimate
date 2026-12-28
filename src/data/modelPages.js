import { NATIONAL_MODELS, OTHER_PRODUCTS } from './products';

export const PRICE_PAGE_PATH = '/water-conditioner-price';
export const PRICES_UPDATED = '28 December 2026';

// Only confirmed facts belong here. Leave a value as null until it is verified:
// null rows are not shown on the site. Do not describe the product as TAC,
// catalytic or ion exchange; it uses a magnetic field.
const SPECS = {
  'wc-650': {
    flowRate: '650 litres per hour',
    homeSize: 'Homes up to 2 BHK',
    pump: 'Tank-filling pumps up to 1 HP',
    inlet: null,
    waterSources: null,
    maxHardness: null,
    workingPressure: null,
    testReport: null,
  },
  'wc-1000': {
    flowRate: '1000 litres per hour',
    homeSize: 'Homes of 2 BHK and larger',
    pump: 'Tank-filling pumps up to 2 HP',
    inlet: '1 inch',
    waterSources: 'Borewell and overhead tank supply',
    maxHardness: null,
    workingPressure: null,
    testReport: null,
  },
};

export const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`;

export const MODEL_PAGES = NATIONAL_MODELS.map((model) => ({
  ...model,
  ...SPECS[model.id],
  price: OTHER_PRODUCTS.find((product) => product.id === model.id).price,
  path: `/products/${model.id}`,
}));

export const getModelPage = (id) => MODEL_PAGES.find((model) => model.id === id);

export const getSpecRows = (model) => [
  ['Technology', 'Magnetic water conditioning (salt-free)'],
  ['Flow rate', model.flowRate],
  ['Home size', model.homeSize],
  ['Pump compatibility', model.pump],
  ['Inlet size', model.inlet],
  ['Water sources', model.waterSources],
  ['Maximum hardness', model.maxHardness],
  ['Working pressure', model.workingPressure],
  ['Installation point', 'Main household water line'],
  ['Salt, filters or consumables', 'None'],
  ['Expected lifespan', 'Around 15 years on average'],
  ['Warranty', '2-year replacement warranty for verified performance issues'],
  ['Independent test report', model.testReport],
  ['Price', `${formatPrice(model.price)} (check Amazon for the current price)`],
].filter(([, value]) => value);

export const DOES = [
  'Treats water on the main line, so it covers bathing, washing and cleaning outlets.',
  'Passes household water through a magnetic field intended to reduce the everyday effects of hard water.',
  'Works without salt, filters or routine servicing.',
];

export const DOES_NOT = [
  'It does not remove calcium and magnesium, so a hardness test or TDS meter will not show a lower reading.',
  'It does not make water safe to drink. Use a suitable purifier for drinking water.',
  'It does not treat any skin, hair or other medical condition.',
];

export const PRICE_FAQS = [
  ['What is the price of a salt-free water conditioner from Aqua Ultimate?', `WC-650 is ${formatPrice(getModelPage('wc-650').price)} and WC-1000 is ${formatPrice(getModelPage('wc-1000').price)}, as listed on ${PRICES_UPDATED}. Check Amazon for the current price.`],
  ['Is Aqua Ultimate a TAC water conditioner?', 'No. Aqua Ultimate uses a magnetic field. It is not a TAC (template assisted crystallization) or ion-exchange system.'],
  ['Does it reduce hardness or TDS?', 'No. The minerals stay in the water, so hardness and TDS readings are not expected to fall. If you need a measured reduction in hardness, consider an ion-exchange softener.'],
  ['Are there running costs?', 'There is no salt, filter or other consumable to replace. Allow for a plumber to fit the unit on your main water line.'],
];

export const getModelFaqs = (model) => [
  [`What is the price of the Aqua Ultimate ${model.name}?`, `${formatPrice(model.price)}, as listed on ${PRICES_UPDATED}. Check Amazon for the current price.`],
  [`What size of home does ${model.name} suit?`, `${model.homeSize}. It is compatible with ${model.pump.charAt(0).toLowerCase()}${model.pump.slice(1)}.`],
  [`What technology does ${model.name} use?`, 'A magnetic field. It is not a TAC or ion-exchange system.'],
  [`Does ${model.name} reduce hardness or TDS?`, 'No. The minerals stay in the water, so hardness and TDS readings are not expected to fall.'],
  [`Can I drink water from ${model.name}?`, 'It does not make water drinkable. Use a suitable purifier for drinking water.'],
  [`How is ${model.name} installed?`, 'A plumber cuts the main water pipe to the length of the device, then joins it with the CPVC sockets supplied and adhesive solution.'],
  [`Does ${model.name} need maintenance?`, 'No. It has no filters or consumables and needs no routine servicing.'],
  ['What does the warranty cover?', 'Verified performance issues are covered by replacement for 2 years, checked with the Aqua Ultimate Power Tester app for Android. Incorrect installation, misuse, physical damage and unauthorised modifications are excluded.'],
];
