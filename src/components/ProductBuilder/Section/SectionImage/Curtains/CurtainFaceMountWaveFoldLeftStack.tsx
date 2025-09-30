import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../../../context/ProductBuilder/machine';
import { getCurtainRailHexColour } from '../../../../../helpers/getHexColorCode';
import { getPatternImages } from '../../../../../helpers/getPatternImages';

export const CurtainFaceMountWaveFoldLeftStack = React.forwardRef(
  (
    props: React.SVGProps<SVGSVGElement>,
    setProductImageRef: React.Ref<SVGSVGElement>,
  ) => {
    const [state] = useService(productBuilderMachine);
    const patternUrl = getPatternImages(state);

    const railColour = state.context.custom.trackColour
      ? state.context.custom.trackColour
      : 'Silver';
    const railColourHex = getCurtainRailHexColour(railColour);

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 684.4 812.68"
        {...props}
        preserveAspectRatio="none"
      >
        <pattern
          id="curtain"
          patternUnits="userSpaceOnUse"
          width="100"
          height="100"
        >
          <image href={patternUrl} x="0" y="0" width="100" height="100" />
        </pattern>
        <defs>
          <linearGradient
            id="prefix__linear-gradient"
            x1={39.9}
            y1={773.6}
            x2={698.2}
            y2={773.6}
            gradientTransform="matrix(1 0 0 -1 -13.8 813.84)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0.01} stopColor="#b7b8ba" />
            <stop offset={0.29} stopColor="#94989c" />
            <stop offset={0.65} stopColor="#bbbabe" />
            <stop offset={0.87} stopColor="#9a9ca0" />
            <stop offset={1} stopColor="#a3a5a8" />
            <stop offset={1} stopColor="#bfc2c6" />
          </linearGradient>
          <linearGradient
            id="prefix__linear-gradient-2"
            x1={9403.8}
            y1={410.35}
            x2={9686.3}
            y2={410.35}
            gradientTransform="rotate(180 4865.95 407)"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset={0} stopColor="#b5b7b9" stopOpacity={0.3} />
            <stop offset={0} stopColor="#c1c3c4" stopOpacity={0.3} />
            <stop offset={0.01} stopColor="#dcddde" stopOpacity={0.3} />
            <stop offset={0.02} stopColor="#eff0f0" stopOpacity={0.3} />
            <stop offset={0.02} stopColor="#fbfbfb" stopOpacity={0.3} />
            <stop offset={0.03} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.07} stopColor="#808082" stopOpacity={0.3} />
            <stop offset={0.07} stopColor="#89898b" stopOpacity={0.3} />
            <stop offset={0.07} stopColor="#a8a8aa" stopOpacity={0.3} />
            <stop offset={0.07} stopColor="#c4c4c5" stopOpacity={0.3} />
            <stop offset={0.07} stopColor="#dadada" stopOpacity={0.3} />
            <stop offset={0.07} stopColor="#ebebeb" stopOpacity={0.3} />
            <stop offset={0.08} stopColor="#f6f6f6" stopOpacity={0.3} />
            <stop offset={0.08} stopColor="#fdfdfd" stopOpacity={0.3} />
            <stop offset={0.09} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.14} stopColor="#6d6e71" stopOpacity={0.3} />
            <stop offset={0.14} stopColor="#858588" stopOpacity={0.3} />
            <stop offset={0.14} stopColor="#a5a6a8" stopOpacity={0.3} />
            <stop offset={0.14} stopColor="#c1c2c3" stopOpacity={0.3} />
            <stop offset={0.15} stopColor="#d8d8d9" stopOpacity={0.3} />
            <stop offset={0.15} stopColor="#eaeaea" stopOpacity={0.3} />
            <stop offset={0.15} stopColor="#f6f6f6" stopOpacity={0.3} />
            <stop offset={0.16} stopColor="#fdfdfd" stopOpacity={0.3} />
            <stop offset={0.17} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.18} stopColor="#f9f9f9" stopOpacity={0.3} />
            <stop offset={0.18} stopColor="#e9e9e9" stopOpacity={0.3} />
            <stop offset={0.19} stopColor="#cfcece" stopOpacity={0.3} />
            <stop offset={0.19} stopColor="#aaa9a9" stopOpacity={0.3} />
            <stop offset={0.2} stopColor="#7b7979" stopOpacity={0.3} />
            <stop offset={0.2} stopColor="#423f40" stopOpacity={0.3} />
            <stop offset={0.2} stopColor="#231f20" stopOpacity={0.3} />
            <stop offset={0.2} stopColor="#363334" stopOpacity={0.3} />
            <stop offset={0.21} stopColor="#605d5e" stopOpacity={0.3} />
            <stop offset={0.21} stopColor="#868485" stopOpacity={0.3} />
            <stop offset={0.21} stopColor="#a7a5a6" stopOpacity={0.3} />
            <stop offset={0.21} stopColor="#c3c1c2" stopOpacity={0.3} />
            <stop offset={0.21} stopColor="#d9d8d8" stopOpacity={0.3} />
            <stop offset={0.22} stopColor="#eaeaea" stopOpacity={0.3} />
            <stop offset={0.22} stopColor="#f6f6f6" stopOpacity={0.3} />
            <stop offset={0.22} stopColor="#fdfdfd" stopOpacity={0.3} />
            <stop offset={0.23} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.26} stopColor="#231f20" stopOpacity={0.3} />
            <stop offset={0.26} stopColor="#3d393a" stopOpacity={0.3} />
            <stop offset={0.26} stopColor="#656263" stopOpacity={0.3} />
            <stop offset={0.26} stopColor="#8a8888" stopOpacity={0.3} />
            <stop offset={0.26} stopColor="#aaa8a9" stopOpacity={0.3} />
            <stop offset={0.26} stopColor="#c5c4c4" stopOpacity={0.3} />
            <stop offset={0.26} stopColor="#dadada" stopOpacity={0.3} />
            <stop offset={0.27} stopColor="#ebeaeb" stopOpacity={0.3} />
            <stop offset={0.27} stopColor="#f6f6f6" stopOpacity={0.3} />
            <stop offset={0.27} stopColor="#fdfdfd" stopOpacity={0.3} />
            <stop offset={0.28} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.31} stopColor="#231f20" stopOpacity={0.5} />
            <stop offset={0.32} stopColor="#5c595a" stopOpacity={0.47} />
            <stop offset={0.32} stopColor="#8d8b8c" stopOpacity={0.44} />
            <stop offset={0.33} stopColor="#b6b5b5" stopOpacity={0.41} />
            <stop offset={0.33} stopColor="#d6d5d5" stopOpacity={0.38} />
            <stop offset={0.33} stopColor="#edecec" stopOpacity={0.35} />
            <stop offset={0.34} stopColor="#fafafa" stopOpacity={0.32} />
            <stop offset={0.34} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.34} stopColor="#dad9da" stopOpacity={0.31} />
            <stop offset={0.35} stopColor="#a3a1a2" stopOpacity={0.33} />
            <stop offset={0.36} stopColor="#757373" stopOpacity={0.34} />
            <stop offset={0.37} stopColor="#514e4f" stopOpacity={0.36} />
            <stop offset={0.38} stopColor="#383435" stopOpacity={0.38} />
            <stop offset={0.39} stopColor="#282525" stopOpacity={0.39} />
            <stop offset={0.39} stopColor="#231f20" stopOpacity={0.4} />
            <stop offset={0.39} stopColor="#2c2829" stopOpacity={0.4} />
            <stop offset={0.39} stopColor="#5d5a5b" stopOpacity={0.39} />
            <stop offset={0.4} stopColor="#888687" stopOpacity={0.38} />
            <stop offset={0.4} stopColor="#adabac" stopOpacity={0.37} />
            <stop offset={0.41} stopColor="#cbcaca" stopOpacity={0.36} />
            <stop offset={0.41} stopColor="#e2e1e1" stopOpacity={0.34} />
            <stop offset={0.41} stopColor="#f2f2f2" stopOpacity={0.33} />
            <stop offset={0.42} stopColor="#fcfcfc" stopOpacity={0.32} />
            <stop offset={0.42} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.43} stopColor="#edeced" stopOpacity={0.34} />
            <stop offset={0.44} stopColor="#bdbcbd" stopOpacity={0.41} />
            <stop offset={0.45} stopColor="#726f70" stopOpacity={0.5} />
            <stop offset={0.46} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.49} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.51} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.53} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.54} stopColor="#f0efef" stopOpacity={0.33} />
            <stop offset={0.54} stopColor="#c8c7c7" stopOpacity={0.39} />
            <stop offset={0.55} stopColor="#878485" stopOpacity={0.48} />
            <stop offset={0.56} stopColor="#2e2b2b" stopOpacity={0.59} />
            <stop offset={0.56} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.56} stopColor="#3b3738" stopOpacity={0.58} />
            <stop offset={0.57} stopColor="#6e6b6c" stopOpacity={0.54} />
            <stop offset={0.57} stopColor="#9b9999" stopOpacity={0.5} />
            <stop offset={0.58} stopColor="#bfbebe" stopOpacity={0.46} />
            <stop offset={0.58} stopColor="#dbdada" stopOpacity={0.42} />
            <stop offset={0.59} stopColor="#efefef" stopOpacity={0.38} />
            <stop offset={0.59} stopColor="#fbfbfb" stopOpacity={0.34} />
            <stop offset={0.6} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.6} stopColor="#fefefe" stopOpacity={0.3} />
            <stop offset={0.61} stopColor="#b1b0b0" stopOpacity={0.39} />
            <stop offset={0.62} stopColor="#747272" stopOpacity={0.46} />
            <stop offset={0.63} stopColor="#484546" stopOpacity={0.52} />
            <stop offset={0.64} stopColor="#2d292a" stopOpacity={0.57} />
            <stop offset={0.65} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.65} stopColor="#383435" stopOpacity={0.58} />
            <stop offset={0.66} stopColor="#737172" stopOpacity={0.52} />
            <stop offset={0.66} stopColor="#a5a4a4" stopOpacity={0.47} />
            <stop offset={0.67} stopColor="#cccbcc" stopOpacity={0.42} />
            <stop offset={0.67} stopColor="#e8e8e8" stopOpacity={0.37} />
            <stop offset={0.68} stopColor="#f9f9f9" stopOpacity={0.33} />
            <stop offset={0.68} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.68} stopColor="#ececec" stopOpacity={0.32} />
            <stop offset={0.7} stopColor="#817f7f" stopOpacity={0.46} />
            <stop offset={0.7} stopColor="#3d3a3b" stopOpacity={0.56} />
            <stop offset={0.71} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.73} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.73} stopColor="#fbfbfb" stopOpacity={0.34} />
            <stop offset={0.73} stopColor="#f1f0f0" stopOpacity={0.39} />
            <stop offset={0.74} stopColor="#dfdede" stopOpacity={0.42} />
            <stop offset={0.74} stopColor="#c5c4c4" stopOpacity={0.46} />
            <stop offset={0.74} stopColor="#a4a2a3" stopOpacity={0.5} />
            <stop offset={0.74} stopColor="#7c797a" stopOpacity={0.54} />
            <stop offset={0.75} stopColor="#4d4a4a" stopOpacity={0.57} />
            <stop offset={0.75} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.79} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.8} stopColor="#9f9d9d" stopOpacity={0.42} />
            <stop offset={0.81} stopColor="#464243" stopOpacity={0.55} />
            <stop offset={0.82} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.85} stopColor="#fff" stopOpacity={0.3} />
            <stop offset={0.86} stopColor="#d7d7d7" stopOpacity={0.3} />
            <stop offset={0.86} stopColor="#a8a6a7" stopOpacity={0.3} />
            <stop offset={0.87} stopColor="#7f7d7d" stopOpacity={0.3} />
            <stop offset={0.87} stopColor="#5e5b5c" stopOpacity={0.3} />
            <stop offset={0.88} stopColor="#444141" stopOpacity={0.3} />
            <stop offset={0.88} stopColor="#322e2f" stopOpacity={0.3} />
            <stop offset={0.89} stopColor="#272324" stopOpacity={0.3} />
            <stop offset={0.89} stopColor="#231f20" stopOpacity={0.3} />
            <stop offset={0.93} stopColor="#fff" stopOpacity={0} />
            <stop offset={0.93} stopColor="#d6d5d6" stopOpacity={0.08} />
            <stop offset={0.94} stopColor="#979596" stopOpacity={0.22} />
            <stop offset={0.95} stopColor="#656263" stopOpacity={0.35} />
            <stop offset={0.95} stopColor="#413e3e" stopOpacity={0.46} />
            <stop offset={0.96} stopColor="#2b2728" stopOpacity={0.54} />
            <stop offset={0.96} stopColor="#231f20" stopOpacity={0.6} />
            <stop offset={0.98} stopColor="#fff" stopOpacity={0} />
            <stop offset={1} stopOpacity={0.5} />
          </linearGradient>
          <style>{'.prefix__cls-1{isolation:isolate}'}</style>
        </defs>
        <g className="prefix__cls-1">
          <g id="prefix__Layer_1" data-name="Layer 1" ref={setProductImageRef}>
            <image
              className="prefix__cls-1"
              width={352}
              height={815}
              xlinkHref="data:image/png;base64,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+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA+AJAA4QvADRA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"
              opacity={0.65}
            />
            <path fill={`${railColourHex}`} d="M26.1 35.24h658.3v10H26.1z" />
            <path
              d="M46.6 38.5c2.3-.8 8.2-2.4 8.8.3.7 3.4 6.4.8 7.8 0 .2-1.1 10.2-2.3 12.2 3.4 1 3.2 10.3 3.3 10.6-2.4.2-4.1 10.8-4.1 10.8.5 0 3.5 7.6 3.6 7.6-.2 0-3.4 9.1-3.5 9.1-.5s3.4 3.3 3.6-.1c.2-2.8 8.9-1.9 8.9 0 0 3.8 7.6 4.3 7.7.2.1-3.6 10.2-2.8 10.2.2 0 5.4 11.8 4.6 11.8 1.1 0-5.3 11.3-5.6 11.3-.5 0 4.6 7.1 4 7.1-1.1s10.5-3.8 10.5-1c.1 6 3.4 6 3.4.1 0-3.4 10.2-3.3 10.2.9s7.8 3.5 7.8-.7c-.3-2.8 11.5-3.4 11.6 2.9.1 4.6 11 4.7 11 .2 0-6 10.4-7.2 10.4-.8 0 3.3 8 4.1 7.9-.5s8.9-2.9 8.9 0 3.7 3.4 3.7.5 9.1-3.6 9 .7c-.1 3.4 7.6 3.9 7.6-1.2s11-4 11 2.1c0 3.4 11.3 2.8 11.3-.2s10.7-7.2 10.9-1.9c.2 6.2 7.4 2.7 7.4-1.3s11.4-2.3 11.4 1.3v730.8l-1-2.5c-2.3.8-8.2 2.4-8.8-.3-.7-3.4-6.4-.8-7.8 0-.2 1.1-10.2 2.3-12.2-3.4-1-3.2-10.3-3.3-10.6 2.4-.2 4.1-10.8 4.1-10.8-.5 0-3.5-7.6-3.6-7.6.2 0 3.4-9.1 3.5-9.1.5s-3.4-3.3-3.6.1c-.2 2.8-8.9 1.9-8.9 0 0-3.8-7.6-4.3-7.7-.2-.1 3.6-10.2 2.8-10.2-.2 0-5.4-11.8-4.6-11.8-1.1 0 5.3-11.3 5.6-11.3.5 0-4.6-7.1-4-7.1 1.1s-10.5 3.8-10.5 1c-.1-6-3.4-6-3.4-.1 0 3.4-10.2 3.3-10.2-.9s-7.8-3.5-7.8.7c.3 2.8-11.5 3.4-11.6-2.9-.1-4.6-11-4.7-11-.2 0 6-10.4 7.2-10.4.8 0-3.3-8-4.1-7.9.5s-8.9 2.9-8.9 0-3.7-3.4-3.7-.5-9.1 3.6-9-.7c.1-3.4-7.6-3.9-7.6 1.2s-11 4-11-2.1c0-3.4-11.3-2.8-11.3.2s-10.7 7.2-10.9 1.9c-.2-6.2-7.4-2.7-7.4 1.3s-11.4 2.3-11.4-1.3V36z"
              transform="translate(-13.8 -.16)"
              fill="url(#curtain)"
            />
            <path
              d="M46.6 38.5c2.3-.8 8.2-2.4 8.8.3.7 3.4 6.4.8 7.8 0 .2-1.1 10.2-2.3 12.2 3.4 1 3.2 10.3 3.3 10.6-2.4.2-4.1 10.8-4.1 10.8.5 0 3.5 7.6 3.6 7.6-.2 0-3.4 9.1-3.5 9.1-.5s3.4 3.3 3.6-.1c.2-2.8 8.9-1.9 8.9 0 0 3.8 7.6 4.3 7.7.2.1-3.6 10.2-2.8 10.2.2 0 5.4 11.8 4.6 11.8 1.1 0-5.3 11.3-5.6 11.3-.5 0 4.6 7.1 4 7.1-1.1s10.5-3.8 10.5-1c.1 6 3.4 6 3.4.1 0-3.4 10.2-3.3 10.2.9s7.8 3.5 7.8-.7c-.3-2.8 11.5-3.4 11.6 2.9.1 4.6 11 4.7 11 .2 0-6 10.4-7.2 10.4-.8 0 3.3 8 4.1 7.9-.5s8.9-2.9 8.9 0 3.7 3.4 3.7.5 9.1-3.6 9 .7c-.1 3.4 7.6 3.9 7.6-1.2s11-4 11 2.1c0 3.4 11.3 2.8 11.3-.2s10.7-7.2 10.9-1.9c.2 6.2 7.4 2.7 7.4-1.3s11.4-2.3 11.4 1.3v730.8l-1-2.5c-2.3.8-8.2 2.4-8.8-.3-.7-3.4-6.4-.8-7.8 0-.2 1.1-10.2 2.3-12.2-3.4-1-3.2-10.3-3.3-10.6 2.4-.2 4.1-10.8 4.1-10.8-.5 0-3.5-7.6-3.6-7.6.2 0 3.4-9.1 3.5-9.1.5s-3.4-3.3-3.6.1c-.2 2.8-8.9 1.9-8.9 0 0-3.8-7.6-4.3-7.7-.2-.1 3.6-10.2 2.8-10.2-.2 0-5.4-11.8-4.6-11.8-1.1 0 5.3-11.3 5.6-11.3.5 0-4.6-7.1-4-7.1 1.1s-10.5 3.8-10.5 1c-.1-6-3.4-6-3.4-.1 0 3.4-10.2 3.3-10.2-.9s-7.8-3.5-7.8.7c.3 2.8-11.5 3.4-11.6-2.9-.1-4.6-11-4.7-11-.2 0 6-10.4 7.2-10.4.8 0-3.3-8-4.1-7.9.5s-8.9 2.9-8.9 0-3.7-3.4-3.7-.5-9.1 3.6-9-.7c.1-3.4-7.6-3.9-7.6 1.2s-11 4-11-2.1c0-3.4-11.3-2.8-11.3.2s-10.7 7.2-10.9 1.9c-.2-6.2-7.4-2.7-7.4 1.3s-11.4 2.3-11.4-1.3V36z"
              transform="translate(-13.8 -.16)"
              style={{
                mixBlendMode: 'multiply',
              }}
              fill="url(#prefix__linear-gradient-2)"
            />
          </g>
        </g>
      </svg>
    );
  },
);
