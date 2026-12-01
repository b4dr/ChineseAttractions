// China's 240-hour (10-day) visa-free transit rules — December 2024 policy.
// Citizens of 54 countries may transit through ~60 eligible ports in 24
// provinces for up to 240 hours with a confirmed onward ticket to a THIRD
// country/region (the A→China→C rule). Hong Kong, Macau and Taiwan count as
// separate regions. Sources: NIA (National Immigration Administration)
// Dec 17, 2024 expansion notice.

export interface TransitPort {
  code: string;
  name: string;
  city: string;
  province: string;
}

export const STAY_HOURS = 240;
export const STAY_DAYS = 10;

// 54 eligible nationalities (NIA Dec 2024 list)
export const ELIGIBLE_NATIONALITIES: { code: string; name: string }[] = [
  // Europe (40)
  { code: 'AL', name: 'Albania' }, { code: 'AT', name: 'Austria' },
  { code: 'BY', name: 'Belarus' }, { code: 'BE', name: 'Belgium' },
  { code: 'BA', name: 'Bosnia & Herzegovina' }, { code: 'BG', name: 'Bulgaria' },
  { code: 'HR', name: 'Croatia' }, { code: 'CY', name: 'Cyprus' },
  { code: 'CZ', name: 'Czech Republic' }, { code: 'DK', name: 'Denmark' },
  { code: 'EE', name: 'Estonia' }, { code: 'FI', name: 'Finland' },
  { code: 'FR', name: 'France' }, { code: 'DE', name: 'Germany' },
  { code: 'GR', name: 'Greece' }, { code: 'HU', name: 'Hungary' },
  { code: 'IS', name: 'Iceland' }, { code: 'IE', name: 'Ireland' },
  { code: 'IT', name: 'Italy' }, { code: 'LV', name: 'Latvia' },
  { code: 'LT', name: 'Lithuania' }, { code: 'LU', name: 'Luxembourg' },
  { code: 'MT', name: 'Malta' }, { code: 'MC', name: 'Monaco' },
  { code: 'ME', name: 'Montenegro' }, { code: 'NL', name: 'Netherlands' },
  { code: 'MK', name: 'North Macedonia' }, { code: 'NO', name: 'Norway' },
  { code: 'PL', name: 'Poland' }, { code: 'PT', name: 'Portugal' },
  { code: 'RO', name: 'Romania' }, { code: 'RU', name: 'Russia' },
  { code: 'RS', name: 'Serbia' }, { code: 'SK', name: 'Slovakia' },
  { code: 'SI', name: 'Slovenia' }, { code: 'ES', name: 'Spain' },
  { code: 'SE', name: 'Sweden' }, { code: 'CH', name: 'Switzerland' },
  { code: 'UA', name: 'Ukraine' }, { code: 'GB', name: 'United Kingdom' },
  // Americas (6)
  { code: 'US', name: 'United States' }, { code: 'CA', name: 'Canada' },
  { code: 'BR', name: 'Brazil' }, { code: 'MX', name: 'Mexico' },
  { code: 'AR', name: 'Argentina' }, { code: 'CL', name: 'Chile' },
  // Oceania (2)
  { code: 'AU', name: 'Australia' }, { code: 'NZ', name: 'New Zealand' },
  // Asia (6)
  { code: 'JP', name: 'Japan' }, { code: 'KR', name: 'South Korea' },
  { code: 'SG', name: 'Singapore' }, { code: 'BN', name: 'Brunei' },
  { code: 'AE', name: 'United Arab Emirates' }, { code: 'QA', name: 'Qatar' },
];

