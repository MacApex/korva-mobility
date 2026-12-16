export type Lang = 'en' | 'zh';
export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CNY';
export type ColorwayId = 'black' | 'olive' | 'khaki';
export type ModelId = 'gt3-4wd' | 'gt3-2wd' | 'gt-air' | 'folio-7';

export interface BiText {
  en: string;
  zh: string;
}

export interface ProductModel {
  id: ModelId;
  name: string;
  driveTag: BiText;
  status: 'available' | 'coming-soon';
  priceUsd: number;
  compareAtUsd?: number;
  noBatteryDiscountUsd?: number;
  summary: BiText;
  defaultImage: string;
  colorways: {
    id: ColorwayId;
    name: BiText;
    hex: string;
    image: string;
  }[];
  galleryAngles: {
    id: string;
    label: BiText;
    image: string;
  }[];
  heroSpecs: {
    label: BiText;
    value: string;
    note: BiText;
  }[];
  fullSpecs: {
    range: string;
    maxLoad: string;
    climbing: string;
    motorPower: string;
    ridingSpeed: string;
    towingSpeed: string;
    cargoBase: string;
    unfoldedSize: string;
    foldedSize: string;
    netWeight: string;
    battery: string;
    chargingTime: string;
    waterproof: string;
  };
}

export interface EngineeringPillar {
  id: string;
  index: string;
  title: BiText;
  subtitle: BiText;
  detail: BiText;
  metric: string;
  image: string;
  alt: BiText;
}

export interface CockpitHotspot {
  id: string;
  code: string;
  x: number;
  y: number;
  title: BiText;
  ridingAction: BiText;
  towingAction: BiText;
  telemetrySpeed: string;
  telemetryMode: BiText;
  telemetryGear: string;
}

export interface AccessoryItem {
  id: string;
  name: BiText;
  category: 'storage' | 'towing' | 'power' | 'comfort';
  priceUsd: number;
  compatibility: string;
  description: BiText;
  image: string;
}

export interface ScenarioCard {
  id: string;
  title: BiText;
  summary: BiText;
  image: string;
  span: 'wide' | 'tall';
}

export type BatteryTierId = 'std-1x' | 'dual-2x' | 'no-battery';
export type SuspensionTierId = 'std-all-terrain' | 'pro-mud-coil';
export type CockpitTierId = 'std-oled' | 'riding-seat' | 'pro-touring';
export type CustomAddonId = 'side-pocket' | 'trailer-hitch' | 'rod-rack' | 'weather-cover';
export type BuildPresetId = 'standard' | 'overland' | 'angler';

export interface ConfigOption<T extends string> {
  id: T;
  name: BiText;
  guide: BiText;
  deltaUsd: number;
  rangeMultiplier?: number;
  badge?: BiText;
}

export const BATTERY_OPTIONS: ConfigOption<BatteryTierId>[] = [
  {
    id: 'std-1x',
    name: { en: '36V 12Ah LiFePO4 (1× Pack)', zh: '标准 36V 12Ah 磷酸铁锂电池（单电）' },
    guide: { en: 'Balanced weight for day camps, beaches & weekend gear runs.', zh: '轻巧均衡，满足单日露营、海滩与周末装备运载。' },
    deltaUsd: 0,
    rangeMultiplier: 1,
  },
  {
    id: 'dual-2x',
    name: { en: 'Dual-Pack Expedition Kit (2× 36V 12Ah)', zh: '双电远征套装（2× 36V 12Ah 快换电池）' },
    guide: { en: 'Doubles trail range with 10-second tool-free hot swap.', zh: '续航直接翻倍，10 秒无工具快换，适合多日重装穿越。' },
    deltaUsd: 260,
    rangeMultiplier: 2,
    badge: { en: '2× Range', zh: '双倍续航' },
  },
  {
    id: 'no-battery',
    name: { en: 'Chassis Only (No Battery · Airline Ready)', zh: '无电池整车版（适配航空托运 / 复用备电）' },
    guide: { en: 'Best if flying internationally or pairing an existing KORVA pack.', zh: '适合跨国航空托运，或已有 KORVA 电池包的老车主增购。' },
    deltaUsd: -260,
    rangeMultiplier: 0,
  },
];

export const SUSPENSION_OPTIONS: ConfigOption<SuspensionTierId>[] = [
  {
    id: 'std-all-terrain',
    name: { en: '16-Spring All-Terrain Suspension + 6.5" Tires', zh: '标配 16 弹簧全地形避震 + 6.5 寸宽胎' },
    guide: { en: 'Smooth rolling on gravel trails, lawns, piers & paved paths.', zh: '兼顾林道碎石、草地、码头与铺装路面，静谧省电。' },
    deltaUsd: 0,
  },
  {
    id: 'pro-mud-coil',
    name: { en: 'Heavy-Duty Pro Coils + Deep-Lug Mud Tires', zh: '加强型重装避震弹簧 + 深齿泥地胎组' },
    guide: { en: 'Extra damping & bite for 26.5° rocky grades, wet mud & soft sand.', zh: '强化满载阻尼与抓地咬合力，专攻 26.5° 碎石陡坡、泥泞与软沙。' },
    deltaUsd: 169,
    badge: { en: 'Off-Road Pro', zh: '重度越野' },
  },
];

