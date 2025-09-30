import { CurtainProductType } from '../../constants/productTypes';
import { ProductBuilderMachineState } from '../../types';

type CurtainStatesByProductType = {
  [key in CurtainProductType]: ProductBuilderMachineState[];
};

export const allCurtainStates: ProductBuilderMachineState[] = [
  'pleatType',
  'colour',
  'lining',
  'fitting',
  'configuration',
  'measurements',
  // 'measureInsurance',
  'track',
  'trackColour',
  'roomName',
  // 'shipping',
  'complete',
];

const curtainsStates = allCurtainStates.filter(state => {
  const curtainsExcludeList: ProductBuilderMachineState[] = [];
  return !curtainsExcludeList.includes(state);
});

const luxurySheerStates = allCurtainStates.filter(state => {
  const luxurySheerExcludeList: ProductBuilderMachineState[] = ['lining'];
  return !luxurySheerExcludeList.includes(state);
});

export const curtainStatesByProductType: CurtainStatesByProductType = {
  Curtain: curtainsStates,
  'Sheer Curtain': luxurySheerStates,
};
