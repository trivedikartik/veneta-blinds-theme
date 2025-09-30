import React, { ReactNode } from 'react';
import styled from 'styled-components';

type Props = {
  children: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
  height: 100%;
  @media (min-width: 768px) {
    justify-content: center;
    align-items: center;
  }
`;

export const Section = (props: Props) => {
  const { children, ...otherProps } = props;
  return <Wrapper {...otherProps}>{children}</Wrapper>;
};