export const COCKPIT_OPTIONS: ConfigOption<CockpitTierId>[] = [
  {
    id: 'std-oled',
    name: { en: '2.4" OLED Cockpit + Electric Tow Assist', zh: '标准 2.4 寸 OLED 仪表 + 电动助力拖行' },
    guide: { en: 'Core thumb throttle, cruise assist & cargo hauling ready.', zh: '标配拇指油门、定速巡航助力与高效载货模式。' },
    deltaUsd: 0,
  },
  {
    id: 'riding-seat',
    name: { en: 'Reinforced Riding Seat Board + Side Footpegs', zh: '加强折叠骑行坐板 + 两侧防滑脚踏' },
    guide: { en: 'Transforms the cargo rim into a rigid seat for 10 mph riding.', zh: '即装即骑，轻松切换至最高 16 km/h 坐姿电动骑行。' },
    deltaUsd: 119,
    badge: { en: 'Most Popular', zh: '热门必选' },
  },
  {
    id: 'pro-touring',
    name: { en: 'Pro Touring Kit (Seat Board + LED Headlight + 5A Rapid Charger)', zh: '旗舰远行套件（坐板 + 高亮 LED 探灯 + 5A 快充）' },
    guide: { en: 'Cuts charge time to 2 hrs and lights up dusk pine trails.', zh: '充电提速至 2 小时，标配暮色林道照明与完整骑行配置。' },
    deltaUsd: 219,
  },
];

export const CUSTOM_ADDON_OPTIONS: ConfigOption<CustomAddonId>[] = [
  {
    id: 'side-pocket',
    name: { en: 'Modular Tactical Side Pocket', zh: '快拆模块化战术侧袋' },
    guide: { en: 'Quick-clip 1680D outer organizer for tools & bottles.', zh: '外挂 1680D 弹道尼龙储物袋，随取工具与水壶。' },
    deltaUsd: 79,
  },
  {
    id: 'trailer-hitch',
    name: { en: 'Tag-Along Twin-Wagon Hitch', zh: 'Tag-Along 双车串联拖车挂钩' },
    guide: { en: 'Tow a second loaded wagon behind your KORVA chassis.', zh: '可后挂第二台满载营地车，实现双倍运力编队。' },
    deltaUsd: 189,
  },
  {
    id: 'rod-rack',
    name: { en: 'Dual Anodized Fishing Rod Rack', zh: '双位阳极氧化海钓竿架' },
    guide: { en: 'Secures 9 ft surf rods vertically clear of trails.', zh: '稳固竖插两支海钓竿，长途海岸穿行不剐蹭。' },
    deltaUsd: 69,
  },
  {
    id: 'weather-cover',
    name: { en: 'IPX5 All-Weather Cargo Shield', zh: 'IPX5 全天候防雨防尘顶罩' },
    guide: { en: 'Seals coolers & camp bags from rain and road spray.', zh: '隔绝山间骤雨与海岸水雾，保护车厢装备干燥。' },
    deltaUsd: 49,
  },
];

export interface BuildPreset {
  id: BuildPresetId;
  label: BiText;
  summary: BiText;
  battery: BatteryTierId;
  suspension: SuspensionTierId;
  cockpit: CockpitTierId;
  addons: CustomAddonId[];
}

export const BUILD_PRESETS: BuildPreset[] = [
  {
    id: 'standard',
    label: { en: 'Factory Standard', zh: '标准原厂' },
    summary: { en: 'Core ready-to-roll setup', zh: '开箱即用核心配置' },
    battery: 'std-1x',
    suspension: 'std-all-terrain',
    cockpit: 'std-oled',
    addons: [],
  },
  {
    id: 'overland',
    label: { en: 'Camp & Overland', zh: '重装露营推荐' },
    summary: { en: '2× Battery · Pro Coils · Riding Seat', zh: '双电续航 · 越野避震 · 骑行坐板' },
    battery: 'dual-2x',
    suspension: 'pro-mud-coil',
    cockpit: 'pro-touring',
    addons: ['side-pocket', 'weather-cover'],
  },
  {
    id: 'angler',
    label: { en: 'Coastal Angler', zh: '海岸矶钓推荐' },
    summary: { en: 'Riding Seat · Dual Rod Rack · IPX5 Cover', zh: '骑行坐板 · 双海钓竿架 · 防水顶罩' },
    battery: 'std-1x',
    suspension: 'std-all-terrain',
    cockpit: 'riding-seat',
    addons: ['rod-rack', 'weather-cover'],
  },
];

export interface CurrencyOption {
  code: Currency;
  countryCode: string;
  flag: string;
  country: BiText;
  symbol: string;
  rate: number;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'USD', countryCode: 'US', flag: '🇺🇸', country: { en: 'United States', zh: '美国' }, symbol: '$', rate: 1 },
  { code: 'EUR', countryCode: 'EU', flag: '🇪🇺', country: { en: 'Europe', zh: '欧洲' }, symbol: '€', rate: 0.92 },
  { code: 'GBP', countryCode: 'UK', flag: '🇬🇧', country: { en: 'United Kingdom', zh: '英国' }, symbol: '£', rate: 0.79 },
  { code: 'JPY', countryCode: 'JP', flag: '🇯🇵', country: { en: 'Japan', zh: '日本' }, symbol: '¥', rate: 154 },
  { code: 'AUD', countryCode: 'AU', flag: '🇦🇺', country: { en: 'Australia', zh: '澳大利亚' }, symbol: 'A$', rate: 1.53 },
  { code: 'CNY', countryCode: 'CN', flag: '🇨🇳', country: { en: 'China', zh: '中国' }, symbol: '¥', rate: 7.25 },
];

export const CURRENCY_CONFIG: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  JPY: { symbol: '¥', rate: 154 },
  AUD: { symbol: 'A$', rate: 1.53 },
  CNY: { symbol: '¥', rate: 7.25 },
};

