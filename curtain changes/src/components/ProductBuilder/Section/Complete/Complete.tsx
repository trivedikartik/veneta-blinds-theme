import React from 'react';
import styled from 'styled-components';
import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../../context/ProductBuilder/machine';
import { getBaseProductType } from '../../../../helpers/getBaseProductType';
// import { stateMap } from '../../../../constants/states/all';
// import { productBuilderMachine } from '../../../../context/ProductBuilder/machine';
// import { Failure, Idle, Loading, Success } from './';
import { Heading } from '../../../Common/Heading';
import { Breakdown } from '../../Breakdown';
import { SectionContent } from '../SectionContent';

const BreakdownWrapper = styled.div`
  padding: 0 15px 80px 15px;

  @media (min-width: 768px) {
    padding: 0;
  }
`;

const SummaryNotice = styled.div`
  text-align: center;
  font: normal normal 300 14px/20px Lato;
  letter-spacing: 0.28px;
  margin: 7px auto 0px;
`;

export const Complete = () => {
  const [state] = useService(productBuilderMachine);
  const productType = getBaseProductType(state.context);
  const showSummaryNotice = productType === 'Shutter';

  return (
    <SectionContent>
      <Heading>Product Summary</Heading>
      <BreakdownWrapper>
        <Breakdown />
        {showSummaryNotice && (
          <SummaryNotice>
            Some parts of Australia may attract additional freight charges.
            Veneta aims to absorb all freight charges however, in some cases we
            may ask you to contribute toward the cost. Veneta will contact you
            upon order if an additional freight charge is required.
          </SummaryNotice>
        )}
      </BreakdownWrapper>
    </SectionContent>
  );
};
