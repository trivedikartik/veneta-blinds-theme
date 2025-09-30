import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../../../context/ProductBuilder/machine';
import { getCurrentVariant } from '../../../../../helpers/getCurrentVariant';
import { getProductType } from '../../../../../helpers/getProductType';

interface VenetianBlindsProps extends React.SVGProps<SVGSVGElement> {
  patternUrl: string;
}

export const VenetianBlinds50 = ({
  patternUrl,
  ...props
}: VenetianBlindsProps) => {
  const [state] = useService(productBuilderMachine);
  const currentVariant = getCurrentVariant(state.context);

  const currentProduct = currentVariant
    ? state.context.products.find(product =>
        product.variants.find(variant => variant.id === currentVariant.id),
      )
    : '';

  const bottomAndTopRailHex = currentProduct
    ? currentProduct.tags
        .find(tag => tag.includes('Hex Code'))
        ?.replace('Hex Code: ', '')
    : '';
  const subProductType = getProductType(state.context);

  const valance =
    typeof state.context.custom.venetianValance === 'number' ? 'Yes' : '';

  if (
    valance !== 'Yes' &&
    subProductType &&
    !subProductType.includes('Timber')
  ) {
    return (
      <svg
        id="prefix__Layer_1"
        data-name="Layer 1"
        viewBox="0 0 554.21 415"
        {...props}
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="venetianBlind50"
            patternUnits="userSpaceOnUse"
            width="100"
            height="100"
          >
            <image href={patternUrl} x="0" y="0" width="100" height="100" />
          </pattern>
        </defs>
        <defs>
          <linearGradient
            id="prefix__linear-gradient"
            x1={277.35}
            y1={230}
            x2={277.35}
            y2={242.89}
            gradientTransform="matrix(1 0 0 -1 0 258)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.49} stopOpacity={0} />
            <stop offset={1} stopOpacity={0.3} />
          </linearGradient>
          <linearGradient
            id="prefix__linear-gradient-2"
            x1={277.35}
            y1={211.4}
            x2={277.35}
            y2={224.29}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-3"
            x1={277.35}
            y1={192.8}
            x2={277.35}
            y2={205.7}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-4"
            x1={277.35}
            y1={174.21}
            x2={277.35}
            y2={187.1}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-5"
            x1={277.35}
            y1={155.61}
            x2={277.35}
            y2={168.5}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-6"
            x1={277.35}
            y1={137.02}
            x2={277.35}
            y2={149.91}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-7"
            x1={277.35}
            y1={118.49}
            x2={277.35}
            y2={131.38}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-8"
            x1={277.35}
            y1={99.9}
            x2={277.35}
            y2={112.79}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-9"
            x1={277.35}
            y1={81.3}
            x2={277.35}
            y2={94.19}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-10"
            x1={277.35}
            y1={62.7}
            x2={277.35}
            y2={75.6}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-11"
            x1={277.35}
            y1={44.11}
            x2={277.35}
            y2={57}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-12"
            x1={277.35}
            y1={25.51}
            x2={277.35}
            y2={38.4}
            xlinkHref="#prefix__linear-gradient"
          />
          <style>{'.prefix__cls-1{fill:url(#venetianBlind50)}'}</style>
        </defs>
        <path
          className="prefix__cls-1"
          d="M549.21 29.19l-10-14.08h-75.87v-3h-1v3H458v-3h-1v3H277.61v-3h-1v3H98.44v-3h-1v3h-5.07v-3h-1v3H15L5 29.19h86.37v4.52H15L5 47.78h86.37v4.52H15L5 66.38h86.37v4.52H15L5 85h86.37v4.5H15L5 103.57h86.37v4.52H15L5 122.17h86.37v4.45H15L5 140.69h86.37v4.59H15L5 159.36h86.37v4.52H15L5 178h86.37v4.52H15l-10 14h86.37v4.52H15L5 215.15h86.37v4.52H15L5 233.74h86.37v6.63H5v13.26h82.9a2.09 2.09 0 000 4.17h7.94a2.09 2.09 0 100-4.17h177.3a2.09 2.09 0 100 4.17h7.94a2.09 2.09 0 000-4.17h177.79a2.09 2.09 0 100 4.17h7.94a2.09 2.09 0 000-4.17h82.4v-13.26h-85.87v-6.63h85.87l-10-14.07h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.07h-75.87V178h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.59h85.87l-10-14.07h-75.87v-4.45h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.07h-75.87V85h85.87l-10-14.08h-75.87v-4.54h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.07h-75.87v-4.52zm-91.21 0h4.34v4.56H458zm-180.39 0H457v4.52H277.61zm0 37.19H457v4.52H277.61zm0 18.62H457v4.5H277.61zm0 18.61H457v4.48h1v-4.48h4.38v4.52H277.61zm0 18.56H457v4.45H277.61zm-179.17-93h178.17v4.52H98.44zm0 18.59h178.17v4.54H98.44zm0 18.6h178.17v4.54H98.44zm0 18.62h178.17v4.5H98.44zm178.17 18.57v4.52H98.44v-4.52zM92.37 29.19h5.07v4.52h-5.07zm0 18.59h5.07v4.52h-5.07zm0 18.6h5.07v4.52h-5.07zm0 18.6h5.07v4.52h-5.07zm0 18.59h5.07v4.52h-5.07zm0 18.6h5.07v4.45h-5.07zm0 18.52h5.07v4.52h1v-4.52h178.17v4.59H92.37zm184.24 18.67v4.52H98.44v-4.52zm-179.17 81h-5.07v-6.63h5.07zm0-20.7h-5.07v-4.52h5.07zm0-18.6h-5.07v-4.52h5.07zm0-18.59h-5.07V178h5.07zm0-18.64h-5.07v-4.52h5.07zm179.17 76.53H98.44v-6.63h178.17zm0-20.74H98.44v-4.52h178.17zm0-18.6H98.44v-4.52h178.17zM98.44 182.48V178h178.17v4.48zm0-55.86v-4.45h178.17v4.45zM457 240.41H277.61v-6.63H457zm0-20.74H277.61v-4.52H457zm0-18.6H277.61v-4.52H457zm0-18.59H277.61V178H457zm0-18.56H277.61v-4.52H457zm5.34 76.49H458v-6.63h4.34zm0-20.7H458v-4.52h4.38zm0-18.6H458v-4.52h4.38zm0-18.59H458V178h4.38zm-4.34-18.6v-4.52h4.34v4.52zm4.34-18.6H277.61v-4.59H457v4.52h1v-4.52h4.38zm0-18.66H458v-4.45h4.38zm0-37.12H458V85h4.38zm0-18.6H458v-4.56h4.38zm0-18.6H277.61v-4.56H457v4.52h1v-4.52h4.38zM0 0h554.21v12.06H0z"
        />
        <path
          fill="url(#prefix__linear-gradient)"
          d="M548.37 28L6.34 27.3 15 15.11h524.21L548.37 28z"
        />
        <path
          fill="url(#prefix__linear-gradient-2)"
          d="M548.37 46.6L6.34 45.9 15 33.71h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-3)"
          d="M548.37 65.2L6.34 64.5 15 52.3h524.21l9.16 12.9z"
        />
        <path
          fill="url(#prefix__linear-gradient-4)"
          d="M548.37 83.79l-542.03-.7L15 70.9h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-5)"
          d="M548.37 102.39l-542.03-.7L15 89.5h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-6)"
          d="M548.37 120.98l-542.03-.7L15 108.09h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-7)"
          d="M548.37 139.51l-542.03-.7L15 126.62h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-8)"
          d="M548.37 158.1l-542.03-.69 8.66-12.2h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-9)"
          d="M548.37 176.7L6.34 176 15 163.81h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-10)"
          d="M548.37 195.3l-542.03-.7L15 182.4h524.21l9.16 12.9z"
        />
        <path
          fill="url(#prefix__linear-gradient-11)"
          d="M548.37 213.89l-542.03-.7L15 201h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__linear-gradient-12)"
          d="M548.37 232.49l-542.03-.7L15 219.6h524.21l9.16 12.89z"
        />
      </svg>
    );
  } else if (valance === 'Yes' && !subProductType?.includes('Timber')) {
    return (
      <svg
        id="prefix__Layer_1"
        data-name="Layer 1"
        viewBox="0 0 554.21 415"
        {...props}
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="venetianBlind50"
            patternUnits="userSpaceOnUse"
            width="100"
            height="100"
          >
            <image href={patternUrl} x="0" y="0" width="100" height="100" />
          </pattern>
        </defs>
        <defs>
          <linearGradient
            id="prefix__New_Gradient_Swatch_1"
            x1={277.36}
            y1={29.52}
            x2={277.36}
            y2={19.75}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.49} stopOpacity={0} />
            <stop offset={1} stopOpacity={0.3} />
          </linearGradient>
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-2"
            x1={277.36}
            y1={48.12}
            x2={277.36}
            y2={35.23}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-3"
            x1={277.36}
            y1={66.71}
            x2={277.36}
            y2={53.82}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-4"
            x1={277.36}
            y1={85.31}
            x2={277.36}
            y2={72.42}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-5"
            x1={277.36}
            y1={103.91}
            x2={277.36}
            y2={91.01}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-6"
            x1={277.36}
            y1={122.5}
            x2={277.36}
            y2={109.61}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-7"
            x1={277.36}
            y1={141.03}
            x2={277.36}
            y2={128.13}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-8"
            x1={277.36}
            y1={159.62}
            x2={277.36}
            y2={146.73}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-9"
            x1={277.36}
            y1={178.22}
            x2={277.36}
            y2={165.33}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-10"
            x1={277.36}
            y1={196.81}
            x2={277.36}
            y2={183.92}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-11"
            x1={277.36}
            y1={215.41}
            x2={277.36}
            y2={202.52}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <linearGradient
            id="prefix__New_Gradient_Swatch_1-12"
            x1={277.36}
            y1={234.01}
            x2={277.36}
            y2={221.11}
            xlinkHref="#prefix__New_Gradient_Swatch_1"
          />
          <pattern
            id="prefix__New_Pattern_Swatch_8"
            data-name="New Pattern Swatch 8"
            width={135}
            height={135}
            patternTransform="translate(-75.51 -137.27)"
            patternUnits="userSpaceOnUse"
          >
            <path className="prefix__cls-1" d="M0 0h135v135H0z" />
            <use xlinkHref="#prefix__image" />
          </pattern>
          <pattern
            id="prefix__New_Pattern_Swatch_8-3"
            data-name="New Pattern Swatch 8"
            width={135}
            height={135}
            patternTransform="translate(-75.51 -137.27)"
            patternUnits="userSpaceOnUse"
          >
            <path className="prefix__cls-1" d="M0 0h135v135H0z" />
            <use xlinkHref="#prefix__image" />
          </pattern>
          <pattern
            id="prefix__New_Pattern_Swatch_8-5"
            data-name="New Pattern Swatch 8"
            width={135}
            height={135}
            patternTransform="translate(-73.51 -32.47)"
            patternUnits="userSpaceOnUse"
          >
            <path className="prefix__cls-1" d="M0 0h135v135H0z" />
            <use xlinkHref="#prefix__image" />
          </pattern>
          <style>
            {
              '.prefix__cls-1,.prefix__cls-18{fill:none}.prefix__cls-18{stroke:gray;stroke-miterlimit:10}'
            }
          </style>
          <image
            id="prefix__image"
            width={135}
            height={135}
            xlinkHref="data:image/jpeg;base64,/9j/4QAYRXhpZgAASUkqAAgAAAAAAAAAAAAAAP/sABFEdWNreQABAAQAAAA8AAD/4QOHaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLwA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/PiA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJBZG9iZSBYTVAgQ29yZSA2LjAtYzAwMiA3OS4xNjQ0ODgsIDIwMjAvMDcvMTAtMjI6MDY6NTMgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9IkNFRjIxNDc4MUM4QjhEREE3RDk2NDRCMEFGQkNBODMzIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjY3RkVENkZBNEJDRjExRUI4NzNFRkYwQURFNzg2ODJBIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjY3RkVENkY5NEJDRjExRUI4NzNFRkYwQURFNzg2ODJBIiB4bXA6Q3JlYXRvclRvb2w9IkNhcHR1cmUgT25lIFBybyAoZm9yIFNvbnkpIDEyLjEgV2luZG93cyI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjZhYmNiMmQ5LTU3OTgtNDVkNy04NzkwLWM0YmYwZDRjZmFlNyIgc3RSZWY6ZG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOmE4MjQwMTI1LWFhOTgtNjE0NS04NWUxLTViODM2OThmNDk5MiIvPiA8L3JkZjpEZXNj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"
          />
        </defs>
        <path
          fill="url(#prefix__New_Pattern_Swatch_8)"
          d="M456.96 105.09h1v4.52h-1z"
        />
        <path
          fill="url(#prefix__New_Pattern_Swatch_8-3)"
          d="M97.44 105.09h1v4.52h-1z"
        />
        <path
          d="M0 0v19.75h12.78L5 30.71h86.37v4.52H15L5 49.3h86.37v4.52H15L5 67.9h86.37v4.52H15L5 86.49h86.37V91H15L5 105.09h86.37v4.52H15L5 123.69h86.37v4.44H15L5 142.21h86.37v4.59H15L5 160.88h86.37v4.52H15L5 179.47h86.37V184H15L5 198.07h86.37v4.52H15L5 216.67h86.37v4.52H15L5 235.26h86.37v6.63H5v13.26h82.9a2.08 2.08 0 000 4.16h7.94a2.08 2.08 0 100-4.16h177.3a2.08 2.08 0 100 4.16h7.94a2.08 2.08 0 100-4.16h177.79a2.08 2.08 0 100 4.16h7.94a2.08 2.08 0 000-4.16h82.4v-13.26h-85.87v-6.63h85.87l-10-14.07h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.07h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.59h85.87l-10-14.08h-75.87v-4.44h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.09h-75.87v-4.51h85.87l-10-14.07h-75.87V67.9h85.87l-10-14.08h-75.87V49.3h85.87l-10-14.07h-75.87v-4.52h85.87l-7.78-11h12.78V0zm277.61 72.42V67.9H457v4.52zM457 86.49V91H277.61v-4.51zm-179.35 37.2H457v4.44H277.61zm0 78.9v-4.52H457v4.52zM457 216.67v4.52H277.61v-4.52zM277.61 184v-4.52H457V184zM92.37 72.42V67.9h5.07v4.52zm5.07 14.07V91h-5.07v-4.51zm-5.07 37.2h5.07v4.44h-5.07zm0 78.9v-4.52h5.07v4.52zm5.07 14.08v4.52h-5.07v-4.52zM92.37 184v-4.52h5.07V184zm184.24 57.9H98.44v-6.63h-1v6.63h-5.07v-6.63h184.24zm0-20.7H98.44v-4.52h178.17zm0-18.6H98.44v-4.52h178.17zm0-18.6H98.44v-4.52h178.17zm0-18.59H98.44v-4.52h-1v4.52h-5.07v-4.52h184.24zm0-18.6H92.37v-4.59h5.07v4.52h1v-4.52h178.17zm0-18.67H98.44v-4.44h178.17zm0-18.52H92.37v-4.52h184.24zm0-18.6H98.44v-4.53h178.17zm0-18.59H98.44V67.9h178.17zm0-18.6H92.37V49.3h5.07v4.52h1V49.3h178.17zm0-18.59H98.44v-4.53h-1v4.52h-5.07v-4.52h184.24zm185.73 206.65H458v-6.63h-1v6.63H277.61v-6.63h184.73zm0-20.7H458v-4.52h4.38zm0-18.6H458v-4.52h4.38zm0-18.6H458v-4.52h4.38zm0-18.59H458v-4.52h-1v4.52H277.61v-4.52h184.73zm0-18.6H277.61v-4.59H457v4.52h1v-4.52h4.38zm0-18.67H458v-4.44h4.38zm0-18.52H277.61v-4.52h184.73zm0-18.6H458v-4.52h4.38zm0-18.59H458V67.9h4.38zm0-18.6H277.61V49.3H457v4.52h1V49.3h4.38zm0-18.59H458v-4.52h-1v4.52H277.61v-4.52h184.73z"
          fill="url(#venetianBlind50)"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1)"
          d="M12.78 19.75l-6.44 9.07 542.03.7-6.94-9.77H12.78z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-2)"
          d="M548.37 48.12l-542.03-.7L15 35.23h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-3)"
          d="M548.37 66.72l-542.03-.7L15 53.82h524.21l9.16 12.9z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-4)"
          d="M548.37 85.31l-542.03-.7L15 72.42h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-5)"
          d="M548.37 103.91l-542.03-.7L15 91.01h524.21l9.16 12.9z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-6)"
          d="M548.37 122.5l-542.03-.7L15 109.61h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-7)"
          d="M548.37 141.03l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-8)"
          d="M548.37 159.62l-542.03-.7L15 146.73h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-9)"
          d="M548.37 178.22l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-10)"
          d="M548.37 196.81l-542.03-.7L15 183.92h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-11)"
          d="M548.37 215.41l-542.03-.7L15 202.52h524.21l9.16 12.89z"
        />
        <path
          fill="url(#prefix__New_Gradient_Swatch_1-12)"
          d="M548.37 234.01l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
        />
        <g opacity={0.25}>
          <path
            className="prefix__cls-18"
            d="M277.11 19.75v235.4M462.84 19.75v235.4M457.46 30.71v4.52M457.46 49.3v4.52M457.46 67.9v4.52M457.46 86.49v4.52M457.46 105.09v4.52M457.46 123.69v4.52M457.46 142.21v4.52M457.46 160.88v4.52M457.46 179.47v4.52M457.46 198.07v4.52M457.46 216.67v4.52M457.46 235.26v6.63M97.94 30.71v4.52M97.94 49.3v4.52M97.94 67.9v4.52M97.94 86.49v4.52M97.94 105.09v4.52M97.94 123.69v4.52M97.94 142.21v4.52M97.94 160.88v4.52M97.94 179.47v4.52M97.94 198.07v4.52M97.94 216.67v4.52M97.94 235.26v6.63M91.87 19.75v235.4"
          />
        </g>
      </svg>
    );
  } else if (
    valance !== 'Yes' &&
    subProductType &&
    subProductType.includes('Timber')
  ) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        id="prefix__Layer_1"
        data-name="Layer 1"
        viewBox="0 0 554.21 415"
        {...props}
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="venetianBlind50"
            patternUnits="userSpaceOnUse"
            width="100"
            height="100"
          >
            <image href={patternUrl} x="0" y="0" width="100" height="100" />
          </pattern>
        </defs>
        <defs>
          <linearGradient
            id="prefix__linear-gradient"
            x1={277.44}
            y1={-353.92}
            x2={277.44}
            y2={-341.03}
            gradientTransform="matrix(1 0 0 -1 0 -325.89)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.49} stopOpacity={0} />
            <stop offset={1} stopOpacity={0.3} />
          </linearGradient>
          <linearGradient
            id="prefix__linear-gradient-2"
            x1={277.44}
            y1={-372.52}
            x2={277.44}
            y2={-359.63}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-3"
            x1={277.44}
            y1={-391.12}
            x2={277.44}
            y2={-378.22}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-4"
            x1={277.44}
            y1={-409.71}
            x2={277.44}
            y2={-396.82}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-5"
            x1={277.44}
            y1={-428.31}
            x2={277.44}
            y2={-415.42}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-6"
            x1={277.44}
            y1={-446.9}
            x2={277.44}
            y2={-434.01}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-7"
            x1={277.44}
            y1={-465.43}
            x2={277.44}
            y2={-452.54}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-8"
            x1={277.44}
            y1={-484.02}
            x2={277.44}
            y2={-471.13}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-9"
            x1={277.44}
            y1={-502.62}
            x2={277.44}
            y2={-489.73}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-10"
            x1={277.44}
            y1={-521.22}
            x2={277.44}
            y2={-508.32}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-11"
            x1={277.44}
            y1={-539.81}
            x2={277.44}
            y2={-526.92}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__linear-gradient-12"
            x1={277.44}
            y1={-558.41}
            x2={277.44}
            y2={-545.52}
            xlinkHref="#prefix__linear-gradient"
          />
          <style>{'.prefix__cls-1{fill:url(#venetianBlind50)}'}</style>
        </defs>
        <path
          className="prefix__headrail"
          fill={bottomAndTopRailHex}
          d="M0 0h554.21v12.06H0z"
        />
        <path
          className="prefix__cls-1"
          d="M549.21 47.73l-10-14.07h-75.87v-4.52h85.87l-10-14.08h-75.87v-3h-1v3H458v-3h-1v3H277.61v-3h-1v3H98.44v-3h-1v3h-5.07v-3h-1v3H15L5 29.14h86.37v4.52H15L5 47.73h86.37v4.52H15L5 66.33h86.37v4.52H15L5 85h86.37v4.5H15l-10 14h86.37v4.5H15L5 122.12h86.37v4.45H15L5 140.64h86.37v4.59H15L5 159.31h86.37v4.52H15L5 178h86.37v4.52H15l-10 14h86.37V201H15L5 215.1h86.37v4.52H15L5 233.69h86.37v6.62h1v-6.63h5.07v6.63h1v-6.63h178.17v6.63h1v-6.58H457v6.58h1v-6.58h4.34v6.58h1v-6.62h85.87l-10-14.07h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.07h-75.87V178h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.59h85.87l-10-14.07h-75.87v-4.45h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.07h-75.87V85h85.87l-10-14.08h-75.87v-4.59h85.87l-10-14.08h-75.87v-4.52zM92.37 29.14h5.07v4.52h-5.07zm0 18.59h5.07v4.52h-5.07zm0 18.6h5.07v4.52h-5.07zm0 18.6h5.07v4.52h-5.07zm0 18.59h5.07V108h-5.07zm0 18.6h5.07v4.45h-5.07zm5.07 97.49h-5.07v-4.52h5.07zm0-18.6h-5.07v-4.52h5.07zm0-18.59h-5.07V178h5.07zm0-18.64h-5.07v-4.52h5.07zm179.17 55.79H98.44v-4.52h178.17zm0-18.6H98.44v-4.52h178.17zm0-18.54H98.44V178h178.17zm0-18.6H98.44v-4.52h178.17zm0-18.6H92.37v-4.59h5.07v4.52h1v-4.52h178.17zm0-18.66H98.44v-4.45h178.17zm0-18.55H98.44v-4.52h178.17zm0-18.59H98.44v-4.5h178.17zm0-18.58H98.44v-4.54h178.17zm0-18.6H98.44v-4.54h178.17zm0-18.61H98.44v-4.52h178.17zM458 29.14h4.34v4.56H458zm-180.39 0H457v4.52H277.61zm0 37.19H457v4.52H277.61zm0 18.62H457v4.5H277.61zm0 37.17H457v4.45H277.61zM457 219.62H277.61v-4.52H457zm0-18.6H277.61v-4.52H457zm0-18.59H277.61V178H457zm0-18.56H277.61v-4.52H457zm5.34 55.79H458v-4.52h4.38zm0-18.6H458v-4.52h4.38zm0-18.59H458V178h4.38zm-4.34-18.6v-4.52h4.34v4.52zm4.34-18.6H277.61v-4.59H457v4.52h1v-4.52h4.38zm0-18.66H458v-4.45h4.38zm0-18.53H277.61v-4.52H457V108h1v-4.48h4.38zm0-18.59H458V85h4.38zm0-18.6H458v-4.56h4.38zm0-18.6H277.61v-4.56H457v4.52h1v-4.52h4.38zM5 253.62h82.9a2.09 2.09 0 000 4.17h7.94a2.09 2.09 0 10.29-4.17h177a2.09 2.09 0 00-.29 4.17h8.23a2.09 2.09 0 000-4.17h177.8a2.09 2.09 0 10-.29 4.17h8.23a2.09 2.09 0 000-4.17h82.4v-13.26H5z"
        />
        <g id="prefix__Top">
          <path
            fill="url(#prefix__linear-gradient)"
            d="M548.45 28.03l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-2)"
            d="M548.45 46.63l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-3)"
            d="M548.45 65.23l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
          />
          <path
            fill="url(#prefix__linear-gradient-4)"
            d="M548.45 83.82l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-5)"
            d="M548.45 102.42l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-6)"
            d="M548.45 121.01l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-7)"
            d="M548.45 139.54l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-8)"
            d="M548.45 158.13l-542.03-.69 8.66-12.2h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-9)"
            d="M548.45 176.73l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-10)"
            d="M548.45 195.33l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
          />
          <path
            fill="url(#prefix__linear-gradient-11)"
            d="M548.45 213.92l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__linear-gradient-12)"
            d="M548.45 232.52l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
        </g>
      </svg>
    );
  } else {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        data-name="Layer 1"
        viewBox="0 0 554.2 415"
        {...props}
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="venetianBlind50"
            patternUnits="userSpaceOnUse"
            width="100"
            height="100"
          >
            <image href={patternUrl} x="0" y="0" width="100" height="100" />
          </pattern>
        </defs>
        <defs>
          <linearGradient
            id="prefix__linear-gradient"
            x1={277.36}
            y1={-351.63}
            x2={277.36}
            y2={-341.86}
            gradientTransform="matrix(1 0 0 -1 .01 -322.11)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.49} stopOpacity={0} />
            <stop offset={1} stopOpacity={0.3} />
          </linearGradient>
          <linearGradient
            id="prefix__linear-gradient-2"
            x1={277.36}
            y1={-370.23}
            x2={277.36}
            y2={-357.34}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__f"
            x1={277.36}
            y1={-388.83}
            x2={277.36}
            y2={-375.93}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__g"
            x1={277.36}
            y1={-407.42}
            x2={277.36}
            y2={-394.53}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__h"
            x1={277.36}
            y1={-426.02}
            x2={277.36}
            y2={-413.12}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__i"
            x1={277.36}
            y1={-444.61}
            x2={277.36}
            y2={-431.72}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__j"
            x1={277.36}
            y1={-463.14}
            x2={277.36}
            y2={-450.24}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__k"
            x1={277.36}
            y1={-481.73}
            x2={277.36}
            y2={-468.84}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__l"
            x1={277.36}
            y1={-500.33}
            x2={277.36}
            y2={-487.43}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__m"
            x1={277.36}
            y1={-518.92}
            x2={277.36}
            y2={-506.03}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__n"
            x1={277.36}
            y1={-537.52}
            x2={277.36}
            y2={-524.63}
            xlinkHref="#prefix__linear-gradient"
          />
          <linearGradient
            id="prefix__o"
            x1={277.36}
            y1={-556.12}
            x2={277.36}
            y2={-543.22}
            xlinkHref="#prefix__linear-gradient"
          />
          <pattern
            id="prefix__c"
            data-name="New Pattern Swatch 8"
            width={135}
            height={135}
            patternTransform="matrix(1 0 0 -1 -29.9 1002.74)"
            patternUnits="userSpaceOnUse"
            viewBox="0 0 135 135"
          >
            <path fill="none" d="M0 0h135v135H0z" />
            <path fill="none" d="M0 0h135v135H0z" />
            <path fill="none" d="M0 0h135v135H0z" />
            <path fill="none" d="M0 0h135v135H0z" />
            <use
              transform="matrix(1 0 0 -1 0 135)"
              xlinkHref="#prefix__a"
              style={{
                isolation: 'isolate',
              }}
            />
          </pattern>
          <pattern
            id="prefix__d"
            data-name="New Pattern Swatch 8-3"
            width={135}
            height={135}
            patternTransform="matrix(1 0 0 -1 -29.9 1002.74)"
            patternUnits="userSpaceOnUse"
            viewBox="0 0 135 135"
          >
            <path fill="none" d="M0 0h135v135H0z" />
            <path fill="none" d="M0 0h135v135H0z" />
            <path fill="none" d="M0 0h135v135H0z" />
            <path fill="none" d="M0 0h135v135H0z" />
            <use
              data-name="image"
              transform="matrix(1 0 0 -1 0 135)"
              xlinkHref="#prefix__a"
              style={{
                isolation: 'isolate',
              }}
            />
          </pattern>
          <image
            id="prefix__a"
            width={135}
            height={135}
            xlinkHref="data:image/png;base64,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"
          />
        </defs>
        <path
          d="M549.21 49.3l-10-14.07h-75.87v-4.52h85.87L543.72 23l-2.25-3.17-.05-.07H12.79L10.47 23 5 30.71h86.37v4.52H15L5 49.3h86.37v4.52H15L5 67.9h86.37v4.52H15L5 86.49h86.37V91H15L5 105.09h86.37v4.52H15L5 123.69h86.37v4.44H15L5 142.21h86.37v4.59H15L5 160.88h86.37v4.52H15L5 179.47h86.37V184H15L5 198.07h86.37v4.52H15L5 216.67h86.37v4.52H15L5 235.26h86.37v6.63h1v-6.62h5.07v6.62h1v-6.62h178.17v6.62h1v-6.63H457v6.63h1v-6.63h4.34v6.63h1v-6.63h85.87l-10-14.07h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.07h-75.87v-4.52h85.87l-10-14.08h-75.87v-4.59h85.87l-10-14.08h-75.87v-4.44h85.87l-10-14.08h-75.87v-4.52h85.87l-10-14.09h-75.87v-4.51h85.87l-10-14.07h-75.87V67.9h85.87l-10-14.08h-75.87V49.3zm-86.87-18.59v4.52H458v-4.52zm-5.34 0v4.52H277.61v-4.52zM277.61 72.42V67.9H457v4.52zM457 86.49V91H277.61v-4.51zM277.61 53.82V49.3H457v4.52zm0 69.87H457v4.44H277.61zm0-14.08v-4.52h184.73v4.52zM97.44 30.71v4.52h-5.07v-4.52zm-5.07 41.71V67.9h5.07v4.52zm5.07 14.07V91h-5.07v-4.51zm-5.07 37.2h5.07v4.44h-5.07zm5.07 97.5h-5.07v-4.52h5.07zm0-18.6h-5.07v-4.52h5.07zm0-18.59h-5.07v-4.52h5.07zm0-18.59h-5.07v-4.52h5.07zm179.17 55.79H98.44v-4.52h178.17zm0-18.6H98.44v-4.52h178.17zm0-18.6H98.44v-4.52h178.17zm0-18.59H98.44v-4.52h178.17zm0-18.6H92.37v-4.59h5.07v4.52h1v-4.52h178.17zm0-18.67H98.44v-4.44h178.17zm0-18.52H92.37v-4.52h184.24zm0-18.62H98.44v-4.51h178.17zm0-18.57H98.44V67.9h178.17zm0-18.6H92.37V49.3h5.07v4.51h1V49.3h178.17zm0-18.59H98.44v-4.53h178.17zM457 221.19H277.61v-4.52H457zm0-18.6H277.65v-4.52H457zm0-18.59H277.61v-4.52H457zm0-18.6H277.61v-4.52H457zm5.34 55.79H458v-4.52h4.38zm0-18.6H458v-4.52h4.38zm0-18.6H458v-4.52h4.38zM458 165.4v-4.52h4.34v4.52zm4.34-18.6H277.61v-4.59H457v4.52h1v-4.52h4.38zm0-18.67H458v-4.44h4.38zm0-37.12H458v-4.52h4.38zm0-18.59H458V67.9h4.38zm0-18.6H458V49.3h4.38z"
          fill="url(#venetianBlind50)"
        />
        <path
          fill="url(#venetianBlind50)"
          d="M549.22 30.71H5l5.47-7.72h.01l2.31-3.26h528.64l.05.07v.01h.01v.01l2.25 3.17 5.48 7.72z"
        />
        <path
          d="M553.57 0H.79a62.31 62.31 0 000 19.75L10.48 23l2.32-3.26h528.69v.08l2.26 3.18 9.8-3.23v-.05A75.69 75.69 0 00553.57 0zM5 241.89v13.26h82.9a2.08 2.08 0 000 4.16h7.94a2.08 2.08 0 000-4.16h177.3a2.08 2.08 0 000 4.16h7.94a2.08 2.08 0 100-4.16h177.79a2.08 2.08 0 100 4.16h7.94a2.08 2.08 0 000-4.16h82.4v-13.26z"
          fill="url(#venetianBlind50)"
        />
        <path
          fill="url(#venetianBlind50)"
          d="M541.43 19.73H12.79L5 30.71h544.22l-7.79-10.98z"
        />
        <g>
          <path fill="url(#prefix__c)" d="M456.97 105.09h1v4.52h-1z" />
          <path fill="url(#prefix__d)" d="M97.45 105.09h1v4.52h-1z" />
          <path
            fill="url(#prefix__linear-gradient)"
            d="M12.79 19.75l-6.44 9.07 542.03.7-6.94-9.77H12.79z"
          />
          <path
            fill="url(#prefix__linear-gradient-2)"
            d="M548.38 48.12l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__f)"
            d="M548.38 66.72l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
          />
          <path
            fill="url(#prefix__g)"
            d="M548.38 85.31l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__h)"
            d="M548.38 103.91l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
          />
          <path
            fill="url(#prefix__i)"
            d="M548.38 122.5l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__j)"
            d="M548.38 141.03l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
          />
          <path
            fill="url(#prefix__k)"
            d="M548.38 159.62l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__l)"
            d="M548.38 178.22l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
          />
          <path
            fill="url(#prefix__m)"
            d="M548.38 196.81l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__n)"
            d="M548.38 215.41l-542.03-.7 8.66-12.19h524.21l9.16 12.89z"
          />
          <path
            fill="url(#prefix__o)"
            d="M548.38 234.01l-542.03-.7 8.66-12.2h524.21l9.16 12.9z"
          />
          <g opacity={0.25} fill="none" stroke="gray" strokeMiterlimit={10}>
            <path d="M277.12 19.75v235.4M462.85 19.75v235.4M457.47 30.71v4.52M457.47 49.3v4.52M457.47 67.9v4.52M457.47 86.49v4.52M457.47 105.09v4.52M457.47 123.69v4.52M457.47 142.21v4.52M457.47 160.88v4.52M457.47 179.47v4.52M457.47 198.07v4.52M457.47 216.67v4.52M457.47 235.26v6.63M97.95 30.71v4.52M97.95 49.3v4.52M97.95 67.9v4.52M97.95 86.49v4.52M97.95 105.09v4.52M97.95 123.69v4.52M97.95 142.21v4.52M97.95 160.88v4.52M97.95 179.47v4.52M97.95 198.07v4.52M97.95 216.67v4.52M97.95 235.26v6.63M91.88 19.75v235.4" />
          </g>
          <path
            style={{
              isolation: 'isolate',
            }}
            opacity={0.5}
            d="M553.44 19.75h-12l2.29 3.2 9.71-3.2zM.86 19.79h11.9l-2.25 3.17-9.65-3.17z"
          />
        </g>
      </svg>
    );
  }
};