export function formatPrice(usd: number, currency: Currency): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted = Math.round(usd * cfg.rate);
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export const PRODUCT_MODELS: ProductModel[] = [
  {
    id: 'gt3-4wd',
    name: 'KORVA R4',
    driveTag: { en: 'All-Terrain Flagship', zh: '全地形四驱旗舰' },
    status: 'available',
    priceUsd: 2199,
    compareAtUsd: 2499,
    noBatteryDiscountUsd: 260,
    summary: {
      en: 'Dual-axle 3000W peak drive with 16-spring full suspension and 130 dB built-in horn for steep trails and heavy camp loads.',
      zh: '前后双驱 3000W 峰值动力，搭载 16 弹簧四轮全避震与 130dB 电喇叭，轻松应对陡坡与满载营地装备。',
    },
    defaultImage: './media/gt3-4wd-black.jpg',
    colorways: [
      { id: 'black', name: { en: 'Obsidian Black', zh: '曜石黑' }, hex: '#1B1D22', image: './media/gt3-4wd-black.jpg' },
      { id: 'olive', name: { en: 'Alpine Olive', zh: '高山军绿' }, hex: '#3D4A3A', image: './media/gt3-4wd-olive.jpg' },
      { id: 'khaki', name: { en: 'Desert Khaki', zh: '荒漠沙色' }, hex: '#A39274', image: './media/gt3-4wd-khaki.jpg' },
    ],
    galleryAngles: [
      { id: 'side', label: { en: 'Side Profile', zh: '正侧轮廓' }, image: './media/gt3-4wd-angle-side.jpg' },
      { id: 'rear', label: { en: 'Rear 3/4', zh: '后侧 45°' }, image: './media/gt3-4wd-angle-rear.jpg' },
      { id: 'top', label: { en: 'Top View', zh: '俯视全貌' }, image: './media/gt3-4wd-angle-top.jpg' },
      { id: 'cockpit', label: { en: 'OLED Cockpit', zh: '操控驾驶舱' }, image: './media/handlebar-cockpit.jpg' },
      { id: 'suspension', label: { en: '16-Spring Drive', zh: '16 簧四驱避震' }, image: './media/eng-suspension.jpg' },
    ],
    heroSpecs: [
      { label: { en: 'Peak Output', zh: '峰值功率' }, value: '3000W', note: { en: '4WD Dual-Axle Hub Motors', zh: '四轮全地形高扭矩驱动' } },
      { label: { en: 'Max Dynamic Load', zh: '最大动态载重' }, value: '661 lbs', note: { en: '300 kg 6061 Aluminum Frame', zh: '300 kg 航空铝碳钢复合架' } },
      { label: { en: 'Hill Climb', zh: '最大爬坡角' }, value: '26.5°', note: { en: '50% Grade + Hill Assist', zh: '50% 坡度兼备坡道驻车辅助' } },
      { label: { en: 'Top Ride Speed', zh: '最高骑行时速' }, value: '10 mph', note: { en: '16 km/h Thumb Throttle', zh: '16 km/h 精准拇指油门控速' } },
    ],
    fullSpecs: {
      range: '9.3 mi (4WD) / 12.4 mi (FWD)',
      maxLoad: '661.4 lbs (300 kg)',
      climbing: '26.5° (50% grade)',
      motorPower: '3000W Peak',
      ridingSpeed: '10 mph (16 km/h)',
      towingSpeed: '3.7 mph + Cruise Control',
      cargoBase: '35.8 × 21.3 × 13.8 in',
      unfoldedSize: '43.3 × 25.6 × 41.3 in',
      foldedSize: '25.6 × 13.4 × 30.7 in',
      netWeight: '72.25 lbs (32.8 kg)',
      battery: '36V × 12Ah Removable LiFePO4',
      chargingTime: '3 to 4 hours',
      waterproof: 'IPX5 All-Weather Sealed',
    },
  },
  {
    id: 'gt3-2wd',
    name: 'KORVA R2',
    driveTag: { en: 'Long-Range Utility', zh: '长续航两驱主力' },
    status: 'available',
    priceUsd: 1599,
    compareAtUsd: 1710,
    noBatteryDiscountUsd: 260,
    summary: {
      en: 'Balanced 1500W electric drive reaching 18.6 miles per charge with full 661 lbs frame strength and lower carry weight.',
      zh: '1500W 平衡电驱系统，单次充电最高续航 30 公里，保留 300 公斤整车结构强度且更轻便。',
    },
    defaultImage: './media/gt3-2wd-studio.jpg',
    colorways: [
      { id: 'black', name: { en: 'Obsidian Black', zh: '曜石黑' }, hex: '#1B1D22', image: './media/gt3-2wd-studio.jpg' },
      { id: 'olive', name: { en: 'Alpine Olive', zh: '高山军绿' }, hex: '#3D4A3A', image: './media/gt3-4wd-olive.jpg' },
      { id: 'khaki', name: { en: 'Desert Khaki', zh: '荒漠沙色' }, hex: '#A39274', image: './media/gt3-4wd-khaki.jpg' },
    ],
    galleryAngles: [
      { id: 'side', label: { en: 'Side Profile', zh: '正侧轮廓' }, image: './media/gt3-4wd-angle-side.jpg' },
      { id: 'rear', label: { en: 'Rear 3/4', zh: '后侧 45°' }, image: './media/gt3-4wd-angle-rear.jpg' },
      { id: 'top', label: { en: 'Top View', zh: '俯视全貌' }, image: './media/gt3-4wd-angle-top.jpg' },
      { id: 'battery', label: { en: '36V LiFePO4', zh: '快拆电池包' }, image: './media/eng-battery.jpg' },
      { id: 'fold', label: { en: '3-Sec Fold', zh: '3 秒折叠' }, image: './media/eng-fold.jpg' },
    ],
    heroSpecs: [
      { label: { en: 'Peak Output', zh: '峰值功率' }, value: '1500W', note: { en: 'High-Efficiency 2WD Drive', zh: '高效低噪双轮电驱' } },
      { label: { en: 'Max Range', zh: '最高续航' }, value: '18.6 mi', note: { en: '30 km Per Single Charge', zh: '单次满电可达 30 公里' } },
      { label: { en: 'Max Dynamic Load', zh: '最大动态载重' }, value: '661 lbs', note: { en: 'Same Reinforced R4 Chassis', zh: '同款强化 R4 车架' } },
      { label: { en: 'Net Weight', zh: '整车净重' }, value: '61.7 lbs', note: { en: '10.5 lbs Lighter Than 4WD', zh: '较四驱版减重 4.8 kg' } },
    ],
    fullSpecs: {
      range: '18.6 mi (30 km)',
      maxLoad: '661.4 lbs (300 kg)',
      climbing: '16.7° (30% grade)',
      motorPower: '1500W Peak',
      ridingSpeed: '10 mph (16 km/h)',
      towingSpeed: '3.7 mph + Cruise Control',
      cargoBase: '35.8 × 21.3 × 13.8 in',
      unfoldedSize: '43.3 × 25.6 × 41.3 in',
      foldedSize: '25.6 × 12.6 × 30.3 in',
      netWeight: '61.73 lbs (28.0 kg)',
      battery: '36V × 12Ah Removable LiFePO4',
      chargingTime: '3 to 4 hours',
      waterproof: 'IPX5 All-Weather Sealed',
    },
  },
  {
    id: 'gt-air',
    name: 'KORVA Air',
    driveTag: { en: 'Ultralight Everyday', zh: '轻量化便携版' },
    status: 'available',
    priceUsd: 1199,
    compareAtUsd: 1299,
    noBatteryDiscountUsd: 210,
    summary: {
      en: 'Engineered at 50.7 lbs for solo campers, farmers markets, and compact hatchback trunks without giving up electric riding.',
      zh: '净重仅 23 kg，专为单人露营、市集采买与紧凑型后备箱打造，轻巧折叠依然支持电动骑行。',
    },
    defaultImage: './media/gt-air-studio.jpg',
    colorways: [
      { id: 'black', name: { en: 'Slate Obsidian', zh: '岩灰曜石' }, hex: '#23262E', image: './media/gt-air-studio.jpg' },
    ],
    galleryAngles: [
      { id: 'fold', label: { en: 'Trunk Fold', zh: '便携折叠' }, image: './media/eng-fold.jpg' },
      { id: 'frame', label: { en: '6061 X-Frame', zh: '航空铝车架' }, image: './media/eng-frame.jpg' },
      { id: 'cockpit', label: { en: 'OLED Cockpit', zh: '操控驾驶舱' }, image: './media/handlebar-cockpit.jpg' },
      { id: 'battery', label: { en: '36V 8Ah Pack', zh: '轻量电池包' }, image: './media/eng-battery.jpg' },
    ],
    heroSpecs: [
      { label: { en: 'Net Weight', zh: '整车净重' }, value: '50.7 lbs', note: { en: '23 kg Solo Trunk Lift', zh: '23 kg 单人轻松提放' } },
      { label: { en: 'Max Range', zh: '最高续航' }, value: '18.6 mi', note: { en: '36V 8Ah High-Density Pack', zh: '36V 8Ah 轻量磷酸铁锂包' } },
      { label: { en: 'Max Dynamic Load', zh: '最大动态载重' }, value: '551 lbs', note: { en: '250 kg Everyday Hauling', zh: '250 kg 日常重载无压力' } },
      { label: { en: 'Top Ride Speed', zh: '最高骑行时速' }, value: '7.5 mph', note: { en: '12 km/h Controlled Cruise', zh: '12 km/h 稳健控速巡航' } },
    ],
    fullSpecs: {
      range: '18.6 mi (30 km)',
      maxLoad: '551.2 lbs (250 kg)',
      climbing: '8.5° (15% grade)',
      motorPower: '700W Peak',
      ridingSpeed: '7.5 mph (12 km/h)',
      towingSpeed: '3.1 mph + Cruise Control',
      cargoBase: '33.5 × 19.7 × 12.6 in',
      unfoldedSize: '40.5 × 23.6 × 39.4 in',
      foldedSize: '23.6 × 11.4 × 28.5 in',
      netWeight: '50.71 lbs (23.0 kg)',
      battery: '36V × 8Ah Removable LiFePO4',
      chargingTime: '3 hours',
      waterproof: 'IPX5 All-Weather Sealed',
    },
  },
  {
    id: 'folio-7',
    name: 'KORVA Mono',
    driveTag: { en: 'Next-Gen Compact', zh: '下一代超紧凑概念款' },
    status: 'coming-soon',
    priceUsd: 899,
    summary: {
      en: 'Flat-fold architecture designed for urban apartments and weekend escapes. Join early access for launch allocation.',
      zh: '全新平板级折叠架构，面向城市公寓与轻量周末出行。抢先锁定首发批次名额。',
    },
    defaultImage: './media/folio-7-studio.jpg',
    colorways: [
      { id: 'black', name: { en: 'Stealth Carbon', zh: '暗影碳黑' }, hex: '#14161A', image: './media/folio-7-studio.jpg' },
    ],
    galleryAngles: [
      { id: 'fold', label: { en: 'Flat Fold', zh: '平板折叠' }, image: './media/eng-fold.jpg' },
      { id: 'frame', label: { en: 'CNC Frame', zh: '轻量化车架' }, image: './media/eng-frame.jpg' },
      { id: 'ipx5', label: { en: 'IPX5 Sealed', zh: '全天候密封' }, image: './media/eng-ipx5.jpg' },
    ],
    heroSpecs: [
      { label: { en: 'Target Weight', zh: '目标净重' }, value: '39 lbs', note: { en: 'Flat-Fold Chassis Preview', zh: '超薄平板折叠架构' } },
      { label: { en: 'Estimated Price', zh: '预计首发价' }, value: '$899', note: { en: 'Opening Reservations Soon', zh: '即将开启全球早鸟预订' } },
      { label: { en: 'Urban Range', zh: '城市续航' }, value: '12.4 mi', note: { en: 'Quick-Swap Power Core', zh: '快拆模块化动力核心' } },
      { label: { en: 'Release Window', zh: '发布窗口' }, value: 'Q2 2027', note: { en: 'Engineering Validation Stage', zh: '工程测试验证阶段' } },
    ],
    fullSpecs: {
      range: '12.4 mi (est.)',
      maxLoad: '440 lbs (200 kg est.)',
      climbing: '12° (est.)',
      motorPower: '600W Brushless Hub',
      ridingSpeed: '7.5 mph (12 km/h)',
      towingSpeed: '3.1 mph Assist',
      cargoBase: '31.0 × 18.5 × 11.8 in',
      unfoldedSize: '38.2 × 22.0 × 38.0 in',
      foldedSize: '22.0 × 8.7 × 26.8 in',
      netWeight: '39.0 lbs (est.)',
      battery: '36V Quick-Swap Pack',
      chargingTime: '2.5 hours',
      waterproof: 'IPX5 Target',
    },
  },
];

