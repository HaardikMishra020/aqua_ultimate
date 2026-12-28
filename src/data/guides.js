// Rival prices and specifications were read from each brand's own page on this date.
// Recheck them, then update the date, whenever the comparison guide is edited.
export const COMPARISON_CHECKED = '28 December 2026';

const IS_10500 = { label: 'BIS IS 10500 drinking-water specification', url: 'https://www.bis.gov.in/other/DrinWatIS10500.pdf' };
const WHO_HARDNESS = { label: 'WHO: Hardness in drinking-water', url: 'https://www.who.int/docs/default-source/wash-documents/wash-chemicals/hardness-chemical-fact-sheet.pdf' };
const SCALE_REVIEW = { label: 'Water (2021): Review of techniques to reduce and prevent carbonate scale', url: 'https://www.mdpi.com/2073-4441/13/17/2365' };

const PRICE_LINK = ['Aqua Ultimate models and prices', '/water-conditioner-price'];
const WC_1000_LINK = ['WC-1000 specifications', '/products/wc-1000'];
const WC_650_LINK = ['WC-650 specifications', '/products/wc-650'];

export const guides = [
  {
    slug: 'best-salt-free-water-conditioners-india',
    title: 'Best Salt-Free Water Conditioners in India: 2026 and 2027 Guide',
    readTime: '7 min read',
    updated: COMPARISON_CHECKED,
    metaDescription: 'Compare salt-free water conditioners in India for 2026 and 2027: Hard2Soft, 3G Aqua, Aqua Conditioners, Akira Super and Aqua Ultimate, by technology, price and limits.',
    intro: 'There is no single best salt-free water conditioner for every Indian home. The right one depends on your water source, where the unit will be fitted, your budget and how hard your water is. This guide compares six options on those points.',
    sections: [
      { heading: 'Who wrote this comparison', paragraphs: ['Aqua Ultimate publishes this guide and makes two of the products in it, so we have an interest in the result. We list what each brand states on its own website, and we say when another product or a salt-based softener is the better choice.'] },
      {
        heading: 'Quick comparison',
        table: {
          head: ['Product', 'Technology', 'Price', 'Stated limits', 'Best for'],
          rows: [
            ['Hard2Soft', 'TAC cartridge in the overhead tank', '₹3,999', 'Up to 700 ppm hardness and 1,500 litres a day. Not for municipal supply. Replace every 10-12 months', 'Borewell homes with an overhead tank and a small starting budget'],
            ['3G Aqua Super 5G', 'Catalytic, on the main line', 'On quotation', 'Up to 40,000 ppm hardness, as stated by the brand', 'Very hard water, hot lines and larger pipes'],
            ['Aqua Conditioners Aqua Home', 'Catalytic alloy, on the main line', '₹20,999 to ₹36,999', 'Sized by flow: 20 to 80 litres a minute', 'Homes that need a higher flow rate'],
            ['Teknovus Akira Super', 'Salt-free; technology not stated on the listing', '₹24,990', 'Listed for a whole bathroom', 'One bathroom, wall-mounted'],
            ['Aqua Ultimate WC-650', 'Magnetic, on the main line', '₹11,990', '650 litres an hour, pumps up to 1 HP', 'Homes up to 2 BHK'],
            ['Aqua Ultimate WC-1000', 'Magnetic, on the main line', '₹18,500', '1000 litres an hour, pumps up to 2 HP', 'Homes of 2 BHK and larger'],
          ],
        },
      },
      { heading: 'How we compared them', paragraphs: [`We read each brand's own product page on ${COMPARISON_CHECKED} and recorded the technology, price and limits it states. We did not test the products in a laboratory, so this is a comparison of published information, not a performance ranking. Prices change, so check them before you buy.`] },
      { heading: 'Which one should you choose?', bullets: ['Borewell water, an overhead tank and a low starting budget: a TAC cartridge such as Hard2Soft. Allow for replacing it every 10-12 months.', 'Municipal or chlorinated supply: avoid Hard2Soft, which its maker says is not suitable. Consider a main-line unit.', 'Very hard water or a hot-water line: ask 3G Aqua for a quotation and its test evidence.', 'Several bathrooms used at once: compare flow rates first. Aqua Conditioners sizes its models by litres a minute.', 'No consumables and a budget under ₹20,000 for a main-line unit: compare the Aqua Ultimate WC-650 and WC-1000.'], links: [PRICE_LINK] },
      { heading: 'When a salt-based softener is the better choice', paragraphs: ['Salt-free conditioners leave calcium and magnesium in the water, so a hardness test will not show a lower number. If you need a measured drop in hardness, choose an ion-exchange softener and plan for salt, regeneration and space.'], links: [['Salt-free conditioner vs salt softener', '/blog/salt-free-conditioner-vs-salt-softener']] },
      { heading: 'What to ask any brand before paying', bullets: ['Which technology does it use: TAC, catalytic, magnetic or electronic?', 'Is there an independent test report, and at what hardness and flow rate was it done?', 'What flow rate, hardness and water source is it rated for?', 'What must be replaced, how often and at what price?', 'What does the warranty exclude?'] },
      { heading: 'What will matter in 2027', paragraphs: ['The choice still comes down to the same checks in 2027: water source, flow rate, running cost and independent evidence. A newer model year does not make a conditioner better. Ask for a current price and the latest test report from each brand.'] },
    ],
    faqs: [
      ['Which is the best salt-free water conditioner in India?', 'It depends on the home. Hard2Soft suits borewell homes with an overhead tank, 3G Aqua and Aqua Conditioners offer catalytic main-line units, and Aqua Ultimate offers magnetic main-line units at ₹11,990 and ₹18,500.'],
      ['Which salt-free conditioner is cheapest?', 'Of the products compared here, Hard2Soft has the lowest starting price at ₹3,999, but the cartridge needs replacing every 10-12 months.'],
      ['Do salt-free conditioners remove hardness?', 'No. They aim to reduce the effects of hard water, but the minerals stay in the water.'],
    ],
    sources: [
      { label: 'Hard2Soft product page', url: 'https://h2s.co.in/products/hard-2-soft-hard-water-softener-cartridge' },
      { label: '3G Aqua Super 5G product page', url: 'https://3gaquaindia.com/fivegaqua/' },
      { label: 'Aqua Conditioners models and prices', url: 'https://aquaconditioners.com/water-softeners/' },
      { label: 'Teknovus salt-free conditioners', url: 'https://teknovusexpress.com/product-category/salt-free-water-softners/' },
    ],
  },
  {
    slug: 'water-conditioner-for-borewell-water',
    title: 'Water Conditioner for Borewell Water: How to Check If It Suits Your Home',
    readTime: '6 min read',
    metaDescription: 'Can a water conditioner work with borewell water? Learn what to test, when a salt-free conditioner fits, and when you need a softener or filter first.',
    intro: 'A salt-free water conditioner can be used on borewell water, but test the water first. Borewell supplies vary widely, and problems such as iron, sediment or high salinity need a different treatment.',
    sections: [
      { heading: 'Why borewell water is often hard', paragraphs: ['Groundwater dissolves calcium and magnesium as it moves through soil and rock. The amount depends on local geology and depth, so two borewells in the same area can give different results.', 'The Indian drinking-water standard, IS 10500, sets an acceptable limit of 200 mg/L for total hardness and a permissible limit of 600 mg/L where there is no other source.'] },
      { heading: 'What to test before buying', table: { head: ['Test', 'Why it matters'], rows: [['Total hardness', 'Shows how much calcium and magnesium is present'], ['TDS', 'Shows total dissolved solids. It does not measure hardness'], ['Iron', 'Causes brown stains and needs its own filter'], ['Turbidity or sediment', 'Sand and silt should be filtered out first'], ['Bacteria', 'Decides whether the water needs disinfection before drinking']] } },
      { heading: 'When a conditioner fits', bullets: ['The main complaint is white deposits on taps, tiles, geysers and shower heads.', 'You want one unit on the main line for bathing, washing and cleaning.', 'You do not want to handle salt or regeneration.', 'You accept that the hardness reading will stay the same.'] },
      { heading: 'When you need something else', bullets: ['You need a lower hardness reading: choose an ion-exchange softener.', 'The water leaves brown stains: test for iron and fit an iron filter.', 'The water carries sand or silt: fit a sediment or sand filter first.', 'You want drinking water: use a purifier chosen from your water report.'] },
      { heading: 'Where to install it', paragraphs: ['A main-line conditioner goes on the pipe that feeds the whole home, before it branches to the bathrooms. In a home with a borewell pump and an overhead tank, ask your plumber to identify the right section of pipe and check the pump rating against the model.'], links: [['Installation checklist', '/blog/water-conditioner-installation-guide']] },
      { heading: 'Which Aqua Ultimate model suits a borewell home?', paragraphs: ['The WC-1000 is listed for borewell and overhead tank supply, homes of 2 BHK and larger, and tank-filling pumps up to 2 HP. It uses a magnetic field and has no salt or filters. Share your water report with us before you order if the hardness is above 600 mg/L.'], links: [WC_1000_LINK, PRICE_LINK] },
    ],
    faqs: [
      ['Can I use a salt-free conditioner with borewell water?', 'Yes, if hardness is the main problem. Test for hardness, iron and sediment first, because iron and sediment need their own filters.'],
      ['Will a conditioner lower the TDS of borewell water?', 'No. A salt-free conditioner does not lower TDS or hardness readings.'],
      ['Can I drink borewell water after conditioning?', 'Not because of the conditioner. Test the water and use a suitable purifier for drinking.'],
    ],
    sources: [IS_10500, WHO_HARDNESS],
  },
  {
    slug: 'tac-vs-magnetic-vs-electronic-water-conditioner',
    title: 'TAC vs Magnetic vs Electronic Water Conditioners: What Is the Difference?',
    readTime: '6 min read',
    metaDescription: 'TAC, magnetic and electronic water conditioners compared for Indian homes: how each works, upkeep, running cost, evidence and which one to choose.',
    intro: 'TAC conditioners pass water over a treatment media, magnetic conditioners use a magnetic field, and electronic descalers send a signal through a coil around the pipe. None of them removes hardness minerals from the water.',
    sections: [
      { heading: 'Side-by-side comparison', table: { head: ['Point', 'TAC', 'Magnetic', 'Electronic'], rows: [['How it works', 'Media helps hardness minerals form tiny crystals', 'Water passes through a magnetic field', 'A coil applies a changing signal to the pipe'], ['Power needed', 'No', 'No', 'Yes'], ['Consumables', 'Media or cartridge is replaced', 'None', 'None'], ['Pipe cutting', 'Depends on the product', 'Yes for in-line units, no for clamp-on units', 'Usually no'], ['Changes hardness reading', 'No', 'No', 'No'], ['Water limits', 'Check chlorine, iron and hardness limits for the media', 'Check flow rate and hardness', 'Check pipe material and size']] } },
      { heading: 'What the evidence says', paragraphs: ['A 2021 review in the journal Water found that the effectiveness of magnetic and electromagnetic treatment is not clearly demonstrated, because it depends on conditions such as temperature, pH, field strength and flow. It advises checking the result at each installation.', 'TAC products also vary, so ask for a test report on the exact product. Whatever the technology, look for the hardness and flow rate used in the test.'] },
      { heading: 'Choose TAC if', bullets: ['Your water meets the limits stated for the media.', 'You accept replacing the media or cartridge.', 'The brand can show a test report for that product.'] },
      { heading: 'Choose magnetic if', bullets: ['You want no power supply, salt or consumables.', 'A plumber can fit the unit on the main line.', 'You are comfortable checking results in your own home, for example by watching deposits on one cleaned tap.'] },
      { heading: 'Choose electronic if', bullets: ['You cannot cut the pipe, for example in a rented home.', 'There is a power point near the main line.', 'Your pipe material is on the maker\'s approved list.'] },
      { heading: 'Where Aqua Ultimate fits', paragraphs: ['Aqua Ultimate WC-650 and WC-1000 are magnetic, in-line conditioners. They are not TAC or electronic units, and they do not lower hardness or TDS readings.'], links: [PRICE_LINK] },
    ],
    faqs: [
      ['Is TAC better than magnetic?', 'They work differently. TAC uses a media that must be replaced and has water-quality limits. Magnetic units have no consumables, but published evidence on them is mixed. Ask for a test report on the exact product.'],
      ['Do magnetic water conditioners work?', 'Published results are mixed and depend on water chemistry, flow and field strength. Check the result in your own home.'],
      ['Which type has no running cost?', 'Magnetic units need no power, salt or replacement media. Electronic units use a small amount of electricity, and TAC media is replaced over time.'],
    ],
    sources: [SCALE_REVIEW, WHO_HARDNESS],
  },
  {
    slug: 'salt-free-conditioner-vs-salt-softener',
    title: 'Salt-Free Water Conditioner vs Salt Softener: Which Should You Buy in India?',
    readTime: '5 min read',
    metaDescription: 'Salt-free conditioner or salt-based softener? Compare hardness removal, salt, upkeep, water use, space and cost, then decide which suits your home.',
    intro: 'Choose a salt-based softener if you need hardness removed from the water. Choose a salt-free conditioner if you want simpler upkeep and accept that the minerals stay in the water.',
    sections: [
      { heading: 'The main differences', table: { head: ['Point', 'Salt-free conditioner', 'Salt-based softener'], rows: [['Removes calcium and magnesium', 'No', 'Yes, by ion exchange'], ['Hardness reading after treatment', 'About the same', 'Lower'], ['Salt', 'Not needed', 'Needs regular refills'], ['Waste water', 'None', 'Produced during regeneration'], ['Sodium in treated water', 'Not added', 'Increases slightly'], ['Space', 'Fits on the pipe or in the tank', 'Needs floor space, a drain and often power'], ['Upkeep', 'None, or a media change, depending on type', 'Salt, settings and periodic servicing']] } },
      { heading: 'Buy a salt-based softener if', bullets: ['A test shows very hard water and you need the number to fall.', 'You want the soap and lather difference that comes from removing hardness.', 'An appliance maker asks for a set maximum hardness.', 'You have space, a drain and someone to refill the salt.'] },
      { heading: 'Buy a salt-free conditioner if', bullets: ['Your main concern is everyday deposits rather than a target hardness number.', 'You have little space or no drain near the main line.', 'You do not want to buy and carry salt.', 'You want to avoid waste water from regeneration.'] },
      { heading: 'What each costs with Aqua Ultimate', paragraphs: ['We sell both types. The salt-free WC-650 is ₹11,990 and the WC-1000 is ₹18,500. Our water softener is listed at ₹95,000. A softener also needs salt over its life, so ask for the expected monthly use at your hardness before you decide.'], links: [PRICE_LINK] },
      { heading: 'Drinking water is a separate decision', paragraphs: ['Neither product is a drinking-water purifier. Test the water and choose a purifier for the kitchen tap based on the report.'] },
    ],
    faqs: [
      ['Is a water conditioner the same as a water softener?', 'No. A salt-based softener removes calcium and magnesium. A salt-free conditioner leaves them in the water and aims to reduce their effects.'],
      ['Which is better for very hard water?', 'A salt-based softener is the safer choice if you need a measured reduction in hardness.'],
      ['Does a salt-free conditioner waste water?', 'No. It has no regeneration cycle, so it does not discharge waste water.'],
    ],
    sources: [WHO_HARDNESS, IS_10500],
  },
  {
    slug: 'whole-house-water-conditioner-3-bhk-4-bhk',
    title: 'Whole-House Water Conditioner for a 3 or 4 BHK: Size and Cost Guide',
    readTime: '6 min read',
    metaDescription: 'What size water conditioner does a 3 BHK or 4 BHK home need, and what does it cost? Check flow rate, pump size, installation and five-year running cost.',
    intro: 'For a 3 or 4 BHK, choose the Aqua Ultimate WC-1000. It suits homes of 2 BHK and larger, is rated at 1000 litres an hour and costs ₹18,500 before installation.',
    sections: [
      { heading: 'Which model suits which home', table: { head: ['Home', 'Model', 'Rated flow', 'Pump', 'Price'], rows: [['1 BHK', 'WC-650', '650 litres an hour', 'Up to 1 HP', '₹11,990'], ['2 BHK', 'WC-650 or WC-1000', '650 or 1000 litres an hour', 'Up to 1 HP or 2 HP', '₹11,990 or ₹18,500'], ['3 BHK', 'WC-1000', '1000 litres an hour', 'Up to 2 HP', '₹18,500'], ['4 BHK', 'WC-1000. Check peak flow first', '1000 litres an hour', 'Up to 2 HP', '₹18,500']] }, links: [WC_1000_LINK, WC_650_LINK] },
      { heading: 'Choosing for a 2 BHK', paragraphs: ['Both models cover a 2 BHK. Choose the WC-1000 if your pump is above 1 HP, if you have more than one bathroom in regular use, or if you want a higher rated flow.'] },
      { heading: 'Check your peak flow', paragraphs: ['1000 litres an hour is about 17 litres a minute. If several showers and taps run at the same time, your home may need more than that for short periods.', 'To check, fill a 20-litre bucket from the main line with the valve fully open and time it. If it fills in under 72 seconds, the flow is above 1000 litres an hour, so speak to us before ordering.'] },
      { heading: 'What it will cost', bullets: ['Unit: ₹18,500 for the WC-1000.', 'Installation: a local plumber\'s charge, which varies by city and pipework. Ask for a quote before ordering.', 'Running cost: no salt, filters or electricity.', 'Pre-filter: an extra cost if your water carries sand or silt.'] },
      { heading: 'Five-year cost example', paragraphs: ['A low purchase price is not always the lowest total. A tank cartridge at ₹3,999 that lasts 10-12 months needs five or six units over five years, or about ₹20,000 to ₹24,000 for one cartridge at a time. A WC-1000 is ₹18,500 once, plus installation. The two use different technologies, so compare evidence as well as cost.'], links: [['Compare salt-free conditioners in India', '/blog/best-salt-free-water-conditioners-india']] },
      { heading: 'Before you order', bullets: ['Test the hardness of your water.', 'Note your pipe size and material. The WC-1000 has a 1 inch inlet.', 'Check the pump rating.', 'Confirm there is a straight, accessible section on the main line.'] },
    ],
    faqs: [
      ['Which Aqua Ultimate model is best for a 3 BHK?', 'The WC-1000. It suits homes of 2 BHK and larger and tank-filling pumps up to 2 HP.'],
      ['How much does a whole-house water conditioner cost for a 4 BHK?', 'The WC-1000 costs ₹18,500 plus a plumber\'s charge. Check your peak flow first if several bathrooms are used at once.'],
      ['Can one conditioner cover the whole house?', 'Yes, if it is fitted on the main line before the pipe branches and its rated flow meets your needs.'],
    ],
    sources: [{ label: 'Hard2Soft product page, for cartridge price and life', url: 'https://h2s.co.in/products/hard-2-soft-hard-water-softener-cartridge' }],
  },
];
