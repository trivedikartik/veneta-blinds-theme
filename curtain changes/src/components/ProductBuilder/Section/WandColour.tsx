import React from 'react';
import { useService } from '@xstate/react';
import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { ProductBuilderMachineEvent } from '../../../types';
import { Caption } from '../../Common/Caption';
import { Extra } from '../../Common/Extra';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorItem } from '../../Common/Selector';
import { SectionContent } from './SectionContent';

type OnClick = (
  wand_colour: string | number,
  price: number,
  variantId: number,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (wand_colour, price, variantId, send) => () => {
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      wand_colour,
      wand_colour_variant_id: variantId,
    } as any,
  });
};

export const WandColour = () => {
  const [state, send] = useService(productBuilderMachine);
  const { custom: { wand_colour, measurements, wand_option }, wandblack, wandwhite } = state.context;

  // Set default white wand selection if no wand is selected AND wand option is Yes
  React.useLayoutEffect(() => {
    if ((!wand_colour || wand_colour === '') && wand_option === 'Yes') {
      send({
        type: 'UPDATE_CUSTOM',
        custom: {
          wand_colour: 'white',
          wand_colour_variant_id: 44550395494591,
        },
      });
    } else if (wand_option === 'No') {
      // Clear wand colour when wand option is No
      send({
        type: 'UPDATE_CUSTOM',
        custom: {
          wand_colour: 'no',
          wand_colour_variant_id: undefined as any,
          wand_colour_price: 0 as any,
        },
      });
    }
  }, [wand_option, wand_colour]);

  // Calculate which wand variant to show (simplified for single variant products)
  const getWandColourOptions = () => {
    const options: Array<{
      id: string;
      title: string;
      price: number;
      variantId: number;
    }> = [];
    
    // Add black wand option (single variant)
    if (wandblack && Array.isArray(wandblack) && wandblack.length > 0) {
      const blackProduct = wandblack[0];
      if (blackProduct && blackProduct.variants && Array.isArray(blackProduct.variants) && blackProduct.variants.length > 0) {
        const selectedVariant = blackProduct.variants[0]; // Use first (and only) variant
        if (selectedVariant) {
          options.push({
            id: 'black',
            title: selectedVariant.name || `Black - ${selectedVariant.title}`,
            price: selectedVariant.price,
            variantId: selectedVariant.id
          });
        }
      }
    }
    
    // Add white wand option (single variant)
    if (wandwhite && Array.isArray(wandwhite) && wandwhite.length > 0) {
      const whiteProduct = wandwhite[0];
      if (whiteProduct && whiteProduct.variants && Array.isArray(whiteProduct.variants) && whiteProduct.variants.length > 0) {
        const selectedVariant = whiteProduct.variants[0]; // Use first (and only) variant
        if (selectedVariant) {
          options.push({
            id: 'white',
            title: selectedVariant.name || `White - ${selectedVariant.title}`,
            price: selectedVariant.price,
            variantId: selectedVariant.id
          });
        }
      }
    }
    
    return options;
  };

  const wandColourOptions = getWandColourOptions();

  return (
    <SectionContent>
      <Heading>Wand Colour</Heading>
      <Caption>
        Choose your preferred wand colour for operating the blind.
      </Caption>
      <Selector>
        {wandColourOptions.map(option => {
          const { id, title, price, variantId } = option;
          return (
            <SelectorItem
              isSelected={wand_colour === id || (wand_colour === '' && id === 'white')}
              onClick={onClick(id, price, variantId, send)}
              key={`${id}-${variantId}`}
            >
              {title} <Extra> + {getFormatedPrice(price)} </Extra>
            </SelectorItem>
          );
        })}
      </Selector>
    </SectionContent>
  );
};