export const BOX_CONTENTS: BiText[] = [
  { en: 'Electric Wagon Frame ×1', zh: '电动推车主车架 ×1' },
  { en: 'Ballistic Basket with Base Plate ×1', zh: '防撕裂牛津布车厢与底板 ×1' },
  { en: 'Detachable LiFePO4 Battery ×1', zh: '手提式可拆卸磷酸铁锂电池 ×1' },
  { en: 'Smart Rapid Charger ×1', zh: '智能快充电源适配器 ×1' },
  { en: 'Reinforced Sitting Board ×1', zh: '加固骑行坐板 ×1' },
  { en: 'Magnetic Locking Buckle ×1', zh: '磁吸快锁扣具 ×1' },
  { en: 'Hardware & Tool Kit ×1', zh: '随车工具与紧固配件包 ×1' },
  { en: 'Quick-Start & User Manual ×1', zh: '中英双语快速上手说明书 ×1' },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'frame',
    index: '01',
    title: { en: 'CNC 6061 Aluminum & Carbon Steel', zh: 'CNC 6061 航空铝与高碳钢骨架' },
    subtitle: { en: '661 lbs dynamic capacity without frame flex', zh: '300 公斤动态载重依然刚性十足' },
    detail: {
      en: 'Precision-milled 6061 aluminum cross-struts pair with high-carbon steel lower rails, 304 stainless hardware, and 40% glass-fiber nylon bushings for years of off-grid hauling.',
      zh: '阳极氧化 6061 航空铝 X 型加强筋结合高碳钢底梁、304 不锈钢紧固件与 40% 玻纤尼龙铰链，长年重载涉水不变形。',
    },
    metric: '661.4 LBS RATED',
    image: './media/eng-frame.jpg',
    alt: { en: 'CNC aluminum and orange anodized scissor frame joint macro', zh: 'CNC 航空铝与橙色阳极氧化折叠铰链微距特写' },
  },
  {
    id: 'suspension',
    index: '02',
    title: { en: 'All-Terrain Tank Tires & 16-Spring Shocks', zh: '全地形坦克宽胎与 16 弹簧避震' },
    subtitle: { en: '6.5-inch diameter × 3.94-inch wide contact patch', zh: '6.5 寸直径 × 3.94 寸超宽胎面抓地力' },
    detail: {
      en: 'Deep multi-surface rubber treads work with independent four-wheel coil suspension on the KORVA R4 to absorb gravel washboards, roots, and sloped camp approaches.',
      zh: '深纹全地形宽胎搭配四轮独立多弹簧避震系统，有效过滤碎石搓板路、草地树根与营地颠簸。',
    },
    metric: '26.5° CLIMB',
    image: './media/eng-suspension.jpg',
    alt: { en: 'All-terrain wheel with orange coil-over suspension springs', zh: '全地形宽胎与橙色避震弹簧组合特写' },
  },
  {
    id: 'braking-ipx5',
    index: '03',
    title: { en: 'IPX5 Hidden Wiring & Multi-Brake Safety', zh: 'IPX5 隐藏走线与五重制动安全' },
    subtitle: { en: 'Rain-ready chassis with dual electromagnetic + drum brakes', zh: '无惧雨淋冲洗，电磁刹与机械鼓刹双重保障' },
    detail: {
      en: 'Every power harness routes internally away from mud, UV, and brush. Dual front electromagnetic brakes, rear mechanical drums, P-park lock, regenerative braking, and Hill Assist keep heavy loads anchored.',
      zh: '全车线束隐藏式内走线，防泥沙紫外线且支持直接冲洗。前双电磁刹、后双机械鼓刹、P 挡驻车、动能回收与坡道辅助全面护航。',
    },
    metric: 'IPX5 SEALED',
    image: './media/eng-ipx5.jpg',
    alt: { en: 'Water droplets beading over IPX5 sealed hub motor and hidden wiring channel', zh: 'IPX5 防水密封轮毂电机与水珠特写' },
  },
  {
    id: 'folding',
    index: '04',
    title: { en: 'Rapid Collapse Into Any SUV Trunk', zh: '数秒快速折叠，轻松收入 SUV 后备箱' },
    subtitle: { en: 'Full riding utility that packs down to 25.6 × 13.4 in', zh: '兼顾乘骑与大容量装载，收纳仅占一角空间' },
    detail: {
      en: 'Release the magnetic center latch and draw the scissor frame shut in one smooth motion. Load straight into a compact crossover without tools or removing the wheels.',
      zh: '解开中置磁吸锁扣即可单步收拢剪叉骨架，无需拆轮或任何工具，直接放入城市 SUV 或旅行车尾箱。',
    },
    metric: '3 SEC FOLD',
    image: './media/eng-fold.jpg',
    alt: { en: 'Folded KORVA electric wagon fitting cleanly inside an SUV cargo trunk', zh: '折叠后的 KORVA 电动推车放入 SUV 后备箱实景' },
  },
  {
    id: 'battery',
    index: '05',
    title: { en: 'Grab-and-Go Removable LiFePO4 Core', zh: '手提包式可拆卸磷酸铁锂电池' },
    subtitle: { en: 'Charge indoors, swap spares at camp, built for 2000+ cycles', zh: '拎回家即可充电，户外秒换备电，安全长寿命' },
    detail: {
      en: 'The hexagonal 36V LiFePO4 pack lifts out by its anodized orange grab handle in seconds. Bring only the battery pouch indoors to recharge while the wagon stays parked in the garage.',
      zh: '六边形 36V 磷酸铁锂模组配备醒目橙色铝合金提手与拉链收纳包，车架留置车库或尾箱，仅提电池上楼充电。',
    },
    metric: '36V 12AH',
    image: './media/eng-battery.jpg',
    alt: { en: 'Hexagonal removable LiFePO4 battery pack with orange handle in padded carry pouch', zh: '六边形可拆卸磷酸铁锂电池包与橙色提手特写' },
  },
];

