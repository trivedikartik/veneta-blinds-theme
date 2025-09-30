import { BaseHoneycombProductType } from '../constants/productTypes';
import { ProductBuilderMachineContext } from '../types';

export const isVerticalDayNight = ({
  products,
}: ProductBuilderMachineContext) => {
  const verticalDayNightBaseProductType: BaseHoneycombProductType =
    'Honeycomb Vertical Day Night';
  return products[0].type.includes(verticalDayNightBaseProductType);
};
