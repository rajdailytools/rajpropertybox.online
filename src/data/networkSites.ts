import type { NeonAccent } from './siteConfig';

export interface NetworkSite {
  id: number;
  name: string;
  url: string | null;
  description: string;
  iconName: string;
  accent: NeonAccent;
  isCurrent?: boolean;
  note?: string;
}

/**
 * Official 26 websites of the RajToolBox Network (https://www.rajtoolbox.com/).
 * RajYouTubeBox has no verified URL in the project configuration, so url is kept null
 * rather than inventing or substituting a URL.
 */
export const RAJTOOLBOX_NETWORK_SITES: NetworkSite[] = [
  {
    id: 1,
    name: 'RajDevBox',
    url: 'https://www.rajdevbox.online/',
    description: 'Developer utilities, formatters, encoders, and practical coding tools.',
    iconName: 'Calculator',
    accent: 'blue',
  },
  {
    id: 2,
    name: 'RajResumeBox',
    url: 'https://www.rajresumebox.online/',
    description: 'Resume building, CV formatting, and career document utilities.',
    iconName: 'FileSpreadsheet',
    accent: 'purple',
  },
  {
    id: 3,
    name: 'RajHRBox',
    url: 'https://www.rajhrbox.online/',
    description: 'Human resources calculators, payroll helpers, and workforce tools.',
    iconName: 'Users',
    accent: 'cyan',
  },
  {
    id: 4,
    name: 'RajStudyBox',
    url: 'https://www.rajstudybox.online/',
    description: 'Academic calculators, study planners, and educational utilities.',
    iconName: 'BookOpen',
    accent: 'emerald',
  },
  {
    id: 5,
    name: 'RajJobBox',
    url: 'https://www.rajjobbox.online/',
    description: 'Job search planning, salary helpers, and application tools.',
    iconName: 'Briefcase',
    accent: 'blue',
  },
  {
    id: 6,
    name: 'RajBusinessBox',
    url: 'https://www.rajbusinessbox.online/',
    description: 'Business finance, margin, invoicing, and planning calculators.',
    iconName: 'Building2',
    accent: 'gold',
  },
  {
    id: 7,
    name: 'RajFitBox',
    url: 'https://www.rajfitbox.online/',
    description: 'Fitness, nutrition, BMI, calorie, and wellness calculators.',
    iconName: 'Target',
    accent: 'emerald',
  },
  {
    id: 8,
    name: 'RajSpeedBox',
    url: 'https://www.rajspeedbox.online/',
    description: 'Internet speed, bandwidth, latency, and connection tools.',
    iconName: 'Compass',
    accent: 'cyan',
  },
  {
    id: 9,
    name: 'RajShippingBox',
    url: 'https://www.rajshippingbox.online/',
    description: 'Shipping dimension, volumetric weight, and logistics tools.',
    iconName: 'Maximize2',
    accent: 'purple',
  },
  {
    id: 10,
    name: 'RajSocialBox',
    url: 'https://www.rajsocialbox.online/',
    description: 'Social media formatting, engagement, and content utilities.',
    iconName: 'Sparkles',
    accent: 'magenta',
  },
  {
    id: 11,
    name: 'RajVideoBox',
    url: 'https://www.rajvideobox.online/',
    description: 'Video sizing, bitrate, resolution, and production calculators.',
    iconName: 'LayoutGrid',
    accent: 'purple',
  },
  {
    id: 12,
    name: 'RajMusicBox',
    url: 'https://www.rajmusicbox.online/',
    description: 'Audio, BPM, tempo, and music production helper tools.',
    iconName: 'Sparkles',
    accent: 'magenta',
  },
  {
    id: 13,
    name: 'RajYouTubeBox',
    url: null,
    description: 'YouTube creator planning and channel utility tools.',
    iconName: 'BarChart3',
    accent: 'gold',
    note: 'Official URL not yet verified',
  },
  {
    id: 14,
    name: 'RajSolarBox',
    url: 'https://www.rajsolarbox.online/',
    description: 'Solar panel sizing, output, and renewable energy calculators.',
    iconName: 'TrendingUp',
    accent: 'gold',
  },
  {
    id: 15,
    name: 'RajTravelBox',
    url: 'https://www.rajtravelbox.online/',
    description: 'Travel budget, distance, trip planning, and packing utilities.',
    iconName: 'MapPin',
    accent: 'cyan',
  },
  {
    id: 16,
    name: 'RajClimateBox',
    url: 'https://www.rajclimatebox.online/',
    description: 'Climate, weather conversion, and environmental calculation tools.',
    iconName: 'Globe2',
    accent: 'emerald',
  },
  {
    id: 17,
    name: 'RajAgriBox',
    url: 'http://rajagribox.online/',
    description: 'Agriculture, land area, crop planning, and farm calculators.',
    iconName: 'Layers',
    accent: 'emerald',
  },
  {
    id: 18,
    name: 'RajInvestBox',
    url: 'http://rajinvestbox.online/',
    description: 'Investment growth, compounding, SIP, and return calculators.',
    iconName: 'PieChart',
    accent: 'gold',
  },
  {
    id: 19,
    name: 'RajTechBox',
    url: 'https://www.rajtechbox.online/',
    description: 'Everyday tech utilities, converters, and digital tools.',
    iconName: 'Wrench',
    accent: 'blue',
  },
  {
    id: 20,
    name: 'RajFashionBox',
    url: 'https://rajfashionbox.online/',
    description: 'Clothing size converters, fit guides, and fashion utilities.',
    iconName: 'Sparkles',
    accent: 'magenta',
  },
  {
    id: 21,
    name: 'RajPropertyBox',
    url: 'https://www.rajpropertybox.online/',
    description: 'Property calculators, land converters, home loans, and real estate guides.',
    iconName: 'Home',
    accent: 'gold',
    isCurrent: true,
  },
  {
    id: 22,
    name: 'RajPetBox',
    url: 'https://rajpetbox.online/',
    description: 'Pet care calculators, age converters, and feeding guides.',
    iconName: 'Heart',
    accent: 'purple',
  },
  {
    id: 23,
    name: 'RajPrintBox',
    url: 'http://rajprintbox.online/',
    description: 'Print DPI, paper sizing, layout, and publishing calculators.',
    iconName: 'Ruler',
    accent: 'cyan',
  },
  {
    id: 24,
    name: 'RajLanguageBox',
    url: 'https://www.rajlanguagebox.online/',
    description: 'Word, text, reading time, and language utility tools.',
    iconName: 'Globe2',
    accent: 'blue',
  },
  {
    id: 25,
    name: 'RajMathBox',
    url: 'https://www.rajmathbox.online/',
    description: 'Percentage, algebra, geometry, and everyday math calculators.',
    iconName: 'Percent',
    accent: 'purple',
  },
  {
    id: 26,
    name: 'RajParentBox',
    url: 'https://rajparentbox.online/',
    description: 'Parenting trackers, milestone helpers, and family planning tools.',
    iconName: 'Users',
    accent: 'emerald',
  },
];