export const COCKPIT_HOTSPOTS: CockpitHotspot[] = [
  {
    id: 'func-btn',
    code: 'A',
    x: 24,
    y: 48,
    title: { en: 'Multi-Function Control Button', zh: '多功能主控按键' },
    ridingAction: {
      en: 'Single tap toggles Low / High speed gears. Double tap activates Cruise Hold. Long press 2s switches headlight beam.',
      zh: '短按切换 L/H 速度挡位；双击锁定定速巡航；长按 2 秒开启/关闭前照大灯。',
    },
    towingAction: {
      en: 'Single tap engages walking-pace Cruise Assist at 3.7 mph so the wagon climbs alongside you effortlessly.',
      zh: '短按启动 6 km/h 跟随定速巡航，爬坡拖行时推车自动匀速跟行。',
    },
    telemetrySpeed: '10.0',
    telemetryMode: { en: 'RIDING · HIGH GEAR', zh: '骑行模式 · 高速挡' },
    telemetryGear: 'H / 4WD',
  },
  {
    id: 'brake-lever',
    code: 'B',
    x: 20,
    y: 26,
    title: { en: 'Electronic & Regen Handbrake Lever', zh: '电子与能量回收手刹拨杆' },
    ridingAction: {
      en: 'Progressive pull triggers front electromagnetic braking plus rear drum engagement and cuts motor torque immediately.',
      zh: '渐进捏合即触发前双电磁刹与后机械鼓刹联动，瞬间切断动力并回收制动能量。',
    },
    towingAction: {
      en: 'Squeeze and latch to engage P-Park Hill Lock when loading heavy coolers on slopes up to 26.5°.',
      zh: '捏紧锁止即可进入 P 挡坡道驻车，26.5° 斜坡装卸重物纹丝不动。',
    },
    telemetrySpeed: '0.0',
    telemetryMode: { en: 'P-PARK · HILL ASSIST', zh: '驻车锁止 · 坡道辅助' },
    telemetryGear: 'PARK',
  },
  {
    id: 'oled-screen',
    code: 'C',
    x: 50,
    y: 44,
    title: { en: '2.4" High-Contrast Color OLED Display', zh: '2.4 寸高对比度彩色仪表屏' },
    ridingAction: {
      en: 'Shows real-time speed, 5-bar LiFePO4 charge state, active drive mode (2WD/4WD), ODO total mileage, and headlight status under direct sun.',
      zh: '强光下清晰显示实时时速、5 格精准电量、2WD/4WD 驱动模式、ODO 总里程与灯光状态。',
    },
    towingAction: {
      en: 'Switches layout automatically to Towing telemetry with torque load indicator and walking cruise icon.',
      zh: '自动切换至拖行仪表视图，直观显示电机扭矩负载与定速巡航图标。',
    },
    telemetrySpeed: '8.4',
    telemetryMode: { en: 'LIVE TELEMETRY · ODO 142 MI', zh: '实时遥测 · 总里程 228 KM' },
    telemetryGear: '4WD AUTO',
  },
  {
    id: 'headlight',
    code: 'D',
    x: 50,
    y: 20,
    title: { en: 'Integrated Trail LED & 130 dB Horn', zh: '集成营地前大灯与 130dB 电喇叭' },
    ridingAction: {
      en: 'Wide-angle low-glare beam illuminates dusk trails and campsite paths; 5-tone horn alerts cyclists on shared tracks.',
      zh: '宽幅防眩光光束照亮黄昏林道与营地小径，5 音效电喇叭清晰提示共享步道行人。',
    },
    towingAction: {
      en: 'Stays usable while parked as a hands-free campsite task light when unpacking after sunset.',
      zh: '日落后驻车卸货时可独立常亮，充当免手持营地照明灯。',
    },
    telemetrySpeed: '6.2',
    telemetryMode: { en: 'NIGHT TRAIL · BEAM ON', zh: '夜行模式 · 大灯已开启' },
    telemetryGear: 'L / 4WD',
  },
  {
    id: 'mode-toggle',
    code: 'E',
    x: 74,
    y: 42,
    title: { en: '2WD / 4WD & Reverse Mode Switch', zh: '两驱/四驱与倒挡切换开关' },
    ridingAction: {
      en: 'Shift on the fly between efficient 2WD on paved paths and high-torque 4WD before hitting steep gravel or grass.',
      zh: '铺装路面一键切两驱省电长续航，遇到砂石草坡随时切换四驱高扭矩模式。',
    },
    towingAction: {
      en: 'Hold reverse toggle to back out of tight campsite parking spots without straining your back.',
      zh: '长按倒挡开关即可轻松从狭窄营位电动倒出，告别费力拉拽。',
    },
    telemetrySpeed: '3.5',
    telemetryMode: { en: 'TOWING · REVERSE ASSIST', zh: '拖行模式 · 电动倒车' },
    telemetryGear: 'REV',
  },
  {
    id: 'throttle',
    code: 'F',
    x: 78,
    y: 62,
    title: { en: 'Precision Hall-Effect Thumb Throttle', zh: '霍尔效应精准拇指油门杆' },
    ridingAction: {
      en: 'Linear millimeter response delivers smooth zero-jerk acceleration from 0 to 10 mph even under full 661 lbs load.',
      zh: '毫米级线性响应，满载 300 kg 时起步依旧柔和无窜动，丝滑加速至 16 km/h。',
    },
    towingAction: {
      en: 'Feather lightly with one thumb while walking beside the handle to match your natural stride uphill.',
      zh: '单手轻推即可精准匹配你的步行速度，重装上坡如履平地。',
    },
    telemetrySpeed: '9.6',
    telemetryMode: { en: 'THROTTLE · TORQUE 78%', zh: '油门输出 · 扭矩 78%' },
    telemetryGear: 'H / 4WD',
  },
];

