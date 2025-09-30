import { State } from 'xstate';

import {
  ProductBuilderMachineContext,
  ProductBuilderMachineEvent,
  ProductBuilderMachineStateSchema,
} from '../types';
import { getStateKey } from './getStateKey';

type StateHasValue = (
  state: State<
    ProductBuilderMachineContext,
    ProductBuilderMachineEvent,
    ProductBuilderMachineStateSchema
  >,
) => boolean;

export const stateHasValue: StateHasValue = state => {
  const { custom } = state.context;
  const key = getStateKey(state.value);
  const value = custom[key];
  const isArray = Array.isArray(value);
  return isArray
    ? typeof value[0] === 'number'
    : value && typeof value !== 'undefined';
};
