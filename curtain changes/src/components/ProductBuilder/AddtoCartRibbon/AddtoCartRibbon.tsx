import React from 'react';
import styled from 'styled-components';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { ProductWithMeasurements } from '../../../types';
import { Button } from '../../Common/Button';
import { AddtoCart } from '../../Icon';
import { TWindow } from '../../../types';

const StyledAddtoCartRibbon = styled.div`
  z-index: 99;
  display: inline-flex;
  height: 70px;
  width: 100%;
  bottom: 0px;
  position: fixed;
  padding: 0 50px;
  background: #fbd402 0% 0% no-repeat padding-box;
  background: #fbd402 0% 0% no-repeat padding-box;
  align-items: center;

  button {
    display: inline-flex;
    align-items: center;
    border: 2px solid #1b3155;
    border-radius: 10px;
    margin: auto;
    text-transform: uppercase;
    font: normal normal bold 18px/22px Lato;
    padding: 0 2rem;
    justify-content: center;
    width: 296px;

    svg {
      max-width: 49px;
    }
  }

  span {
    min-width: 49px;
  }

  @media (min-width: 768px) {
    height: 80px;
    position: absolute;

    button {
      width: auto;
    }
  }
`;

const StyledProductPriceWrapper = styled.div`
  margin: auto;
  font: normal normal bold 18px/22px Lato;
  display: none;

  @media (min-width: 768px) {
    display: inline;
    position: relative;
  }
`;

export const AddtoCartRibbon = () => {
  const [state, send] = useService(productBuilderMachine);
  const { custom, productWithMeasurements, wandblack, wandwhite } = state.context;
  const _window = window as TWindow;

  let dayNightBracketsPrice = 0;
  if (_window.dayNightBrackets !== undefined && window.location.pathname.includes('roller-day-night')){
    dayNightBracketsPrice = _window.dayNightBrackets[0].first_available_variant.price;
  }

  let displayPrice = 0;
  let measureInsurancePrice = (custom.measureInsurancePrice || 0) as number;
  let fasciaPrice = (custom.fasciaPrice || 0) as number;
  let smartReleasePrice = (custom.smartReleasePrice || 0) as number;
  let lightGuardPrice = (custom.lightGuardPrice || 0) as number;
  let honeycombVerticalCentreOpeningSurchargePrice = (custom.honeycombVerticalCentreOpeningSurchargePrice ||
    0) as number;
  let venetianValancePrice = (custom.venetianValancePrice || 0) as number;
  let trackPrice = (custom.trackPrice || 0) as number;
  let extensionPolePrice = (custom.extensionPolePrice || 0) as number;
  let stainlessSteelChainPrice = (custom.stainlessSteelChainPrice ||
    0) as number;
  // Calculate wand colour price dynamically from variant data
  const getWandColourPrice = () => {
    // Use stored price if available, otherwise calculate from variant data
    if (custom.wand_colour_price && custom.wand_colour_price > 0) {
      console.log(`🔧 Ribbon Using stored wand price: ${custom.wand_colour_price}`);
      return custom.wand_colour_price;
    }
    
    if (!custom.wand_colour || custom.wand_colour === 'no') return 0;
    
    const selectedWand = custom.wand_colour === 'white' ? wandwhite : wandblack;
    if (selectedWand?.[0]?.variants?.[0]) {
      console.log(`🔧 Ribbon Calculating wand price from variant data: ${selectedWand[0].variants[0].price}`);
      return selectedWand[0].variants[0].price;
    }
    return 0;
  };
  
  let wandColourPrice = getWandColourPrice();
  let trackColourPrice = (custom.track_colour_price || 0) as number;
  let liningColourPrice = ((custom as any).lining_colour_price || 0) as number;
  
  // Fix dual track pricing: Use track colour price if available, otherwise use basic track price
  if (trackColourPrice > 0) {
    console.log(`🔧 Track pricing fix: trackPrice=${trackPrice}, trackColourPrice=${trackColourPrice}`);
    trackPrice = 0; // Zero out basic track price since track colour price includes it
    console.log(`✅ After fix: trackPrice=${trackPrice}, trackColourPrice=${trackColourPrice}`);
  }
  
  let highestPrice = 0;

  if (
    productWithMeasurements !== null &&
    typeof productWithMeasurements !== 'string' &&
    productWithMeasurements.data.length > 1
  ) {
    const airFreight = productWithMeasurements.data.filter(
      (product: ProductWithMeasurements) =>
        product.attributes.freight === 'air',
    );
    highestPrice = parseFloat(airFreight[0].attributes.price) * 100;
    highestPrice =
      custom.configuration && custom.configuration.includes('Centre Opening')
        ? highestPrice * 2
        : highestPrice;
    highestPrice =
          window.location.pathname.includes('roller-day-night')
          ? highestPrice + (parseFloat(airFreight[1].attributes.price) * 100) + dayNightBracketsPrice
          : highestPrice;
  } else if (
    productWithMeasurements !== null &&
    typeof productWithMeasurements !== 'string' &&
    productWithMeasurements.data.length === 1
  ) {
    highestPrice =
      parseFloat(productWithMeasurements.data[0].attributes.price) * 100;
    highestPrice =
      custom.configuration && custom.configuration.includes('Centre Opening')
        ? highestPrice * 2
        : highestPrice;
    highestPrice =
          window.location.pathname.includes('roller-day-night')
          ? highestPrice + (parseFloat(productWithMeasurements.data[1].attributes.price) * 100) + dayNightBracketsPrice
          : highestPrice;
  }

  let blindPrice =
    custom.dynamicPrice > 0
      ? ((custom.dynamicPrice * 100) as number)
      : highestPrice;
  displayPrice =
    measureInsurancePrice +
    fasciaPrice +
    smartReleasePrice +
    lightGuardPrice +
    venetianValancePrice +
    trackPrice +
    extensionPolePrice +
    stainlessSteelChainPrice +
    honeycombVerticalCentreOpeningSurchargePrice +
    wandColourPrice +
    trackColourPrice +
    liningColourPrice +
    blindPrice;

  return (
    <>
      {state.matches('complete') && (
        <StyledAddtoCartRibbon>
          <Button
            onClick={() => {
              send({ type: 'ADD_TO_CART' });
            }}
            disabled={
              state.event.type === 'ADD_TO_CART' ||
              state.event.type ===
                'done.invoke.productBuilder.complete.loading:invocation[0]'
            }
          >
            <span>
              <AddtoCart />
            </span>
            <span>Add to cart</span>
          </Button>
          <StyledProductPriceWrapper>
            {getFormatedPrice((displayPrice / 100).toString())}
          </StyledProductPriceWrapper>
        </StyledAddtoCartRibbon>
      )}
    </>
  );
};
