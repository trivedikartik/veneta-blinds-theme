import React, { ReactNode } from 'react';
import styled from 'styled-components';

type Props = {
  children: ReactNode | ReactNode[];
  isBracketOption?: boolean;
};

const Wrapper = styled.div<{ isBracketOption?: boolean; }>`
  margin: 0 auto;
  max-width: 100%;

  ${({ isBracketOption }) => {
    if (isBracketOption) return `min-width: 500px;`
    else return `min-width: 300px;`
  }}

  @media (min-width: 768px) {
    margin: 0px 50px;
  }
`;

export const SectionContent = ({ children, isBracketOption }: Props) => {
  return <Wrapper isBracketOption={isBracketOption}>{children}</Wrapper>;
};
