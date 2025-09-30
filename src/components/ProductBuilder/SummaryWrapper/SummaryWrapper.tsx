import React from 'react';
import styled from 'styled-components';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { getProductType } from '../../../helpers/getProductType';
import { getBaseProductType } from '../../../helpers/getBaseProductType';
import { ProductWithMeasurements } from '../../../types';
import { Button } from '../../Common/Button';
// import { AddtoCart } from '../../Icon';
import { TWindow } from '../../../types';
import { ProductSummaryModel } from '../ProductSummaryModal/ProductSummaryModal';
import { Breakdown } from '../Breakdown';

const Summary_detail = styled.div``;
const Summary_detail_wrapper = styled.div``;
const Summary_product_detail = styled.div`
  padding: 32px 32px;
  background: #F8F8F8;

  @media (max-width: 1440px) {
    padding: 32px 25px;
  }

  @media (max-width: 767px) {
    padding: 30px 16px;
  }
`;
const Summary_title = styled.div`
  h4 {
    font-size: calc(var(--bs-h4) - 1px);
    font-weight: var(--weight-bold);
    margin-bottom: 20px;
  }
`;
const Summary_product_detail_wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;

  ul {
    column-count: 2;
    list-style: none;
    flex: 0 0 72%;
    margin-top: 0;
  }

  li {
    display: flex;
    margin: 0 -5px 12px;
    flex-wrap: wrap;
    align-items: center;
    break-inside: avoid;
  }

  li span {
    flex: 0 0 50%;
    margin: 0;
    color: var(--bs-text);
    padding: 0px 5px;
  }

  @media (max-width: 1440px) {
    li {
      margin: 0 -5px 3px;
    }
    li span {
      font-size: var(--bs-xs-font-size);
      flex: 0 0 49%;	
    }
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    li span {
      flex-wrap: wrap;
    }
  }
  @media (max-width: 767px) {
    ul {
       column-count: 1;
       list-style: none;
       flex: 0 0 100%;
       margin-top: 0px;
    }
   }
`;

const Summary_total = styled.div`
  flex: 0 0 28%;

  @media (max-width: 767px) {
    flex: 0 0 100%;
  }
`;

const Summary_total_wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
`;
const Summary_total_price = styled.h6`
  font-weight: var(--bs-font-weight);
`;

export const SummaryWrapper = () => {
  const [state, send] = useService(productBuilderMachine);
  const { custom, productWithMeasurements } = state.context;
  const summaryProductType = getProductType(state.context);
  const productType = getBaseProductType(state.context);
  const _window = window as TWindow;

  let dayNightBracketsPrice = 0;
  if (_window.dayNightBrackets !== undefined && window.location.pathname.includes('roller-day-night')) {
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
      {/* {state.matches('complete') && (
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
            <span>
              <AddtoCart />
            </span>
            <span>Add to cart</span>
          </Button>
        </StyledAddtoCartRibbon>
      )} */}
      <Summary_detail>
        <Summary_detail_wrapper>
          <Summary_product_detail>
            <Summary_title>
              <ProductSummaryModel
                productType={
                  summaryProductType
                    ? summaryProductType
                    : productType
                      ? productType
                      : ''
                } />
            </Summary_title>
            <Summary_product_detail_wrapper>
              <Breakdown />
              <Summary_total>
                <Summary_total_wrapper>
                  <Summary_total_price>Total Price</Summary_total_price>
                    <h6>{displayPrice ? getFormatedPrice((displayPrice / 100).toString()) : "$0.00"}</h6>
                </Summary_total_wrapper>
                <Button
                  onClick={() => {
                    send({ type: 'ADD_TO_CART' });
                  }}
                  disabled={
                    state.event.type === 'ADD_TO_CART' ||
                    state.event.type ===
                    'done.invoke.productBuilder.complete.loading:invocation[0]' ||
                    state.event.type !== 'COMPLETE'
                  }>
                  Add to cart
                </Button>
              </Summary_total>
            </Summary_product_detail_wrapper>
          </Summary_product_detail>
        </Summary_detail_wrapper>
      </Summary_detail>
    </>
  );
};
