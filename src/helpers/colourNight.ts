import { ProductBuilderMachineContext } from '../types';
import { getBaseProduct } from './getBaseProduct';

type GetColourNightOptions = (
  context: ProductBuilderMachineContext,
) => string[];

export const getColourNightOptions: GetColourNightOptions = context => {
  const baseProduct = getBaseProduct(context);
  if (!baseProduct) return [];
  const {
    metafields: { night_colour },
  } = baseProduct;
  return night_colour ? night_colour : [];
};