export const SCENARIOS: ScenarioCard[] = [
  {
    id: 'camping',
    title: { en: 'Overlanding & Basecamp', zh: '重装露营与营地转运' },
    summary: {
      en: 'Haul tent, cooler, power station, and chairs in one quiet trip from trailhead to ridge.',
      zh: '帐篷、保温箱、户外电源与桌椅一车装完，从停车场静音直达营地。',
    },
    image: './media/scene-camping.jpg',
    span: 'wide',
  },
  {
    id: 'fishing',
    title: { en: 'Shore & Pier Fishing', zh: '海钓与岸钓装备站' },
    summary: {
      en: 'Mount dual rod racks and live-well coolers across compacted beach paths and rocky jetties.',
      zh: '加挂双钓竿架与冰桶，稳健穿行海岸压实砂路与防波堤。',
    },
    image: './media/scene-fishing.jpg',
    span: 'tall',
  },
  {
    id: 'golf',
    title: { en: 'Dawn Golf Course Caddy', zh: '高尔夫球场随行球车' },
    summary: {
      en: 'Whisper-quiet turf-friendly tires carry two full tour bags across 18 holes without sweat.',
      zh: '静音宽胎不伤果岭草皮，轻松承载双人全套球包走完 18 洞。',
    },
    image: './media/scene-golf.jpg',
    span: 'tall',
  },
  {
    id: 'tailgate',
    title: { en: 'Tailgating, Markets & Yard', zh: '户外派对、市集与庭院搬运' },
    summary: {
      en: 'Convert the reinforced top board into a quick seat at festivals, sports fields, or weekend markets.',
      zh: '翻上加固坐板即变身音乐节与球场补给站，周末市集与庭院园艺同样得心应手。',
    },
    image: './media/scene-tailgate.jpg',
    span: 'wide',
  },
];

