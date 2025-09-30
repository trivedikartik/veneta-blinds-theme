import React from 'react';
import styled from 'styled-components'

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getBaseProduct } from '../../../helpers/getBaseProduct';
import { getCurtainRailHexColour } from '../../../helpers/getHexColorCode';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { throwError } from '../../../helpers/throwError';
import { ProductBuilderMachineEvent } from '../../../types';
import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour, SelectorItem } from '../../Common/Selector';
import { SectionContent } from './SectionContent';

type OnClick = (
  trackColour: string,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (trackColour, send) => () =>
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      trackColour,
    },
  });

  const Wrapper = styled.div`
  min-width: 300px;
  max-width: 100%;
  text-align: center;

  .keen-slider-selector__slide {
    min-width: 45px !important; 
    max-width: 45px !important;
    margin: 0 5px; 
  }
  @media (min-width: 1441px) {
    padding: 0px 52px;
  }
  @media (max-width: 1440px) {
    padding: 0px 25px;
  }
`;

export const TrackColour = () => {
  const [state, send] = useService(productBuilderMachine);
  const baseProduct = getBaseProduct(state.context);
  const trackColourOptions = baseProduct
    ? baseProduct.metafields.track_colour || []
    : [];
  const { trackColour } = state.context.custom;

  if (!Array.isArray(trackColourOptions) || trackColourOptions.length === 0) {
    if (isCurrentState('trackColour', state)) {
      throwError(state);
    }
  }

  return (
    <Wrapper>
      <Heading>Track Colour</Heading>
      <Selector isSlider={true} isColorPicker={true}>
        {trackColourOptions.map(option => {
          return (
            <SelectorColour
              isSelected={option === trackColour}
              onClick={onClick(option, send)}
              key={option}
              colourName={option}
              colourCode={getCurtainRailHexColour(option)}
              colourSwatch={''}
            />
          );
        })}
      </Selector>
      <Caption>{trackColour}</Caption>
    </Wrapper>
  );
};