// Major eligible ports (subset of the 60 — the international airports/seaports
// travelers realistically use). Entering AND exiting must happen at eligible
// ports; they may be different (cross-province movement allowed since Dec 2024).
export const TRANSIT_PORTS: TransitPort[] = [
  { code: 'PEK', name: 'Beijing Capital Intl', city: 'beijing', province: 'Beijing' },
  { code: 'PKX', name: 'Beijing Daxing Intl', city: 'beijing', province: 'Beijing' },
  { code: 'PVG', name: 'Shanghai Pudong Intl', city: 'shanghai', province: 'Shanghai' },
  { code: 'SHA', name: 'Shanghai Hongqiao Intl', city: 'shanghai', province: 'Shanghai' },
  { code: 'TSN', name: 'Tianjin Binhai Intl', city: 'tianjin', province: 'Tianjin' },
  { code: 'NKG', name: 'Nanjing Lukou Intl', city: 'nanjing', province: 'Jiangsu' },
  { code: 'HGH', name: 'Hangzhou Xiaoshan Intl', city: 'hangzhou', province: 'Zhejiang' },
  { code: 'NGB', name: 'Ningbo Lishe Intl', city: 'ningbo', province: 'Zhejiang' },
  { code: 'CAN', name: 'Guangzhou Baiyun Intl', city: 'guangzhou', province: 'Guangdong' },
  { code: 'SZX', name: 'Shenzhen Bao\'an Intl', city: 'shenzhen', province: 'Guangdong' },
  { code: 'XMN', name: 'Xiamen Gaoqi Intl', city: 'xiamen', province: 'Fujian' },
  { code: 'FOC', name: 'Fuzhou Changle Intl', city: 'fuzhou', province: 'Fujian' },
  { code: 'TAO', name: 'Qingdao Jiaodong Intl', city: 'qingdao', province: 'Shandong' },
  { code: 'TNA', name: 'Jinan Yaoqiang Intl', city: 'jinan', province: 'Shandong' },
  { code: 'TFU', name: 'Chengdu Tianfu Intl', city: 'chengdu', province: 'Sichuan' },
  { code: 'CKG', name: 'Chongqing Jiangbei Intl', city: 'chongqing', province: 'Chongqing' },
  { code: 'XIY', name: 'Xi\'an Xianyang Intl', city: 'xian', province: 'Shaanxi' },
  { code: 'KMG', name: 'Kunming Changshui Intl', city: 'kunming', province: 'Yunnan' },
  { code: 'LJG', name: 'Lijiang Sanyi Intl', city: 'lijiang', province: 'Yunnan' },
  { code: 'HAK', name: 'Haikou Meilan Intl', city: 'haikou', province: 'Hainan' },
  { code: 'SYX', name: 'Sanya Phoenix Intl', city: 'sanya', province: 'Hainan' },
  { code: 'DLC', name: 'Dalian Zhoushuizi Intl', city: 'dalian', province: 'Liaoning' },
  { code: 'SHE', name: 'Shenyang Taoxian Intl', city: 'shenyang', province: 'Liaoning' },
  { code: 'HRB', name: 'Harbin Taiping Intl', city: 'harbin', province: 'Heilongjiang' },
  { code: 'WUH', name: 'Wuhan Tianhe Intl', city: 'wuhan', province: 'Hubei' },
  { code: 'CSX', name: 'Changsha Huanghua Intl', city: 'changsha', province: 'Hunan' },
  { code: 'KWL', name: 'Guilin Liangjiang Intl', city: 'guilin', province: 'Guangxi' },
  { code: 'NNG', name: 'Nanning Wuxu Intl', city: 'nanning', province: 'Guangxi' },
  { code: 'CGO', name: 'Zhengzhou Xinzheng Intl', city: 'zhengzhou', province: 'Henan' },
  { code: 'HFE', name: 'Hefei Xinqiao Intl', city: 'hefei', province: 'Anhui' },
  { code: 'URC', name: 'Urumqi Diwopu Intl', city: 'urumqi', province: 'Xinjiang' },
];

export type ItineraryPattern = 'third-country' | 'round-trip';
export type Purpose = 'tourism' | 'work-study';

export interface TransitAnswers {
  nationalityEligible: boolean | null;
  entryPort: string | null; // airport code
  pattern: ItineraryPattern | null;
  hasOnwardTicket: boolean | null;
  purpose: Purpose | null;
}

export interface TransitVerdict {
  eligible: boolean;
  reason: string;
  details: string[];
}

export function checkTransitEligibility(a: TransitAnswers): TransitVerdict | null {
  const { nationalityEligible, entryPort, pattern, hasOnwardTicket, purpose } = a;
  if (nationalityEligible === null || !entryPort || !pattern || hasOnwardTicket === null || !purpose) return null;

  const port = TRANSIT_PORTS.find((p) => p.code === entryPort);

  if (!nationalityEligible) {
    return {
      eligible: false,
      reason: 'Your nationality is not on the 240-hour transit list',
      details: [
        'The visa-free transit covers 54 nationalities — mostly Europe, North America, Oceania and parts of Asia.',
        'You need a standard visa (or a G transit visa) — apply via the embassy or a visa service before travel.',
      ],
    };
  }
  if (pattern === 'round-trip') {
    return {
      eligible: false,
      reason: 'Round-trip to the same country does not qualify (A→China→A)',
      details: [
        'The rule requires onward travel to a THIRD country or region — A→China→C where A and C differ.',
        'Hong Kong, Macau and Taiwan count as separate regions: e.g. New York → Shanghai → Hong Kong qualifies.',
        'Returning home directly means this is a trip TO China — you need a tourist (L) visa.',
      ],
    };
  }
  if (!hasOnwardTicket) {
    return {
      eligible: false,
      reason: 'You need a confirmed onward ticket departing within 240 hours',
      details: [
        'Airlines verify the onward booking at check-in — a hold or plan to "book later" will get you denied boarding.',
        'The 240-hour clock starts at 00:00 the day AFTER your arrival — that is nearly 11 usable days.',
      ],
    };
  }
  if (purpose === 'work-study') {
    return {
      eligible: false,
      reason: 'Work and study are not allowed on visa-free transit',
      details: [
        'The permit covers tourism, business visits, family visits and transit only.',
        'Working or studying requires the matching visa class (Z, X1/X2).',
      ],
    };
  }
  return {
    eligible: true,
    reason: `Eligible — up to ${STAY_DAYS} days visa-free via ${port?.name ?? entryPort}`,
    details: [
      `The ${STAY_HOURS}-hour clock starts at 00:00 the day after arrival — nearly 11 usable days.`,
      'Enter AND exit at eligible ports — they can be different (cross-province travel is allowed).',
      'Keep your onward ticket handy: airlines and border officers verify the third-country booking.',
      'If you stay with friends or in an Airbnb, register your address at the local police station within 24 hours (hotels do it automatically).',
      'Hong Kong, Macau and Taiwan each count as a separate "third region" for the onward leg.',
    ],
  };
}
