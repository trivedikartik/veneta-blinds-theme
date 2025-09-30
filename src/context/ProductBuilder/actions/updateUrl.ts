import * as qs from 'query-string';
import { assign } from 'xstate';

import {
  ProductBuilderMachineContext,
  ProductBuilderMachineEvent,
} from '../../../types';

export const updateUrl = assign(
  (
    context: ProductBuilderMachineContext,
    event: ProductBuilderMachineEvent,
  ) => {
    const {
      custom: {
        totalPrice,
        smartReleasePrice,
        extensionPolePrice,
        lightGuardPrice,
        fasciaPrice,
        venetianValancePrice,
        measureInsurancePrice,
        trackPrice,
        ...custom
      },
    } = context;
    const url = qs.parseUrl(window.location.href).url;
    const currentParams = qs.parse(window.location.search);

    const customParams = qs.parse(qs.stringify({ ...custom }));
    const newParams = {
      ...currentParams,
      ...customParams,
    };
    const newUrl = `${url}?${qs.stringify(newParams)}`;
    window.history.replaceState(null, '', newUrl);
    return context;
  },
);
