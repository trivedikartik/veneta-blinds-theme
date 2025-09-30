import { ProductBuilderMachineContext } from '../types';
import { getBaseProduct } from './getBaseProduct';

type GetRemoteControlOptions = (
  context: ProductBuilderMachineContext,
) => string[];

export const getRemoteControlOptions: GetRemoteControlOptions = context => {
  const baseProduct = getBaseProduct(context);
  if (!baseProduct) return [];
  const {
    metafields: { remote_control },
  } = baseProduct;
  return remote_control ? remote_control : [];
};
