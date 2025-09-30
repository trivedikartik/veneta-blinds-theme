import React from 'react';
import { NavigationSmall } from './NavigationSmall';
import { NavigationLarge } from './NavigationLarge';
import { useWindowSize } from '../../../hooks/useWindowSize';
import { useDebounce } from '../../../hooks/useDebounce';

export const Navigation = () => {
  const windowSize = useWindowSize();
  const { width: windowWidth } = useDebounce(windowSize, 200);

  if (windowWidth > 767) return <NavigationLarge />;

  return <NavigationSmall />;
};
