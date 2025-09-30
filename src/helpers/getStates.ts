import {
  ProductBuilderMachineContext,
  ProductBuilderMachineState,
} from '../types';
import { getCommonStatesFromProducts } from './getCommonStatesFromProducts';
import { getProductType } from './getProductType';
import { getStatesForProductType } from './getStatesForProductType';
import { lightGuardsStatePostProcess } from './lightGuards';
import { trackColourPostProcess } from './trackColor';
import { singleCordedWatson } from '../constants/states/rollerStates';

type GetStates = (
  context: ProductBuilderMachineContext,
) => ProductBuilderMachineState[];

export const getStates: GetStates = context => {
  const productType = getProductType(context);
  let rollerPremiumCorded = context.products.filter(ele =>
    ele.tags?.includes(`Material: ${context?.custom?.materialType}`) &&
    ele.tags?.includes(`${context?.custom?.colour}`) &&
    ele?.metafields?.supplier !== undefined
  )
  let states = productType
    ? getStatesForProductType(productType)
    : getCommonStatesFromProducts(context.products);

  if (productType === "Roller Blind Essentials Chain" && rollerPremiumCorded?.length > 0) {
    states = ['materialType', 'colour', 'bracketColour', 'fitting', 'measurements', 'rollDirection', 'chainType', 'chainPosition', 'roomName', 'complete'];
  }

  if (productType === "Roller Blind Single Chain" && rollerPremiumCorded?.length > 0) {
    states = singleCordedWatson;
  }
  if (productType) {
    states = lightGuardsStatePostProcess(productType, context, states);
    states = trackColourPostProcess(productType, context, states);
  }

  return states;
};
