export type BaseHoneycombProductType = typeof BASE_HONEYCOMB_PRODUCT_TYPES[number];
export type HoneycombProductType = typeof HONEYCOMB_PRODUCT_TYPES[number];

export type BaseRollerProductType = typeof BASE_ROLLER_PRODUCT_TYPES[number];
export type RollerProductType = typeof ROLLER_PRODUCT_TYPES[number];

export type BaseShutterProductType = typeof BASE_SHUTTER_PRODUCT_TYPES[number];
export type ShutterProductType = typeof SHUTTER_PRODUCT_TYPES[number];

export type BaseVenetianBlinds = typeof BASE_VENETIAN_BLINDS_PRODUCT_TYPES[number];
export type VenetianBlindsProductType = typeof VENETIAN_BLINDS_PRODUCT_TYPES[number];

export type BaseRomanBlinds = typeof BASE_ROMAN_BLINDS_PRODUCT_TYPES[number];
export type RomanBlindsProductType = typeof ROMAN_BLINDS_PRODUCT_TYPES[number];

export type BaseCurtain = typeof BASE_CURTAIN_PRODUCT_TYPES[number];
export type CurtainProductType = typeof CURTAIN_PRODUCT_TYPES[number];

export type ProductType =
  | HoneycombProductType
  | RollerProductType
  | ShutterProductType
  | VenetianBlindsProductType
  | RomanBlindsProductType
  | CurtainProductType;

export const BASE_HONEYCOMB_PRODUCT_TYPES = [
  'Honeycomb Day Night',
  'Honeycomb Skylight',
  'Honeycomb Smartfit',
  'Honeycomb Smartfit Totalshade',
  'Honeycomb SmartView',
  'Honeycomb Standard',
  'Honeycomb Vertical',
  'Honeycomb Vertical Day Night',
] as const;

export const HONEYCOMB_PRODUCT_TYPES = [
  'Honeycomb Day/Night Corded',
  'Honeycomb Day/Night Cordless',
  'Honeycomb Day/Night Motorised',
  'Honeycomb Skylight',
  'Honeycomb Smartfit',
  'Honeycomb Smartfit Totalshade',
  'Honeycomb SmartFit Day Night',
  'Honeycomb Dual View Corded',
  'Honeycomb Dual View Cordless',
  'Honeycomb Dual View Motorised',
  'Honeycomb Standard Corded',
  'Honeycomb Standard Cordless',
  'Honeycomb Standard Cordloop',
  'Honeycomb Standard Motorised',
  'Honeycomb Vertical Day/Night',
  'Honeycomb Vertical',
] as const;

export const BASE_ROLLER_PRODUCT_TYPES = [
  'Roller Blind Day/Night Chainless',
  'Roller Blind Day/Night Chain',
  'Roller Blind Single Chain',
  'Roller Blind Single Chainless',
  'Roller Blind Essentials Chain',
] as const;

export const ROLLER_PRODUCT_TYPES = [
  'Roller Blind Day/Night Chain',
  'Roller Blind Day/Night Chainless',
  'Roller Blind Single Chain',
  'Roller Blind Single Chainless',
  'Roller Blind Essentials Chain',
  'Roller Blind Premium Chain'
] as const;

export const BASE_SHUTTER_PRODUCT_TYPES = [
  'Tecwood Plantation Shutter',
] as const;

export const SHUTTER_PRODUCT_TYPES = ['Tecwood Plantation Shutter'] as const;

export const BASE_VENETIAN_BLINDS_PRODUCT_TYPES = [
  'Venetian Timber',
  'Venetian PVC',
  'Venetian Aluminium',
] as const;

export const VENETIAN_BLINDS_PRODUCT_TYPES = [
  'Venetian PVC Corded',
  'Venetian PVC Cordless',
  'Venetian Timber Corded',
  'Venetian Timber Cordless',
  'Venetian Aluminium',
] as const;

export const BASE_ROMAN_BLINDS_PRODUCT_TYPES = [
  'Roman Blinds Chain',
  'Roman Blinds Chainless',
] as const;

export const ROMAN_BLINDS_PRODUCT_TYPES = [
  'Roman Blinds Chain',
  'Roman Blinds Chainless',
] as const;

export const BASE_CURTAIN_PRODUCT_TYPES = ['Curtain', 'Sheer Curtain'] as const;

export const CURTAIN_PRODUCT_TYPES = ['Curtain', 'Sheer Curtain'] as const;
