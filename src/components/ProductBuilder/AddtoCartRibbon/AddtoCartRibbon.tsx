import React from 'react';
import styled from 'styled-components';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { ProductWithMeasurements } from '../../../types';
import { Button } from '../../Common/Button';
// import { AddtoCart } from '../../Icon';
import { TWindow } from '../../../types';

const StyledAddtoCartRibbon = styled.div`
  z-index: 99;
  display: flex;
  height: 70px;
  width: 100%;
  bottom: 0px;
  position: fixed;
  padding: 0 50px;
  background: #F5F5F5 0% 0% no-repeat padding-box;
  background: #F5F5F5 0% 0% no-repeat padding-box;
  align-items: center;

  button {
    color: rgb(255, 255, 255);
    cursor: pointer;
    background: #c1c1c1;
    font: bold 16px / 22px Lato;
    letter-spacing: 1.65px;
    height: 40px;
    width: 100%;
    max-width: 200px;
    border-radius: 25px;
    padding: 0px 40px;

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
  const { custom, productWithMeasurements } = state.context;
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
    blindPrice;

  return (
    <>
      {state.matches('complete') && (
        <StyledAddtoCartRibbon>
          <StyledProductPriceWrapper>
            Total Price {displayPrice ? getFormatedPrice((displayPrice / 100).toString()) : "0.00"}
          </StyledProductPriceWrapper>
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
            {/* <span>
              <AddtoCart />
            </span> */}
            <span>Add to cart</span>
          </Button>
        </StyledAddtoCartRibbon>
      )}
    </>
  );
};
