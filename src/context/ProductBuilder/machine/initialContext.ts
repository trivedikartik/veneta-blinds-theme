import * as qs from 'query-string';

import { allStates } from '../../../constants/states/all';
import {
  Custom,
  ProductBuilderMachineContext,
  ProductBuilderMachineState,
  TWindow,
} from '../../../types';

type GetCustomStateFromParams = (params: string) => Custom;
type Entry = [ProductBuilderMachineState, string | string[] | null | undefined];
type ParseEntry = (entry: Entry) => [string, any];
type UpdateInitialContext = (custom: Custom) => any;

const parseEntry: ParseEntry = ([key, value]) => {
  switch (key) {
    // [key, 'no' || 'variantId']
    case 'measureInsurance':
    case 'remoteControl':
    case 'fascia':
    case 'extensionPole':
    case 'wifiHub': {
      if (value === 'no') return [key, value];
      if (typeof value === 'string') return [key, parseInt(value)];
      return [key, value];
    }
    // [key, ['variantId', '' || 'left' || 'right']]
    case 'powerSupply': {
      if (Array.isArray(value)) {
        return [key, [parseInt(value[0]), value[1]]];
      }
      return [key, value];
    }
    // anything else, do nothing
    default: {
      return [key, value];
    }
  }
};

const getCustomStateFromParams: GetCustomStateFromParams = params => {
  const parsedParams = qs.parse(params);
  const isValid = Object.entries(parsedParams).every(([key, value]) => {
    const keyIsValid = allStates.includes(key as ProductBuilderMachineState);
    const valueIsValid =
      typeof value === 'string' || (Array.isArray(value) && value.length === 2);
    return keyIsValid && valueIsValid;
  });
  const parsedEntries = Object.entries(parsedParams).map(([key, value]) => {
    return parseEntry([key as ProductBuilderMachineState, value]);
  });
  const parsed = Object.fromEntries(parsedEntries);

  return isValid ? { ...parsed, measureInsurance: undefined } : {};
};

const isDev = process.env.NODE_ENV === 'development';

const _window = window as TWindow;

const path = window.location.pathname;
let productsPath = '';
let stubFreeSamples;

// Support for multipal product types.
switch (path) {
  case '/venetianBlinds-timber':
    productsPath = 'stub/products-venetianBlinds-timber.json';
    break;

  case '/venetianBlinds-pvc':
    productsPath = 'stub/products-venetianBlinds-pvc.json';
    break;

  case '/venetianBlinds-al':
    productsPath = 'stub/products-venetianBlinds-aluminium.json';
    break;

  case '/roman':
    productsPath = 'stub/products-roman.json';
    break;

  case '/roman-chain':
    productsPath = 'stub/products-roman-chain.json';
    break;

  case '/roman-chainless':
    productsPath = 'stub/products-roman-chainless.json';
    break;

  case '/curtain':
    productsPath = 'stub/products-curtain.json';
    stubFreeSamples = 'stub/products-curtain.json';
    break;

  case '/curtain-lx':
    productsPath = 'stub/products-curtain-lx.json';
    break;

  case '/hc':
    productsPath = 'stub/products-hc.json';
    stubFreeSamples = 'stub/honeycombSamples.json';
    break;

  case '/hc-daynight':
    productsPath = 'stub/products-hc-daynight.json';
    break;

  case '/hc-skylight':
    productsPath = 'stub/products-honeycomb-skylight.json';
    break;

  case '/roller':
    productsPath = 'stub/product-roller.json';
    break;

  case '/roller-premium':
    productsPath = 'stub/products-roller-premium.json';
    stubFreeSamples = 'stub/products-roller-premium.json';
    break;

  case '/roller-day-night':
    productsPath = 'stub/products-roller-day-night.json';
    break;

  case '/hc-smartfit-day-night':
    productsPath = 'stub/products-honeycomb-smartfit-day-night.json';
    stubFreeSamples = 'stub/products-honeycomb-smartfit-day-night.json';
    break;

  default:
    productsPath = 'stub/products-shutters.json';
}

const products = isDev ? require(`../${productsPath}`) : _window.products;
const measureInsurance = isDev
  ? require('../stub/measureInsurance.json')
  : _window.measureInsurance;

const powerSupply = isDev
  ? require('../stub/powerSupply.json')
  : _window.powerSupply;

const remoteControl = isDev
  ? require('../stub/remoteControl.json')
  : _window.remoteControl;

