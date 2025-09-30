import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getBaseProduct } from '../../../helpers/getBaseProduct';
import { getCurtainRailHexColour } from '../../../helpers/getHexColorCode';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { throwError } from '../../../helpers/throwError';
import { ProductBuilderMachineEvent } from '../../../types';
import { Caption } from '../../Common/Caption';
import { Extra } from '../../Common/Extra';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour, SelectorItem } from '../../Common/Selector';
import { SectionContent } from './SectionContent';

type OnClick = (
  trackColour: string,
  variantId: number,
  price: number,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (trackColour, variantId, price, send) => () => {
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      trackColour,
      track_colour_variant_id: variantId,
      track_colour_price: price,
    } as any,
  });
};

export const TrackColour = () => {
  const [state, send] = useService(productBuilderMachine);
  const baseProduct = getBaseProduct(state.context);
  const { custom: { trackColour, measurements }, trackblack, trackwhite } = state.context;
  
  // Calculate track colour options directly from context data (like WandColour)
  const getTrackColourOptions = () => {
    const options: Array<{
      id: string;
      title: string;
      price: number;
      variantId: number;
    }> = [];
    
    // Add black track option
    if (trackblack && Array.isArray(trackblack) && trackblack.length > 0) {
      const blackProduct = trackblack[0];
      if (blackProduct && blackProduct.variants && Array.isArray(blackProduct.variants) && blackProduct.variants.length > 0) {
        // Find variant that covers the required width based on measurements
        const [width] = measurements ? measurements.split('x').map((v: string) => parseInt(v)) : [0];
        const selectedVariant = width ? blackProduct.variants.find(variant => {
          const variantWidth = parseInt(variant.title.replace('mm', ''));
          return variantWidth >= width;
        }) || blackProduct.variants[0] : blackProduct.variants[0]; // Fallback to first if no match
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
    
    // Add white track option
    if (trackwhite && Array.isArray(trackwhite) && trackwhite.length > 0) {
      const whiteProduct = trackwhite[0];
      if (whiteProduct && whiteProduct.variants && Array.isArray(whiteProduct.variants) && whiteProduct.variants.length > 0) {
        // Find variant that covers the required width based on measurements
        const [width] = measurements ? measurements.split('x').map((v: string) => parseInt(v)) : [0];
        const selectedVariant = width ? whiteProduct.variants.find(variant => {
          const variantWidth = parseInt(variant.title.replace('mm', ''));
          return variantWidth >= width;
        }) || whiteProduct.variants[0] : whiteProduct.variants[0]; // Fallback to first if no match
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
  
  const trackColourOptions = getTrackColourOptions();
  
  // Fallback to metafield options for backward compatibility
  const metafieldOptions = baseProduct
    ? baseProduct?.metafields.track_colour || []
    : [];
  
  // Use dynamic options if available, otherwise fallback to metafield options
  const displayOptions = trackColourOptions.length > 0 
    ? trackColourOptions.map(option => option.id)
    : metafieldOptions;
    
  const selectedOption = trackColourOptions.find(option => option.id === trackColour);

  // Preselect 'White' when entering this step if available and nothing selected yet
  React.useLayoutEffect(() => {
    const onTrackColourStep = isCurrentState('trackColour', state);
    if (
      onTrackColourStep &&
      (!trackColour || trackColour === '') &&
      Array.isArray(displayOptions) &&
      displayOptions.length > 0 &&
      displayOptions.includes('white')
    ) {
      const whiteOption = trackColourOptions.find(option => option.id === 'white');
      if (whiteOption) {
        send({
          type: 'UPDATE_CUSTOM',
          custom: {
            trackColour: 'white',
            track_colour_variant_id: whiteOption.variantId,
            track_colour_price: whiteOption.price,
          } as any,
        });
      } else {
        send({
          type: 'UPDATE_CUSTOM',
          custom: {
            trackColour: 'white',
          },
        });
      }
    }
  }, [state.value, trackColour, displayOptions, trackColourOptions]);

  if (!Array.isArray(displayOptions) || displayOptions.length === 0) {
    if (isCurrentState('trackColour', state)) {
      throwError(state);
    }
  }

  return (
    <SectionContent>
      <Heading>Track Colour</Heading>
      <Selector isSlider={true} isColorPicker={true}>
        {displayOptions.map(option => {
          const optionData = trackColourOptions.find(opt => opt.id === option);
          return (
            <SelectorColour
              isSelected={option === trackColour}
              onClick={optionData 
                ? onClick(option, optionData.variantId, optionData.price, send)
                : onClick(option, 0, 0, send)
              }
              key={option}
              colourName={optionData ? optionData.title : option}
              colourCode={getCurtainRailHexColour(option)}
              colourSwatch={''}
            />
          );
        })}
      </Selector>
      <Caption>{selectedOption ? selectedOption.title : trackColour}</Caption>
      {/* {selectedOption && (
        <Extra>{getFormatedPrice(selectedOption.price)}</Extra>
      )} */}
    </SectionContent>
  );
};
