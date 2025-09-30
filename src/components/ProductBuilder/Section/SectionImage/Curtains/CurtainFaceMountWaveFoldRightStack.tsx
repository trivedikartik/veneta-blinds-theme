import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../../../context/ProductBuilder/machine';
import { getCurtainRailHexColour } from '../../../../../helpers/getHexColorCode';
import { getPatternImages } from '../../../../../helpers/getPatternImages';

export const CurtainFaceMountWaveFoldRightStack = React.forwardRef(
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
        viewBox="0 0 689.1 813"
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
            gradientTransform="matrix(1 0 0 -1 -39.9 814)"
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
            x1={415.7}
            y1={409.85}
            x2={698.2}
            y2={409.85}
            gradientTransform="matrix(1 0 0 -1 0 814)"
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
            <path fill={`${railColourHex}`} d="M0 35.4h658.3v10H0z" />
            <image
              className="prefix__cls-1"
              width={350}
              height={813}
              transform="translate(339.1)"
              xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAV4AAAMtCAYAAADXAhlcAAAACXBIWXMAAAsSAAALEgHS3X78AAAgAElEQVR4Xuzd0Y7jxpn//ecpUuqeaU9iJ+uNEeRwsfgDPtyDPfVN5H7mfnITuYE9NLAI9myNILveeGJMeqYlkfW8B6yn+JCiunvG3WU77/cDCFKrpSJZrPpVsaSeUTMTAEA76aEXAACeFsELAI0RvADQGMELAI0RvADQGMELAI0RvADQGMELAI0RvADQGMELAI0RvADQGMELAI0RvADQGMELAI0RvADQGMELAI0RvADQGMELAI0RvADQGMELAI31D70A+DGoqj70mg9l/M+u+InQn3pbfKgD0pk+Xqzbp6rHh87XE3hM+U9yLFueo56eqsw138YPKf8x5/OHlP8xHrNPrvW+PdZPLng/pFI/xlOdiA/dzx+y3Q/d1lO7tO9PuF+1nNevX9/zMpGvv/76wW1++eWX99b1ahsffV5cg/r5WXlsW/8x6uex+/bcfhLBu3ECVOThThj90M700Al5oJGsf/fB22/g0XVaXvMhx6CPKfeSS2H67bffXqzzt2/fnv3u1atXF/f5888/3/zdQyG9JRzrh7z3UfX/iHZ8dtwPlXmfrfd+THkfWSfRkx7X2uvXrxf79VB/f24/avCuwmzRMGNnvNQBf2hn+oiAEdkImXVw3Lf9xzSmx7zmQz1mphitjyHu00PHf19gXvLVV1/Jn//858X73rx5c1bO3//+9wfL/uSTT87q/7PPPls899vf/tb++Mc/rl92r3V7e2w7E/nw+hfZLv9jyvmh7jufl+rkQhBfvLL5kON6bPuK+7barx89hH+04A2hqyIiv//972tlfvnllxo74VYHFPm4zvRQ51k1mLNZymMGhLVLA8RjPXY799kKtktiPT60799++62uy750vh7yxRdfqMg8m729vV2U89lnnz263Ddv3tT9vrm5qY99VvyXv/zlg89JbG9eR4+pH5GPr/9L/vVf//VRZT3Wf/zHf8i//du/bf7uvvP5UJ3E/rUVrrFtP7aOHtu+fN9++9vfmojI119/bSLTPq0Hhtbh2zx417NcD9xvv/1WvTG9efNG151QZNkRtzrTr3/9a/v666/lPuuGIiKy1YG+/PJL25rJxcbxoQ3A/elPf1r87Mf4MQ3/Q3idipxfqsfLdA+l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+VsC6bpOjsejtNY8eP1bDWW5QVcV4xaVKPMJ8gpVWYZu/F0tL558bzDlsUgIlK0GE547C/T1zxuPP9iFTiWyaoSr162D5VGdaWNb/p4YIDGIt8Jlqy683PX92fs+htl6FxYuHdPHiFcbZ3Usczt5TJDXdrFu41svfkyQrjzq9bac8fpzj3pvZBcGtA+oj0sDT3287ruyap+r969vC+uCfiqaB+9jXKirzRMTRrdY8Wf1HRpZbDTxDC9CZ6OT1wIvNBwRuRiM97nYMDY664M+9PWFN+rYkbbq5cxHdKKP9VAhmwND/eVG8Fzi+/yI9zyuQDk/L09YL1v8fM5PhMnBM/rQ8jfbzEa9nLVPubwtDXWrIh/dJ57VTy5475ld+nPeKbSoz0s4GVsNe6MjxQY6FfRhl3pbr7uvAW261DAemOGJfHhDv2R9zGf18gibdXOhEz2HdbkfHTy+z1vveUQYb1q3x48pY+WhAi79/sFG9QgPbfuxLpWzdS5jm7z0uovCEmb9RtWP6UcP3lz+Ww4R8T/P3XrZWadeBW59jTfwrYa97khPcPl172s/sKzoQ973HB3pgy/T75nBfVA5T+gpt1vr+EMCPGo4AD3kKbb70QF4jw8p4ywPNl/1E/ajB+8TWYRufG7DD+5E93jKsh7rKbb5gzvSxpXEP5IH29IDqI+lD60PleVk4LHb+cn6OQavru7nXzwcupd+9zEn8kMbz09Z6470j+L/r8d9SZP68H6+Xop75nXzJ/VzDN61p6jppyjjHxH1gp+ksIz3s2yjbb81/AM8sF6qcs9MGAB+Sn42wbvl0odoAPBT9nMNXhV5cBYMAD9JP9fgBYCfLYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIXABojeAGgMYIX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"
              opacity={0.65}
            />
            <path
              d="M697.2 39c-2.3-.8-8.2-2.4-8.8.3-.7 3.4-6.4.8-7.8 0-.2-1.1-10.2-2.3-12.2 3.4-1 3.2-10.3 3.3-10.6-2.4-.2-4.1-10.8-4.1-10.8.5 0 3.5-7.6 3.6-7.6-.2 0-3.4-9.1-3.5-9.1-.5s-3.4 3.3-3.6-.1c-.2-2.8-8.9-1.9-8.9 0 0 3.8-7.6 4.3-7.7.2-.1-3.6-10.2-2.8-10.2.2 0 5.4-11.8 4.6-11.8 1.1 0-5.3-11.3-5.6-11.3-.5 0 4.6-7.1 4-7.1-1.1s-10.5-3.8-10.5-1c-.1 6-3.4 6-3.4.1 0-3.4-10.2-3.3-10.2.9s-7.8 3.5-7.8-.7c.3-2.8-11.5-3.4-11.6 2.9-.1 4.6-11 4.7-11 .2 0-6-10.4-7.2-10.4-.8 0 3.3-8 4.1-7.9-.5s-8.9-2.9-8.9 0-3.7 3.4-3.7.5-9.1-3.6-9 .7c.1 3.4-7.6 3.9-7.6-1.2s-11-4-11 2.1c0 3.4-11.3 2.8-11.3-.2s-10.7-7.2-10.9-1.9c-.2 6.2-7.4 2.7-7.4-1.3s-11.4-2.3-11.4 1.3v730.8l1-2.5c2.3.8 8.2 2.4 8.8-.3.7-3.4 6.4-.8 7.8 0 .2 1.1 10.2 2.3 12.2-3.4 1-3.2 10.3-3.3 10.6 2.4.2 4.1 10.8 4.1 10.8-.5 0-3.5 7.6-3.6 7.6.2 0 3.4 9.1 3.5 9.1.5s3.4-3.3 3.6.1c.2 2.8 8.9 1.9 8.9 0 0-3.8 7.6-4.3 7.7-.2.1 3.6 10.2 2.8 10.2-.2 0-5.4 11.8-4.6 11.8-1.1 0 5.3 11.3 5.6 11.3.5 0-4.6 7.1-4 7.1 1.1s10.5 3.8 10.5 1c.1-6 3.4-6 3.4-.1 0 3.4 10.2 3.3 10.2-.9s7.8-3.5 7.8.7c-.3 2.8 11.5 3.4 11.6-2.9.1-4.6 11-4.7 11-.2 0 6 10.4 7.2 10.4.8 0-3.3 8-4.1 7.9.5s8.9 2.9 8.9 0 3.7-3.4 3.7-.5 9.1 3.6 9-.7c-.1-3.4 7.6-3.9 7.6 1.2s11 4 11-2.1c0-3.4 11.3-2.8 11.3.2s10.7 7.2 10.9 1.9c.2-6.2 7.4-2.7 7.4 1.3s11.4 2.3 11.4-1.3V36.5z"
              transform="translate(-39.9)"
              fill="url(#curtain)"
            />
            <path
              d="M697.2 39c-2.3-.8-8.2-2.4-8.8.3-.7 3.4-6.4.8-7.8 0-.2-1.1-10.2-2.3-12.2 3.4-1 3.2-10.3 3.3-10.6-2.4-.2-4.1-10.8-4.1-10.8.5 0 3.5-7.6 3.6-7.6-.2 0-3.4-9.1-3.5-9.1-.5s-3.4 3.3-3.6-.1c-.2-2.8-8.9-1.9-8.9 0 0 3.8-7.6 4.3-7.7.2-.1-3.6-10.2-2.8-10.2.2 0 5.4-11.8 4.6-11.8 1.1 0-5.3-11.3-5.6-11.3-.5 0 4.6-7.1 4-7.1-1.1s-10.5-3.8-10.5-1c-.1 6-3.4 6-3.4.1 0-3.4-10.2-3.3-10.2.9s-7.8 3.5-7.8-.7c.3-2.8-11.5-3.4-11.6 2.9-.1 4.6-11 4.7-11 .2 0-6-10.4-7.2-10.4-.8 0 3.3-8 4.1-7.9-.5s-8.9-2.9-8.9 0-3.7 3.4-3.7.5-9.1-3.6-9 .7c.1 3.4-7.6 3.9-7.6-1.2s-11-4-11 2.1c0 3.4-11.3 2.8-11.3-.2s-10.7-7.2-10.9-1.9c-.2 6.2-7.4 2.7-7.4-1.3s-11.4-2.3-11.4 1.3v730.8l1-2.5c2.3.8 8.2 2.4 8.8-.3.7-3.4 6.4-.8 7.8 0 .2 1.1 10.2 2.3 12.2-3.4 1-3.2 10.3-3.3 10.6 2.4.2 4.1 10.8 4.1 10.8-.5 0-3.5 7.6-3.6 7.6.2 0 3.4 9.1 3.5 9.1.5s3.4-3.3 3.6.1c.2 2.8 8.9 1.9 8.9 0 0-3.8 7.6-4.3 7.7-.2.1 3.6 10.2 2.8 10.2-.2 0-5.4 11.8-4.6 11.8-1.1 0 5.3 11.3 5.6 11.3.5 0-4.6 7.1-4 7.1 1.1s10.5 3.8 10.5 1c.1-6 3.4-6 3.4-.1 0 3.4 10.2 3.3 10.2-.9s7.8-3.5 7.8.7c-.3 2.8 11.5 3.4 11.6-2.9.1-4.6 11-4.7 11-.2 0 6 10.4 7.2 10.4.8 0-3.3 8-4.1 7.9.5s8.9 2.9 8.9 0 3.7-3.4 3.7-.5 9.1 3.6 9-.7c-.1-3.4 7.6-3.9 7.6 1.2s11 4 11-2.1c0-3.4 11.3-2.8 11.3.2s10.7 7.2 10.9 1.9c.2-6.2 7.4-2.7 7.4 1.3s11.4 2.3 11.4-1.3V36.5z"
              transform="translate(-39.9)"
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
