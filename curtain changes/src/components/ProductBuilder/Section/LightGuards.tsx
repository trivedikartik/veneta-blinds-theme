import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import {
  getBaseProduct,
  getBaseProductRollerNight,
} from '../../../helpers/getBaseProduct';
import { getBaseProductType } from '../../../helpers/getBaseProductType';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { getProductStateConfig } from '../../../helpers/getProductStateConfig';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { isRollerDayNight } from '../../../helpers/isRollerDayNight';
import { throwError } from '../../../helpers/throwError';
import { ProductBuilderMachineEvent } from '../../../types';
import { Caption } from '../../Common/Caption';
import { Extra } from '../../Common/Extra';
import { Heading } from '../../Common/Heading';
import {
  Selector,
  SelectorImageItem,
  SelectorItem,
} from '../../Common/Selector';
import { SectionContent } from './SectionContent';

type OnClick = (
  lightGuards: number | 'no',
  lightGuardPrice: number,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (lightGuards, lightGuardPrice, send) => () => {
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      lightGuards,
      lightGuardPrice,
    },
  });
};

export const LightGuards = () => {
  const [state, send] = useService(productBuilderMachine);
  let baseProduct;

  if (isRollerDayNight(state.context)) {
    baseProduct = getBaseProductRollerNight(state.context);
  } else {
    baseProduct = getBaseProduct(state.context);
  }

  const lightGuardsTypes = baseProduct
    ? baseProduct.metafields.light_guard || []
    : [];
  const {
    lightGuards: lightGuardsAddonProducts,
    custom: { lightGuards, measurements },
  } = state.context;

  if (isCurrentState('lightGuards', state) && lightGuardsTypes.length === 0) {
    throwError(state);
  }

  let variantIndex = 0;
  let lightGuardsVariantId = 0;
  let lightGuardsVariantPrice = 0;
  if (isCurrentState('lightGuards', state)) {
    const height = measurements.split('x')[1];
    lightGuardsAddonProducts[0].variants.map((variant, index) => {
      const lightGuardsHeight = variant.title.split('m')[0];
      if (parseInt(height, 10) < parseInt(lightGuardsHeight, 10) && index === 0)
        variantIndex = index;
      if (parseInt(height, 10) > parseInt(lightGuardsHeight, 10)) {
        return (variantIndex =
          index !== lightGuardsAddonProducts[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });

    lightGuardsVariantId =
      lightGuardsAddonProducts[0].variants[variantIndex].id;
    lightGuardsVariantPrice =
      lightGuardsAddonProducts[0].variants[variantIndex].price;
  }
  const productType = getBaseProductType(state.context);

  const getCaption =
    productType === 'Roller Blind'
      ? `Blocks the light between the side of the window and the blind fabric and at the top of the roller mechanism`
      : `Blocks the light between side of the window and blind`;

  return (
    <SectionContent>
      <Heading>Light guards</Heading>
      <Caption>{getCaption}</Caption>
      <Selector isSlider={true}>
        <SelectorImageItem
          key={lightGuardsVariantId}
          isSelected={lightGuards === lightGuardsVariantId}
          showIcon={
            getProductStateConfig(productType, 'lightGuards', 'Yes').showIcon
          }
          Icon={getProductStateConfig(productType, 'lightGuards', 'Yes').Icon}
          onClick={onClick(lightGuardsVariantId, lightGuardsVariantPrice, send)}
        >
          Light Guards{' '}
          <Extra> + {getFormatedPrice(lightGuardsVariantPrice)} </Extra>
        </SelectorImageItem>

        <SelectorImageItem
          key="no"
          isSelected={lightGuards === 'no'}
          showIcon={
            getProductStateConfig(productType, 'lightGuards', 'No').showIcon
          }
          Icon={getProductStateConfig(productType, 'lightGuards', 'No').Icon}
          onClick={onClick('no', 0, send)}
        >
          No, thanks
        </SelectorImageItem>
      </Selector>
    </SectionContent>
  );
};