const extensionPole = isDev
  ? require('../stub/extensionPole.json')
  : _window.extensionPole;

const stainlessSteelChain = isDev ? '' : _window.stainlessSteelChain;

const wifiHub = isDev ? require('../stub/wifiHub.json') : _window.wifiHub;
const fascia = isDev ? '' : _window.fascia;
const store = isDev ? require('../stub/store.json') : _window.store;
const smartRelease = isDev
  ? require('../stub/smartRelease.json')
  : _window.smartRelease;
const customer = _window.customer;

const venetianValance = isDev ? '' : _window.venetianValance;
const ceilingMountPleatedCurtainRail = isDev
  ? ''
  : _window.ceilingMountPleatedCurtainRail;
const faceMountPleatedCurtainRail = isDev
  ? ''
  : _window.faceMountPleatedCurtainRail;
const ceilingMountWaveFoldCurtainRail = isDev
  ? ''
  : _window.ceilingMountWaveFoldCurtainRail;
const faceMountWaveFoldCurtainRail = isDev
  ? ''
  : _window.faceMountWaveFoldCurtainRail;

const ceilingMountPleatedCurtainDoubleRail = isDev
  ? ''
  : _window.ceilingMountPleatedCurtainDoubleRail;
const faceMountPleatedCurtainDoubleRail = isDev
  ? ''
  : _window.faceMountPleatedCurtainDoubleRail;
const ceilingMountWaveFoldCurtainDoubleRail = isDev
  ? ''
  : _window.ceilingMountWaveFoldCurtainDoubleRail;
const faceMountWaveFoldCurtainDoubleRail = isDev
  ? ''
  : _window.faceMountWaveFoldCurtainDoubleRail;

const lightGuards = isDev ? '' : _window.lightGuards;

const honeycombVerticalCentreOpeningSurcharge = isDev
  ? ''
  : _window.honeycombVerticalCentreOpeningSurcharge;

const colourSamples = isDev
  ? require(`../${stubFreeSamples}`)
  : _window.colourSamples;

const updateInitialContext: UpdateInitialContext = custom => {
  const productWithMeasurements = localStorage.getItem(
    'productWithMeasurements',
  );
  const productUrl = localStorage.getItem('productUrl');
  var currentPath = window.location.pathname;

  if (currentPath.includes('shutter')) {
    custom.shipping = 'sea';
  } else {
    custom.shipping = 'air';
  }

  if (
    customer != null &&
    productUrl &&
    productUrl.indexOf(currentPath) > -1 &&
    productWithMeasurements
  ) {
    localStorage.removeItem('productWithMeasurements');
    localStorage.removeItem('productUrl');
    return {
      productWithMeasurements: JSON.parse(productWithMeasurements),
    };
  } else {
    return {
      custom: {
        ...custom,
        measureInsurancePrice: 0,
        fasciaPrice: 0,
        smartReleasePrice: 0,
        lightGuardPrice: 0,
        venetianValancePrice: 0,
        trackPrice: 0,
        extensionPolePrice: 0,
        stainlessSteelChainPrice: 0,
        honeycombVerticalCentreOpeningSurchargePrice: 0,
        dynamicPrice: 0,
        measurements: undefined,
      },
    };
  }
};

const custom = getCustomStateFromParams(window.location.search);
const currentPath = window.location.pathname;

if (currentPath.includes('shutter')) {
  custom.shipping = 'sea';
} else {
  custom.shipping = 'air';
}
export const initialContext: ProductBuilderMachineContext = {
  products,
  colourSamples,
  measureInsurance,
  powerSupply,
  remoteControl,
  stainlessSteelChain,
  fascia,
  extensionPole,
  smartRelease,
  wifiHub,
  venetianValance,
  lightGuards,
  ceilingMountPleatedCurtainRail,
  faceMountPleatedCurtainRail,
  ceilingMountWaveFoldCurtainRail,
  faceMountWaveFoldCurtainRail,
  ceilingMountPleatedCurtainDoubleRail,
  faceMountPleatedCurtainDoubleRail,
  ceilingMountWaveFoldCurtainDoubleRail,
  faceMountWaveFoldCurtainDoubleRail,
  honeycombVerticalCentreOpeningSurcharge,
  productWithMeasurements: null,
  quantity: 1,
  cart: null,
  store,
  custom,
  customer,
  ...updateInitialContext(custom),
};
