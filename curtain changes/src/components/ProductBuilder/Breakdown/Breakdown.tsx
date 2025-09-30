import React from 'react';
import styled from 'styled-components';

import { useService } from '@xstate/react';

import { stateMap } from '../../../constants/states/all';
import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getBreakdown } from '../../../helpers/getBreakdown';

const Wrapper = styled.div`
  color: #242325;
  margin: 1rem 0 0 0;
}
`;

const Row = styled.div`
  text-align: center;
  padding: 0.1rem 0;
`;

const TH = styled.span`
  font: normal normal 300 14px/20px Lato;
`;

const TD = styled.span`
  font: normal normal normal 14px/20px Lato;
  text-transform: capitalize;
  margin: 0 0.25rem;
`;

export const Breakdown = () => {
  const [state] = useService(productBuilderMachine);
  const breakdown = getBreakdown(state.context);
  return (
    <Wrapper>
      {breakdown.map(([key, value]) => {
        return (
          <Row key={key}>
            <TH>{stateMap[key]}:</TH>
            <TD>{value}</TD>
          </Row>
        );
      })}
    </Wrapper>
  );
};
