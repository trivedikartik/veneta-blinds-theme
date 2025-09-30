import { ProductBuilderMachineContext } from '../types';
import { getBaseProduct } from './getBaseProduct';

type GetPowerSupplyOptions = (
  context: ProductBuilderMachineContext,
) => string[];

export const getPowerSupplyOptions: GetPowerSupplyOptions = context => {
  const baseProduct = getBaseProduct(context);
  if (!baseProduct) return [];
  const {
    metafields: { power_supply },
  } = baseProduct;
  return power_supply ? power_supply : [];
};
