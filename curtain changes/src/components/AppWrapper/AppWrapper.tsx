import React, { ReactNode } from 'react';
import styled from 'styled-components';

const isDev = process.env.NODE_ENV === 'development';

type Props = {
  children: ReactNode | ReactNode[];
};

const Wrapper = styled.div<{
  isDev: boolean;
}>`
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) {
    height: ${({ isDev }) => {
      return isDev ? `100vh` : 'calc(100vh - 129px)';
    }};
  }
  height: ${({ isDev }) => {
    return isDev ? `100vh` : 'calc(100vh - 116px)';
  }};
  max-height: 100vh;
`;

export const AppWrapper = ({ children }: Props) => {
  return <Wrapper isDev={isDev}>{children}</Wrapper>;
};