export const TERRAIN_GUIDE = {
  best: [
    { en: 'Paved & Asphalt Roads', zh: '沥青与铺装路面' },
    { en: 'Firm Turf & Park Grass', zh: '坚实草坪与球场草地' },
    { en: 'Compacted Dirt Trails', zh: '压实林间泥土步道' },
    { en: 'Stone & Brick Walkways', zh: '石板与砖石小径' },
    { en: 'Compacted Forest Gravel', zh: '压实碎石林道' },
  ],
  avoid: [
    { en: 'Deep Dry Soft Sand', zh: '松软深沙海滩' },
    { en: 'Boggy Swamp Mud', zh: '泥泞沼泽烂泥地' },
    { en: 'Slick Flooded Wet Grass', zh: '积水打滑湿草陡坡' },
    { en: 'Deep Loose Unpacked Soil', zh: '深度松散浮土' },
  ],
};

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: 'side-pocket',
    name: { en: 'KORVA R-Series Modular Side Pocket', zh: 'KORVA R 系列模块化战术侧袋' },
    category: 'storage',
    priceUsd: 79,
    compatibility: 'KORVA R4 / R2',
    description: {
      en: 'Quick-clip ballistic organizer for water bottles, headlamps, and camp tools.',
      zh: '快拆防泼水牛津布侧挂包，随手收纳水壶、营地灯与常用工具。',
    },
    image: './media/acc-side-pocket.jpg',
  },
  {
    id: 'tag-along-trailer',
    name: { en: 'Tag-Along Cargo Trailer', zh: 'Tag-Along 拖挂副车' },
    category: 'towing',
    priceUsd: 389,
    compatibility: 'KORVA R4 / R2',
    description: {
      en: 'Doubles your expedition cargo volume with a zero-slop steel tow hitch linkage.',
      zh: '配备高强度钢制拖车连杆，一秒将单次运载容积翻倍。',
    },
    image: './media/acc-trailer.jpg',
  },
  {
    id: 'fishing-rod-rack',
    name: { en: 'Dual Anodized Rod Rack', zh: '双孔阳极氧化钓竿架' },
    category: 'storage',
    priceUsd: 68,
    compatibility: 'All KORVA R-Series & Air',
    description: {
      en: 'CNC clamp mounts securely to rear frame rails to keep long surf rods upright.',
      zh: 'CNC 夹具直锁后车架，行进间稳固直立保护长尺海竿与路亚竿。',
    },
    image: './media/acc-rod-rack.jpg',
  },
  {
    id: 'spare-battery',
    name: { en: '36V 12Ah Spare LiFePO4 Pack', zh: '36V 12Ah 备用磷酸铁锂电池' },
    category: 'power',
    priceUsd: 299,
    compatibility: 'KORVA R4 / R2',
    description: {
      en: 'Double your weekend range with a second grab-and-go battery in padded travel case.',
      zh: '自带拉链防护收纳包，多日露营现场秒换满电续航翻倍。',
    },
    image: './media/acc-battery.jpg',
  },
  {
    id: 'sitting-board',
    name: { en: 'Reinforced Riding Seat Board', zh: '加固骑行兼营地桌坐板' },
    category: 'comfort',
    priceUsd: 119,
    compatibility: 'KORVA R4 / R2',
    description: {
      en: 'Rigid aluminum-core bench deck doubles as a stable riding perch or camp prep table.',
      zh: '铝合金加强内芯，骑行时稳固承托，抵达营地即变平整操作台。',
    },
    image: './media/acc-seat-board.jpg',
  },
  {
    id: 'weather-cover',
    name: { en: 'IPX6 Storm Protective Cover', zh: 'IPX6 全天候防尘防雨罩' },
    category: 'comfort',
    priceUsd: 59,
    compatibility: 'All KORVA Models',
    description: {
      en: 'Tailored matte ripstop shell with cinch hem keeps gear dry overnight at basecamp.',
      zh: '定制防撕裂哑光面料配抽绳锁边，营地过夜全面隔绝露水与暴雨。',
    },
    image: './media/acc-cover.jpg',
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Liam Johnson',
    role: { en: 'Overland Camper, Oregon', zh: '俄勒冈州重装露营玩家' },
    quote: {
      en: 'Loaded two Yeti coolers, our canvas tent, and firewood up a gravel ridge without breaking a sweat. Worth every cent.',
      zh: '装满两个保温箱、棉布帐篷和柴火爬上碎石营地坡道毫不费力，彻底改变了我们的露营体验。',
    },
  },
  {
    id: 'r2',
    name: 'Harper Robinson',
    role: { en: 'Solo Camper, Colorado', zh: '科罗拉多州独行露营者' },
    quote: {
      en: 'As a solo camper, hauling 180 pounds of gear used to take four exhausting trips. Now it is one quiet ride.',
      zh: '以前一个人搬运 80 公斤装备要来回跑四趟，现在一次静音骑行全部搞定，折进尾箱也很顺手。',
    },
  },
  {
    id: 'r3',
    name: 'Ava Young',
    role: { en: 'Coastal Angler, California', zh: '加州海岸垂钓爱好者' },
    quote: {
      en: 'The 4WD suspension handles uneven jetty paths like a mini rover, and pulling the battery out to charge indoors is genius.',
      zh: '四驱避震走不平防波堤稳如小型越野车，可拆卸电池包拎进屋充电的设计非常贴心。',
    },
  },
  {
    id: 'r4',
    name: 'Kenji Takahashi',
    role: { en: 'Family Glamping Host, Nagano', zh: '长野家庭露营用户' },
    quote: {
      en: 'Zero plastic rattle, clean hidden cables, and the Hill Assist brake holds rock solid while the kids climb off.',
      zh: '全车没有廉价塑料异响，隐藏走线很利落，坡道驻车锁止在孩子上下车时非常安心。',
    },
  },
  {
    id: 'r5',
    name: 'Marcus Weber',
    role: { en: 'Golf & Yard Owner, Bavaria', zh: '巴伐利亚高尔夫与庭院用户' },
    quote: {
      en: 'Quiet on morning fairways and strong enough to move patio stones on Sunday. Built like industrial equipment.',
      zh: '清晨球场行驶极其安静，周末庭院搬运石板也有充足扭矩，做工完全是工业装备水准。',
    },
  },
];

