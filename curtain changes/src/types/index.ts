import { StateEvent } from '../constants/eventTypes';
import { ProductType } from '../constants/productTypes';

export type Collection = BaseProduct[];

export type CustomIconOpsType = {
  [key: string]: {
    icon: Function;
    description: string;
  };
};

export type Custom = {
  [key in ProductBuilderMachineState]?: any;
};

export type Option = {
  name: string;
  position: number;
  values: string[];
};

export type Metafield = {
  id: number;
  namespace: string;
  key: string;
  value: string;
  value_type: string;
  description: null | string;
};

export type BaseProductVariant = {
  id: number;
  name: string;
  title: string;
  options: string[];
  option1: string | null;
  option2: string | null;
  option3: string | null;
  price: number;
  weight: number;
  compare_at_price: null | number;
  inventory_management: string;
  available: boolean;
  sku: string;
  requires_shipping: boolean;
  taxable: boolean;
  barcode: string;
  featured_image?: {
    src: string;
  };
};

export type OptionWithValue = {
  name: string;
  position: number;
  values: string[];
};

export type AddonProduct = BaseProduct;

export type BaseProduct = {
  available: boolean;
  compare_at_price_max: number;
  compare_at_price_min: number;
  compare_at_price_varies: boolean;
  compare_at_price: null | number;
  content: string;
  description: string;
  featured_image: string;
  first_available_variant: BaseProductVariant;
  handle: string;
  has_only_default_variant: boolean;
  id: number;
  images: string[];
  metafields: {
    bottom_bar_colour: string[];
    components_colour: string[];
    drive_control?: string;
    installation?: string[];
    max_height?: string;
    max_width?: string;
    roller_smart_glide_max_width?: string;
    roller_day_night_max_width?: string;
    max_height_range?: string[];
    max_width_range?: string[];
    max_sqm?: string;
    min_height?: string;
    min_width?: string;
    power_supply?: string[];
    remote_control?: string[];
    rail_colour?: string[];
    mounting_surface?: string[];
    lift_position?: string[];
    night_colour?: string[];
    day_fabric_position?: string[];
    stack_side?: string[];
    frame_style?: string[];
    number_of_panels?: string[];
    panel_configuration?: string[];
    valance?: string[];
    tilt_control?: string[];
    tilt_position?: string[];
    chain_type?: string[];
    chain_position?: string[];
    chain_release?: string[];
    chain_colour?: string[];
    configuration?: string[];
    track?: string[];
    track_colour?: string[];
    roll_direction?: string[];
    light_guard?: string[];
    bracket_colour?: string[];
    bottom_rail_colour?: string[];
    day_colour?: string[];
    fascia?: string[];
    day_colour_hex?: string[];
    day_colour_25mm_swatch_url?: string[];
    day_colour_45mm_swatch_url?: string[];
    lining?: string[];
    lining_colour?: string[];
    supplier?: string;
    pleat_finish?: string[];
    pull_rod?: string[];
    pullrod_colour?: string[];
    colour_discount_code?: string;
    wand_option?: string[];
    wand_colour?: string[];
  };
  options_with_values: OptionWithValue[];
  options: string[];
  price_max: number;
  price_min: number;
  price_varies: boolean;
  price: number;
  selected_or_first_available_variant?: BaseProductVariant;
  tags: string[];
  template_suffix: string;
  title: string;
  type: ProductType;
  url: string;
  variants: BaseProductVariant[];
  vendor: string;
};

export type CartItem = {
  id: number;
  properties: {
    [key: string]: string;
  };
  quantity: number;
  variant_id: number;
  key: string;
  title: string;
  price: number;
  line_price: number;
  final_price: number;
  final_line_price: number;
  sku: null | string;
  grams: number;
  vendor: string;
  taxable: boolean;
  product_id: number;
  product_has_only_default_variant: boolean;
  gift_card: boolean;
  url: string;
  featured_image: {
    url: string;
    aspect_ratio: number;
    alt: string;
  };
  image: string;
  handle: string;
  requires_shipping: boolean;
  product_title: string;
  product_description: string;
  product_type: string;
  variant_title: string;
  variant_options: string[];
  options_with_values: {
    name: string;
    value: string;
  }[];
};

export type Cart = {
  token: string;
  note: string;
  attributes: {
    [key: string]: string;
  };
  total_price: number;
  total_weight: number;
  item_count: number;
  items: Partial<CartItem>[];
  requires_shipping: true;
  currency: string;
  items_subtotal_price: number;
  cart_level_discount_applications: {
    type: string;
    key: string;
    title: string;
    description: null | string;
    value: string;
    created_at: string;
    value_type: string;
    allocation_method: string;
    target_selection: string;
    target_type: string;
    total_allocated_amount: number;
  }[];
};

export type ProductWithMeasurementsRequestBody = {
  data: {
    type: 'product_variant';
    attributes: {
      base_variant_id: number;
      width: number;
      height: number;
    };
  }[];
};

