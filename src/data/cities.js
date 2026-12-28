// Add a city only when Aqua Ultimate serves it and there is a checked local water source to cite.
const IS_LIMITS = 'IS 10500, the Indian drinking-water standard, sets 200 mg/L as the acceptable limit for total hardness and 600 mg/L as the permissible limit where there is no other source.';

export const cities = [
  {
    slug: 'agra', name: 'Agra',
    summary: 'Aqua Ultimate is based in Agra, at Roshan Bagh, Dayal Bagh. Homes here can call or visit us before choosing between the WC-650 and WC-1000.',
    waterHeading: 'How hard is the water in Agra?',
    water: ['A 2019 study tested groundwater from homes with submersible pumps in Balkeshwar, near the Yamuna. Total hardness ranged from 414 to 646 mg/L.', `${IS_LIMITS} The samples were all above the acceptable limit, but they came from one small area, so test your own supply.`],
    adviceHeading: 'Choosing a conditioner in Agra',
    advice: ['If you use a submersible pump, check its rating: WC-650 suits tank-filling pumps up to 1 HP and WC-1000 up to 2 HP.', 'The same study found TDS of 1,390 to 2,990 mg/L. A conditioner does not lower TDS, so choose a separate purifier for drinking water.', 'If your hardness is above 600 mg/L, bring your report to us before ordering. A salt-based softener may suit you better.'],
    local: 'Office: 73 Roshan Bagh, Dayal Bagh, Agra, Uttar Pradesh 282005. Call +91-9219265755 before you visit.',
    faqs: [['Where is Aqua Ultimate in Agra?', 'The office is at 73 Roshan Bagh, Dayal Bagh, Agra 282005. Call +91-9219265755 before visiting.'], ['Is Agra groundwater hard?', 'Samples from Balkeshwar in a 2019 study measured 414 to 646 mg/L, which is hard. Results differ by area, so test your own water.']],
    sources: [{ label: 'IJRASET (2019): Groundwater study near the Yamuna, Agra', url: 'https://doi.org/10.22214/ijraset.2019.5135' }],
  },
  {
    slug: 'mathura', name: 'Mathura',
    summary: 'Groundwater in parts of Mathura district is extremely hard, so a water test matters more here than in most places. A salt-free conditioner will not suit every home.',
    waterHeading: 'How hard is the water in Mathura?',
    water: ['A study of 65 groundwater samples across Mathura district found total hardness from 180 to 4,720 mg/L, with an average of 1,306 mg/L.', `${IS_LIMITS} The district average in that study was more than twice the permissible limit.`],
    adviceHeading: 'Choosing a treatment in Mathura',
    advice: ['Test first. The gap between the lowest and highest sample is too wide to guess from your area.', 'If hardness is above 600 mg/L, compare a salt-based softener before buying a conditioner.', 'Many samples also had high TDS. Neither a conditioner nor a softener fixes salinity, so use a suitable purifier for drinking water.', 'If your result is moderate and your main concern is everyday deposits, compare the WC-650 and WC-1000.'],
    local: 'Our office is in neighbouring Agra. Call or WhatsApp us with your water report before you order.',
    faqs: [['Is a salt-free conditioner enough for Mathura water?', 'Not always. Some groundwater in the district is far above 600 mg/L. Test first, and consider a salt-based softener if your result is very high.'], ['Does Mathura groundwater need testing for TDS as well?', 'Yes. The district study found high TDS in many samples, and a conditioner does not lower it.']],
    sources: [{ label: 'Journal of King Saud University - Science (2020): Shallow aquifer water quality, Mathura district', url: 'https://jksus.org/?p=10325' }],
  },
  {
    slug: 'delhi', name: 'Delhi',
    summary: 'Water hardness in Delhi changes sharply from one area to another. Check whether your home receives piped, borewell or tanker water before you choose a conditioner.',
    waterHeading: 'How hard is the water in Delhi?',
    water: ['Central Ground Water Board readings from May 2021 included 110 mg/L at Bhatti, 610 mg/L at Sultanpur Dabas and 2,812 mg/L at Sanjay Gandhi Transport Nagar.', `${IS_LIMITS} These readings are for groundwater, not treated piped supply.`],
    adviceHeading: 'Choosing a conditioner in Delhi',
    advice: ['If your building mixes piped, borewell and tanker water, test each supply. The result can change through the year.', 'In a flat, ask the housing society where your own line can be cut and whether permission is needed.', 'On a builder floor or in an independent house, check the pump rating and the pipe from the overhead tank.', 'If groundwater hardness is above 600 mg/L, compare a salt-based softener first.'],
    local: 'We support Delhi customers by phone and WhatsApp from Agra. Both models are sold on Amazon, where you can check delivery to your PIN code.',
    faqs: [['Is Delhi water hard?', 'It depends on the area and the source. Official groundwater readings in May 2021 included values from 110 to 2,812 mg/L.'], ['Can I fit a conditioner in a Delhi flat?', 'Yes, if your flat has its own accessible main line. Check with your housing society and plumber first.']],
    sources: [{ label: 'Central Ground Water Board: Ground Water Year Book, Delhi, 2021-2022', url: 'https://cgwb.gov.in/old_website/Regions/NCT/Delhi_19.10.22.pdf' }],
  },
  {
    slug: 'jaipur', name: 'Jaipur',
    summary: 'Groundwater around Jaipur ranges from fairly soft to extremely hard. A quick hardness test will tell you whether a salt-free conditioner is a sensible choice.',
    waterHeading: 'How hard is the water around Jaipur?',
    water: ['A study of 50 hand pump, open well and borewell samples from Bassi tehsil, in Jaipur district, found total hardness from 60 to 2,400 mg/L. The average was 313 mg/L.', `${IS_LIMITS} Bassi is a mostly rural area outside the city, so treat these figures as a guide and test your own supply.`],
    adviceHeading: 'Choosing a conditioner in Jaipur',
    advice: ['If you use a borewell, test for fluoride and nitrate as well as hardness. The Bassi study found both above drinking-water limits in some samples.', 'A conditioner does not remove fluoride, nitrate or TDS. Use a suitable purifier for drinking water.', 'For hardness near the study average, a conditioner is worth comparing if everyday deposits are your main concern.', 'For hardness above 600 mg/L, compare a salt-based softener first.'],
    local: 'We support Jaipur customers by phone and WhatsApp from Agra. Both models are sold on Amazon, where you can check delivery to your PIN code.',
    faqs: [['Is Jaipur borewell water hard?', 'It varies. Samples from Bassi tehsil ranged from 60 to 2,400 mg/L, with an average of 313 mg/L.'], ['Does a conditioner remove fluoride?', 'No. Test borewell water for fluoride and use a purifier designed to reduce it.']],
    sources: [{ label: 'Gyan Vihar University journal: Groundwater quality of Bassi tehsil, Jaipur', url: 'https://www.gyanvihar.org/journals/correlation-study-on-physico-chemical-parameters-and-quality-assessment-of-ground-water-of-bassi-tehsil-of-district-jaipur-rajasthan/' }],
  },
].map((city) => ({ ...city, path: `/cities/${city.slug}`, title: `Water Conditioner in ${city.name}: Local Water Hardness and Advice` }));

export const getCity = (slug) => cities.find((city) => city.slug === slug);