export const CERTIFICATIONS = [
  { code: 'UL', region: 'US Safety' },
  { code: 'FCC', region: 'US EMC' },
  { code: 'CE', region: 'EU Directive' },
  { code: 'RoHS', region: 'Eco Material' },
  { code: 'UKCA', region: 'UK Standard' },
  { code: 'PSE', region: 'Japan Electric' },
  { code: 'RCM', region: 'AU / NZ' },
  { code: 'CCC', region: 'China Cert' },
  { code: 'UN38.3', region: 'Battery Transport' },
];

export const FAQS: { id: string; q: BiText; a: BiText }[] = [
  {
    id: 'faq-shipping',
    q: { en: 'How fast is shipping and how much assembly is required?', zh: '发货速度如何？收到后需要复杂组装吗？' },
    a: {
      en: 'Orders dispatch free from regional warehouses in the US, UK, Germany, Japan, and Australia (typically 3 to 6 business days). Your wagon arrives 95% pre-assembled; just unfold, lock the handlebar stem, and clip in the battery.',
      zh: '美国、英国、德国、日本与澳大利亚本地仓直发免运费（通常 3 至 6 个工作日送达）。整车出厂已完成 95% 预装，开箱展开车架、锁紧车把并装入电池即可出发。',
    },
  },
  {
    id: 'faq-warranty',
    q: { en: 'What does the 1-year warranty cover?', zh: '一年质保包含哪些核心部件？' },
    a: {
      en: 'Every KORVA wagon includes a 1-year comprehensive warranty covering the 6061 aluminum frame, brushless hub motors, controller, OLED display, and LiFePO4 battery pack, backed by direct online engineering support.',
      zh: '每台 KORVA 整车均享有一年全面质保，涵盖 6061 铝制车架、无刷轮毂电机、控制器、OLED 仪表屏及磷酸铁锂电池模组，并提供在线工程团队技术支持。',
    },
  },
  {
    id: 'faq-rain',
    q: { en: 'Can I wash the wagon or ride it in light rain?', zh: '可以在小雨天使用或直接冲洗车身吗？' },
    a: {
      en: 'Yes. With internal hidden wiring and an IPX5 weather-sealed drivetrain, KORVA R4, R2, and Air shrug off rain showers, wet grass, and low-pressure hose rinsing. Avoid submerging the hub axles in deep standing water.',
      zh: '可以。依托隐藏式走线与 IPX5 防水密封电驱，KORVA R4、R2 与 Air 可放心应对小雨、湿草地及低压水枪冲洗；请避免将轮毂电机轴心完全浸入深积水中。',
    },
  },
  {
    id: 'faq-flight',
    q: { en: 'Can the battery be carried on commercial airplanes?', zh: '电池是否支持随民航航班托运或携带？' },
    a: {
      en: 'The standard 36V 12Ah (432Wh) and 8Ah (288Wh) LiFePO4 batteries exceed the 160Wh airline cabin limit. If you travel by air, choose the No-Battery package and source or rent a regional UN38.3 pack at your destination.',
      zh: '标配 36V 12Ah（432Wh）与 8Ah（288Wh）电池容量超过民航 160Wh 上机限制。如有跨国航空出行需求，可选购无电池版并在目的地配用合规 UN38.3 电池包。',
    },
  },
];