export type ProductWithMeasurements = {
  type: string;
  attributes: {
    product_title: string;
    id: number;
    product_id: number;
    title: string;
    price: string;
    sku: string;
    position: number;
    inventory_policy: string;
    compare_at_price: null | string;
    fulfillment_service: string;
    inventory_management: null | string;
    option1: string | null;
    option2: string | null;
    option3: string | null;
    created_at: string;
    updated_at: string;
    taxable: boolean;
    barcode: null | string;
    grams: number;
    image_id: null | string;
    weight: number;
    weight_unit: string;
    inventory_item_id: number;
    inventory_quantity: number;
    old_inventory_quantity: number;
    requires_shipping: boolean;
    base_variant_id: number;
    width: number;
    height: number;
    freight: string;
  };
};

export type ProductWithMeasurementsResponse = {
  data: ProductWithMeasurements[];
};

export type ProductBuilderMachineContext = {
  products: BaseProduct[];
  colourSamples: AddonProduct[];
  measureInsurance: AddonProduct[];
  powerSupply: AddonProduct[];
  remoteControl: AddonProduct[];
  extensionPole: AddonProduct[];
  wifiHub: AddonProduct[];
  smartRelease: AddonProduct[];
  honeycombVerticalCentreOpeningSurcharge: AddonProduct[];
  fascia: AddonProduct[];
  ceilingMountPleatedCurtainRail: AddonProduct[];
  faceMountPleatedCurtainRail: AddonProduct[];
  ceilingMountWaveFoldCurtainRail: AddonProduct[];
  faceMountWaveFoldCurtainRail: AddonProduct[];
  ceilingMountPleatedCurtainDoubleRail: AddonProduct[];
  faceMountPleatedCurtainDoubleRail: AddonProduct[];
  ceilingMountWaveFoldCurtainDoubleRail: AddonProduct[];
  faceMountWaveFoldCurtainDoubleRail: AddonProduct[];
  lightGuards: AddonProduct[];
  venetianValance: AddonProduct[];
  stainlessSteelChain: AddonProduct[];
  productWithMeasurements: ProductWithMeasurementsResponse | null;
  quantity: number;
  cart: Partial<Cart> | null;
  store: {
    cartUrl: string;
    rootUrl: string;
  };
  custom: {
    [key in ProductBuilderMachineState]?: any;
  };
  customer: any;
  supplier: string;
  wandblack: AddonProduct[];
  wandwhite: AddonProduct[];
  trackblack: AddonProduct[];
  trackwhite: AddonProduct[];
  curtainblock: AddonProduct[];
  curtainsemi: AddonProduct[];
};

export type ProductBuilderMachineStateSchemaStates = {
  bottomRailColour: {};
  bracketColour: {};
  bottomBarColour: {};
  componentsColour: {};
  cellDesign: {};
  chainColour: {};
  chainPosition: {};
  chainRelease: {};
  chainType: {};
  colour: {};
  colourDay: {};
  colourNight: {};
  commonValance: {};
  complete: {};
  configuration: {};
  cordPosition: {};
  dayColour: {};
  dayFabricPosition: {};
  designerTape: {};
  driveControl: {};
  extensionPole: {};
  fitting: {};
  holdDownBrackets: {};
  idle: {};
  liftPosition: {};
  lightGuards: {};
  lining: {};
  liningColour: {};
  liningStyle: {};
  materialType: {};
  materialTypeDay: {};
  materialTypeNight: {};
  measureInsurance: {};
  measurements: {};
  mountingSurface: {};
  pleatType: {};
  pleatFinish: {};
  transparency: {};
  powerSupply: {};
  railColour: {};
  remoteControl: {};
  rollDirection: {};
  roomName: {};
  shipping: {};
  slatSize: {};
  stackSide: {};
  tiltControl: {};
  tiltPosition: {};
  track: {};
  trackColour: {};
  pullRod: {};
  pullRodColour: {};
  wifiHub: {};
  frameStyle: {};
  numberOfPanels: {};
  panelConfiguration: {};
  bladeSize: {};
  dynamicPrice: {};
  operation: {};
  smartRelease: {};
  fascia: {};
  venetianValance: {};
  totalPrice: {};
  smartReleasePrice: {};
  extensionPolePrice: {};
  lightGuardPrice: {};
  venetianValancePrice: {};
  trackPrice: {};
  fasciaPrice: {};
  measureInsurancePrice: {};
  stainlessSteelChain: {};
  stainlessSteelChainPrice: {};
  ceilingMountPleatedCurtainRail: {};
  faceMountPleatedCurtainRail: {};
  ceilingMountWaveFoldCurtainRail: {};
  faceMountWaveFoldCurtainRail: {};
  faceMountWaveFoldCurtainDoubleRail: {};
  ceilingMountWaveFoldCurtainDoubleRail: {};
  faceMountPleatedCurtainDoubleRail: {};
  ceilingMountPleatedCurtainDoubleRail: {};
  honeycombVerticalCentreOpeningSurchargePrice: {};
  honeycombVerticalCentreOpeningSurcharge: {};
  wand_option:{};
  wand_colour:{};
  wand_colour_price:{};
  wand_colour_variant_id:{};
  track_colour_variant_id:{};
  track_colour_price:{};
  lining_colour_variant_id:{};
  lining_colour_price:{};
};

