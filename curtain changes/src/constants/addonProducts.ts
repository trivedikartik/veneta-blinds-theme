import { AddonProductStates } from '../types';

export const addonProductStates: AddonProductStates = [
  'measureInsurance',
  'powerSupply',
  'remoteControl',
  'extensionPole',
  'wifiHub',
  'smartRelease',
  'fascia',
  'lightGuards',
  'venetianValance',
  'ceilingMountPleatedCurtainRail',
  'faceMountPleatedCurtainRail',
  'ceilingMountWaveFoldCurtainRail',
  'faceMountWaveFoldCurtainRail',
  'stainlessSteelChain',
];

export type AddonProductState = typeof addonProductStates[number];
