import React from 'react';

import { useService } from '@xstate/react';
import styled from 'styled-components'

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import {
  getColourFromColourTag,
  getColourOptions,
} from '../../../helpers/colour';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { isRollerDayNight } from '../../../helpers/isRollerDayNight';
import { productHasVariantWithMaterialType } from '../../../helpers/material';
import { productHasVariantWithMaterialTypeDayNight } from '../../../helpers/materialTypeDayNight';
import { throwError } from '../../../helpers/throwError';
import { ProductBuilderMachineEvent } from '../../../types';
// import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour } from '../../Common/Selector';
import { AddFreeSample } from './AddFreeSample';
import { SectionContent } from './SectionContent';
import { getBaseProduct } from '../../../helpers/getBaseProduct';
import { getMaxHeight, getMaxWidth, getMinWidth } from '../../../helpers/metafields';
import { getAllowedValue } from '../../../helpers/measurements';

type OnClick = (
  colourDay: string,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (colourDay, send) => () =>
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      colourDay,
      dayFabricPosition: 'Top',
    },
  });

const Caption = styled.div`
  text-align: center;
  font: 300 14px / 20px Lato;
  letter-spacing: 0.28px;
  color: rgb(38, 55, 95);
  max-width: 100%;
  margin: 7px auto 7px;
  min-height: 20px;
`;

export const ColourDay = () => {
  const [state, send] = useService(productBuilderMachine);

  const {
    products,
    custom: { materialType, materialTypeDay, materialTypeNight, colourDay },
  } = state.context;
  const singleMaterialTypeFilter = productHasVariantWithMaterialType(
    materialType,
  );
  const filterByMaterial = isRollerDayNight(state.context)
    ? productHasVariantWithMaterialTypeDayNight(materialTypeDay)
    : singleMaterialTypeFilter;
  const colourOptions = getColourOptions(products.filter(filterByMaterial));

  if (isCurrentState('colourDay', state) && colourOptions.length === 0) {
    throwError(state);
  }

  return (
    <SectionContent>
      <Heading>Colour: Day</Heading>
      <Selector isSlider={true} isColorPicker={true} isColorArrow={true}>
        {colourOptions.map(option => {
          const isSelected = option.name === colourDay;
          return (
            <SelectorColour
              isSelected={isSelected}
              onClick={onClick(option.name, send)}
              key={option.name}
              colourName={option.name}
              colourCode={option.code}
              colourSwatch={option.featured_image}
            />
          );
        })}
      </Selector>
      {/* <Caption>{getColourFromColourTag(colourDay)}</Caption> */}
      {colourDay && window.location.pathname == '/collections/roller-day-night' ? <Caption>Available Maximum Size for this colour {getColourFromColourTag(colourDay || '')} <br /> (W) * (H) : 2438mm X 2438mm</Caption> : <Caption>{getColourFromColourTag(colourDay || '')}</Caption>}

      <AddFreeSample title={getColourFromColourTag(colourDay || '')} />
    </SectionContent>
  );
};