export type ProductBuilderMachineState = keyof ProductBuilderMachineStateSchemaStates;

export type AddonProductStates = Extract<
  | 'measureInsurance'
  | 'powerSupply'
  | 'remoteControl'
  | 'extensionPole'
  | 'wifiHub'
  | 'smartRelease'
  | 'fascia'
  | 'lightGuards'
  | 'venetianValance'
  | 'stainlessSteelChain'
  | 'faceMountWaveFoldCurtainRail'
  | 'ceilingMountWaveFoldCurtainRail'
  | 'faceMountPleatedCurtainRail'
  | 'ceilingMountPleatedCurtainRail'
  | 'faceMountWaveFoldCurtainDoubleRail'
  | 'ceilingMountWaveFoldCurtainDoubleRail'
  | 'faceMountPleatedCurtainDoubleRail'
  | 'ceilingMountPleatedCurtainDoubleRail',
  ProductBuilderMachineState
>[];

export type ProductBuilderMachineStateSchema = {
  states: ProductBuilderMachineStateSchemaStates;
};

export type GetProductWithMeasurementsSuccessEvent = {
  type: 'done.invoke.productBuilder.measurements.loading:invocation[0]';
  data: any;
};
export type GetProductWithMeasurementsFailureEvent = {
  type: 'error.platform.productBuilder.measurements.loading:invocation[0]';
  data: any;
};

export type GetCartSuccessEvent = {
  type:
    | 'done.invoke.productBuilder.measureInsurance.loading:invocation[0]'
    | 'done.invoke.productBuilder.idle.loading:invocation[0]';
  data: Cart;
};

export type GetProductWithMeasurementsEvent = {
  type: 'GET_PRODUCT_WITH_MEASUREMENTS';
};

export type UpdateCustomEvent = {
  type: 'UPDATE_CUSTOM';
  custom: Partial<Custom>;
};

export type UpdateCartEvent = {
  type: 'UPDATE_CART';
  data: Partial<Cart>;
};

export type AddToCartEvent = {
  type: 'ADD_TO_CART';
};

export type AddToCartSuccessEvent = {
  type: 'done.invoke.productBuilder.complete.loading:invocation[0]';
  data: Partial<Cart>;
};

export type ProductBuilderMachineEvent =
  | StateEvent
  | UpdateCustomEvent
  | GetProductWithMeasurementsSuccessEvent
  | GetProductWithMeasurementsFailureEvent
  | GetProductWithMeasurementsEvent
  | GetCartSuccessEvent
  | AddToCartEvent
  | UpdateCartEvent
  | AddToCartSuccessEvent;

export type TWindow = Window &
  typeof globalThis & {
    products: BaseProduct[];
    measureInsurance: AddonProduct[];
    powerSupply: AddonProduct[];
    remoteControl: AddonProduct[];
    extensionPole: AddonProduct[];
    stainlessSteelChain: AddonProduct[];
    wifiHub: AddonProduct[];
    smartRelease: AddonProduct[];
    fascia: AddonProduct[];
    lightGuards: AddonProduct[];
    venetianValance: AddonProduct[];
    faceMountWaveFoldCurtainRail: AddonProduct[];
    ceilingMountWaveFoldCurtainRail: AddonProduct[];
    faceMountPleatedCurtainRail: AddonProduct[];
    ceilingMountPleatedCurtainRail: AddonProduct[];
    faceMountWaveFoldCurtainDoubleRail: AddonProduct[];
    ceilingMountWaveFoldCurtainDoubleRail: AddonProduct[];
    faceMountPleatedCurtainDoubleRail: AddonProduct[];
    ceilingMountPleatedCurtainDoubleRail: AddonProduct[];
    honeycombVerticalCentreOpeningSurcharge: AddonProduct[];
    colourSamples: AddonProduct[];
    dayNightBrackets: AddonProduct[];
    wandblack: AddonProduct[];
    wandwhite: AddonProduct[];
    trackblack: AddonProduct[];
    trackwhite: AddonProduct[];
    curtainblock: AddonProduct[];
    curtainsemi: AddonProduct[];
    store: {
      cartUrl: string;
      rootUrl: string;
    };
    customer: any;
    ajaxCartInit: any;
    ajaxCartUpdateData: any;
  };

export type AddToCartItem = {
  quantity: number;
  id: number;
  properties?: {
    [key: string]: string;
  };
};

export type AddToCartPayload = {
  items: AddToCartItem[];
};

export type Customer = {
  firstName: string;
  lastName: string;
  tags: string[];
  id: number;
};
