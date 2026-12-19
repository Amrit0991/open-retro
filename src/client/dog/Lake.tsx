import { Pines, Stones } from './Shore';
import { animateShore } from './drinking';
import { useId, useLayoutEffect, useRef } from 'react';
import './lake.css';

const shore =
  'M-20 137Q62 128 142 139T315 144Q387 136 458 157Q493 171 445 180Q533 176 615 191Q640 200 614 207Q706 205 747 230Q782 253 714 268Q607 298 442 277Q321 270 286 286Q182 309 -20 277C-163 239 -95 205 -119 189Q-137 147 -20 137Z';

export function WaterSurface() {
  const id = useId();
  const edge = useRef<SVGPathElement>(null);
  useLayoutEffect(() => {
    if (!edge.current?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = animateShore(edge.current);
    return () => animation.cancel();
  }, []);
  return (
    <div className="water-scene water-back" aria-hidden="true">
      <div className="lake">
        <svg viewBox="0 0 800 300" preserveAspectRatio="none" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <linearGradient id={id + 'water'} x2="0" y2="1">
              <stop stopColor="#a7e8ec" />
              <stop offset=".32" stopColor="#55c6dc" />
              <stop offset="1" stopColor="#1388a7" />
            </linearGradient>
            <clipPath id={id + 'wet'}>
              <path ref={edge} d={shore} />
            </clipPath>
            <clipPath id={id + 'bed'}>
              <path d={shore} />
            </clipPath>
          </defs>
          <circle fill="#ffd589" cx="275" cy="67" r="54" />
          <path
            d="M0 121L142 49L185 71L264 23L405 117L449 96L542 161"
            fill="none"
            stroke="#51494a"
            strokeWidth="4"
          />
          <path fill="#afc9c9" d="M0 134L142 50L185 72L264 24L405 119L449 97L542 161H0Z" />
          <path fill="#75989e" d="M264 24L246 73L210 114L274 70L304 88L301 61L385 121Z" />
          <path fill="#f5f5e9" d="M211 56L264 24L331 69L272 49L251 62L253 49Z" />
          <path
            fill="#526f7a"
            d="M272 50L285 76L275 70L292 101L320 115L302 80L332 100L317 81L360 111L304 64L304 87ZM142 52L154 79L148 75L160 101L177 73Z"
          />
          <path
            fill="#f2e3c5"
            d="M143 51L124 78L137 69L126 93L161 71L152 71ZM207 60L176 91L218 66L208 83L236 55Z"
          />
          <path
            fill="none"
            stroke="#536360"
            strokeWidth="1.7"
            d="M269 40L263 54L258 52L236 83M303 66L329 88L317 74M142 63L132 81M407 112L442 100"
          />
          <path fill="#638b7b" d="M0 88Q110 38 236 119Q288 93 356 100T584 179H0Z" />
          <path d="M18 125Q156 87 241 126Q325 76 472 147L447 159Z" fill="#365654" />
          <Pines />
          <path
            fill="#91a75e"
            stroke="#476243"
            strokeWidth="4"
            d="M-10 129Q202 102 469 149T731 221Q839 270 687 293L541 320H-10Z"
          />
          <path
            fill="#506c43"
            d="M0 133Q102 110 180 130Q154 123 125 129L130 122L91 131L99 124L37 136ZM370 142Q424 133 510 166L440 151L449 157Z"
          />
          <path d={shore} stroke="#f1cb84" strokeWidth="16" fill="#d7a468" />
          <g clipPath={`url(#${id + 'bed'})`}>
            <path d={shore} fill="#daaa70" stroke="#99683e" strokeWidth="10" />
            <path
              stroke="#ae784b"
              fill="none"
              strokeWidth="4"
              d="M12 213L119 204L164 230L256 229L284 190L354 175L424 199L479 192M119 204L144 163L123 146M164 230L140 266L190 291M256 229L298 254L331 243L386 275L446 260L491 284M386 275L418 232L397 212L424 199M331 243L327 220L284 190M491 284L510 240L563 231L609 255L647 222L697 227L714 251L678 278M563 231L538 188M609 255L630 286M66 283L78 250L53 210"
            />
            <path
              stroke="#f8d59b"
              strokeWidth="5"
              fill="none"
              d="M168 236L251 235M391 267L415 239M514 246L556 239M140 162L119 198M338 239L381 266"
            />
            {Array.from({ length: 60 }, (_, i) => (
              <ellipse
                key={i}
                cx={(i * 113) % 730}
                cy={146 + ((i * 23) % 141)}
                rx={2 + (i % 6)}
                ry={1 + (i % 2)}
                fill={i % 2 ? '#fee1ae' : '#885b43'}
                opacity=".6"
              />
            ))}
            <g className="lake-fill" clipPath={`url(#${id + 'wet'})`}>
              <rect x="-140" y="122" width="950" height="197" fill={`url(#${id + 'water'})`} />
              <g className="reflections" fill="#185765" opacity=".45">
                <path d="M0 137L32 172L55 145L96 186L124 150L151 165L196 141L284 157L332 144L394 171L417 149L527 186L556 150L0 108Z" />
                <path d="M0 158Q118 150 221 163L81 160L144 169L32 163ZM353 171Q400 161 484 176Z" />
              </g>
              {Array.from({ length: 11 }, (_, i) => (
                <path
                  key={i}
                  className="wavelet"
                  transform={`translate(${-((i * 37) % 90)} ${146 + 13 * i})`}
                  style={{ animationDelay: -i * 0.61 + 's', animationDuration: 2.6 + 0.27 * (i % 4) + 's' }}
                  stroke={i % 3 ? '#ddffff' : '#0d657f'}
                  strokeWidth={1.5 + (i % 3)}
                  opacity={0.35 + (i % 4) * 0.14}
                  fill="none"
                  d="M-100 0q45 -8 90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0"
                />
              ))}
              <g className="drinking-rings" fill="none" stroke="#e9ffff">
                {[0, 1, 2, 3].map((i) => (
                  <ellipse
                    key={i}
                    cx="752"
                    cy="246"
                    rx="60"
                    ry="18"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    style={{ animationDelay: 2.8 + 0.4 * i + 's' }}
                  />
                ))}
              </g>
              {Array.from({ length: 18 }, (_, i) => (
                <path
                  key={i}
                  className="glint"
                  fill="#fff9d6"
                  style={{ animationDelay: -i * 0.17 + 's' }}
                  transform={`translate(${53 + ((i * 157) % 659)} ${152 + ((i * 41) % 115)})`}
                  d="M0 -5Q0 0 11 0Q0 0 0 6Q0 0 -11 0Q0 0 0 -5"
                />
              ))}
            </g>
          </g>
          <g fill="#87966c" stroke="#435537" strokeWidth="4">
            <path d="M34 300Q35 241 5 217Q38 233 50 266Q48 217 79 196Q62 238 67 264Q97 226 130 235Q91 256 85 300Z" />
            <path d="M582 188Q580 150 565 134Q589 145 594 169L611 133L607 175L637 155L609 193Z" />
          </g>
          <path fill="none" stroke="#486342" strokeWidth="5" d="M20 290L17 186M61 289L45 198" />
          <path fill="none" stroke="#874926" strokeWidth="14" d="M17 187L15 156M45 202L40 176" />
          <path
            d="M34 290L20 241M52 271Q48 242 70 210M79 283L107 245M596 184L603 153"
            fill="none"
            stroke="#e7d878"
            strokeWidth="2"
          />
          <path d="M15 157L16 178M40 177L43 193" stroke="#e1a260" strokeWidth="3" />
          <Stones x={91} y={291} scale={1.2} />
          <Stones x={494} y={158} scale={0.69} />
          <Stones x={639} y={199} scale={0.43} />
        </svg>
        <svg className="duck" viewBox="0 0 100 80">
          <ellipse cx="49" cy="69" rx="41" ry="7" fill="#402b25" opacity=".22" />
          <g stroke="#713f21" strokeWidth="3" strokeLinejoin="round">
            <path d="M7 32Q21 45 46 37C26 -2 86 -6 79 35C99 79 0 88 7 32Z" fill="#ffcf38" />
            <path fill="#f59627" d="M72 29L95 25Q98 39 77 39Z" />
            <path fill="#ffe780" d="M20 42Q37 48 53 45Q43 69 20 42Z" />
          </g>
          <circle cx="68" cy="21" r="4" fill="#2e2420" />
        </svg>
        <div className="sip">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
