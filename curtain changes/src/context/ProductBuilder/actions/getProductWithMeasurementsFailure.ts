import { assign } from 'xstate';

import {
  ProductBuilderMachineContext,
  ProductBuilderMachineEvent,
} from '../../../types';

export const getProductWithMeasurementsFailure = assign(
  (
    context: ProductBuilderMachineContext,
    event: ProductBuilderMachineEvent,
  ) => {
    if (
      event.type !==
      'error.platform.productBuilder.measurements.loading:invocation[0]'
    )
      return context;

    return { ...context, productWithMeasurements: event.data.message };
  },
);
