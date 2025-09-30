import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getBaseProductType } from '../../../helpers/getBaseProductType';
import { getProductStateConfig } from '../../../helpers/getProductStateConfig';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { getLining } from '../../../helpers/lining';
import { mapOptionsOrder } from '../../../helpers/optionsSort';
import { throwError } from '../../../helpers/throwError';
import { BaseProduct, ProductBuilderMachineEvent } from '../../../types';
// import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import {
  Selector,
  SelectorImageItem,
  // SelectorItem,
} from '../../Common/Selector';
import { SectionContent } from './SectionContent';

type OnClick = (
  lining: string,
  colour: string,
  products: BaseProduct[],
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (lining, colour, products, send) => () => {
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      lining,
    },
  });
}

export const Lining = () => {
  const [state, send] = useService(productBuilderMachine);
  const {
    products,
    custom: {
      colour,
      lining,
    }
  } = state.context;
  const productType = getBaseProductType(state.context);
  const liningOptions = getLining(state.context);

  if (isCurrentState('lining', state) && liningOptions.length === 0) {
    throwError(state);
  }

  const liningTypesOrder = ['Blockout', 'Light Filter', 'Unlined'];
  let sortedLiningTypes = mapOptionsOrder(liningOptions, liningTypesOrder);

  return (
    <SectionContent>
      <Heading>Lining</Heading>
      <Selector isSlider={true}>
        {sortedLiningTypes.map(option => {
          const isSelected = option === lining;
          const { showIcon, Icon, description } = getProductStateConfig(
            productType,
            'lining',
            option,
          );
          return (
            <SelectorImageItem
              isSelected={isSelected}
              onClick={onClick(option, colour, products, send)}
              showIcon={showIcon}
              Icon={Icon}
              title={option}
              key={option}
              description={description}
            />
          );
        })}
      </Selector>
    </SectionContent>
  );
};
