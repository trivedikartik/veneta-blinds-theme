import React from 'react';

import { useService } from '@xstate/react';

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
import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour } from '../../Common/Selector';
import { AddFreeSample } from './AddFreeSample';
import { SectionContent } from './SectionContent';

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
      <Heading>Colour: day</Heading>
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
      <Caption>{getColourFromColourTag(colourDay)}</Caption>
      <AddFreeSample title={getColourFromColourTag(colourDay || '')} />
    </SectionContent>
  );
};
