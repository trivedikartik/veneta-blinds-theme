import { BaseHoneycombProductType } from '../constants/productTypes';
import { ProductBuilderMachineContext } from '../types';

export const isHoneycombVertical = ({
  products,
}: ProductBuilderMachineContext) => {
  const honeycombVerticalBaseProductType: BaseHoneycombProductType =
    'Honeycomb Vertical';
  return products[0].type.includes(honeycombVerticalBaseProductType);
};
