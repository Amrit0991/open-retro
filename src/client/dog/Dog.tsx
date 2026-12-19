import { ARCADE, Rift } from './Arcade';
import { HOCKEY, Hockey } from './Antics';
import { useId, useLayoutEffect, useRef, useEffect, useState } from 'react';
import { Head } from './Head';
import './dog.css';
import { move } from './motion';

export const tricks = [
  'On standby',
  'High five',
  'Zoomies',
  'Top dog',
  'Boop!',
  'Belly rubs',
  'Power nap',
  'Play bow',
  'Jump',
  'Catch',
  'Backflip',
  'Slap shot',
  'Water break',
  'Dash',
  'Bunny hops',
  'Rift trick shot',
];
export const milestones = [3, 5, 8];
export function level(votes: number) {
  return milestones.filter((n) => votes >= n).length;
}

const brown = '#35242a',
  dark = '#211c23',
  white = '#fff7e6';

function Ticking({ points, color = brown }: { points: number[][]; color?: string }) {
  return (
    <g fill={color} stroke="none">
      {points.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 57}) scale(${r})`}>
          <path d="M-1 .2Q-1 -.8 -.3 -.6L0 -.86Q.9 -.76 1 -.3L.81 -.26Q1.16 .6 .2 .7L.29 .9Q-.63 .76 -1 .2" />
          {r > 4 && <path opacity=".6" d="M-.8 1l.43 .3-.5 .12ZM1.1 .6l.36-.4-.06 .52Z" />}
        </g>
      ))}
    </g>
  );
}

function useCoat() {
  const id = useId();
  const fur = 'url(#' + id + 'fur)';
  const liver = 'url(#' + id + 'liver)';
  const down = 'url(#' + id + 'down)';
  const paints = (
    <defs>
      <linearGradient id={id + 'fur'} x1="0%" y1="25%" x2="95%" y2="60%">
        <stop stopColor="#fff9e9" />
        <stop offset=".48" stopColor="#f2e5cf" />
        <stop offset=".85" stopColor="#d1bda8" />
        <stop offset="1" stopColor="#bda590" />
      </linearGradient>
      <linearGradient id={id + 'liver'} x1="90%" y1="5%" x2="52%" y2="92%">
        <stop stopColor="#704838" />
        <stop offset=".35" stopColor="#402c2b" />
        <stop offset="1" stopColor="#221a20" />
      </linearGradient>
      <linearGradient id={id + 'down'} x1="40%" y1="0%" x2="62%" y2="100%">
        <stop stopColor="#fef7e6" />
        <stop offset=".52" stopColor="#ebddcb" />
        <stop offset="1" stopColor="#b59a86" />
      </linearGradient>
    </defs>
  );
  return { paints, fur, liver, down };
}

function Hock({ paint }: { paint: string }) {
  return (
    <g className="hock">
      <path fill={paint} d="M427 359Q452 401 419 410L343 412Q324 398 340 389L382 377Q390 342 427 359Z" />
      <Ticking
        points={[
          [383, 402, 3],
          [365, 396, 2],
          [351, 396, 3],
          [400, 399, 2],
        ]}
      />
      <circle cx="345" cy="399" r="12" fill={paint} stroke="none" />
      <g className="backPaw">
        <path
          fill={paint}
          d="M349 386Q346 391 333 390Q309 387 304 395C290 398 288 414 306 413L345 412Q363 407 349 386"
        />
        <path fill="none" stroke="#9b7963" strokeWidth="1.5" d="M304 412q-2-10 7-14M317 412q-2-9 7-12" />
        <Ticking
          points={[
            [339, 395, 4],
            [328, 401, 2],
          ]}
        />
      </g>
    </g>
  );
}

function Body({ trick, tennis }: { trick: number; tennis: boolean }) {
  const { paints, fur, liver, down } = useCoat();
  return (
    <g className="spine" strokeWidth="2.15">
      {paints}
      <g className="tailBase">
        <g className="plume">
          <path
            fill={fur}
            d="M414 357C474 383 495 396 557 364L551 373L578 362Q570 381 550 390L560 389Q538 408 496 407L507 411Q457 418 416 399Z"
          />
          <path
            fill={liver}
            stroke="none"
            d="M423 364Q464 383 498 384L490 388L517 388L506 392L523 398L492 403L495 406Q453 413 416 394Z"
          />
          <path
            stroke="#a88568"
            fill="none"
            strokeWidth="1.4"
            d="M451 382Q500 406 541 382M466 395Q493 404 511 399M530 393l14-6"
          />
          <Ticking
            points={[
              [523, 386, 3],
              [536, 381, 2],
              [529, 391, 2],
              [548, 379, 2],
            ]}
          />
        </g>
      </g>
      <g className="backLeg">
        <g transform="translate(-36 -9)">
          <Hock paint="#bca58d" />
        </g>
      </g>
      <g className="farLeg">
        <path
          fill="#cdb8a3"
          d="M202 237C181 280 198 295 190 325L179 377Q178 385 164 387C146 389 137 405 152 407L198 407Q215 405 207 389Q204 384 210 353L232 258Z"
        />
        <path
          fill="#907661"
          stroke="none"
          d="M195 275L222 306Q201 373 205 399L156 405L201 405Q211 402 205 387Q200 363 195 356Q216 315 195 275"
        />
        <Ticking
          points={[
            [199, 315, 7],
            [202, 331, 5],
            [193, 339, 4],
            [193, 359, 3],
            [186, 368, 3],
            [176, 390, 3],
            [190, 351, 2],
            [210, 309, 4],
          ]}
        />
        <path fill="none" stroke="#6d5044" d="M156 406Q155 397 164 394M169 406Q168 398 175 396" />
      </g>
      {/* Neck, ribcage and saddle */}
      <path
        fill={fur}
        d="M194 127Q217 93 265 111C295 123 306 168 345 190C403 224 471 259 458 349L411 398L331 375C311 356 268 351 249 320L203 295Q176 277 177 243L173 251C164 211 191 200 189 169L182 178Z"
      />
      <path
        fill={liver}
        stroke="none"
        d="M279 124Q303 166 344 191L365 204Q353 204 354 234L350 229Q351 268 326 293L328 279Q312 292 308 310Q300 278 274 253L283 258Q250 221 267 193L268 205Q281 182 272 163L281 175Q290 149 279 124ZM381 215Q444 255 451 297L393 294L345 307Q360 288 364 268L365 276Q379 244 381 215"
      />
      <path
        fill="#21191f"
        opacity=".65"
        stroke="none"
        d="M305 167Q334 213 318 243L317 228Q309 251 311 268Q269 228 289 184L290 206Q307 189 305 167"
      />
      <path
        fill="none"
        stroke="#97694b"
        strokeWidth="1.6"
        d="M289 150Q308 189 337 198M301 176Q325 214 340 213M307 184Q317 208 315 219M384 227Q411 242 428 267M396 242l15 16"
      />
      <path
        fill="#aa917d"
        opacity=".7"
        stroke="none"
        d="M197 174Q231 150 269 161Q238 185 262 202L241 194Q242 210 257 222L239 217Q246 242 273 252L300 309L323 314L341 376L243 309L198 263L209 269Q175 236 197 174"
      />
      <path
        fill={white}
        stroke="none"
        d="M199 161Q223 171 254 167L239 178Q221 193 246 204L228 201Q232 219 249 226L219 217Q220 239 241 251L216 244Q215 263 226 276L200 255L203 267Q180 254 182 226L177 234Q178 216 193 198Z"
      />
      <path
        fill="none"
        stroke="#b59e88"
        strokeWidth="1.65"
        d="M187 211Q190 233 203 238M192 206Q199 224 221 230M202 195Q207 208 225 213M203 227Q201 240 214 251M258 131Q280 145 271 170M268 167Q259 180 257 193M360 235q4-18 12-21"
      />
      <path
        fill="none"
        stroke="#fff9e8"
        strokeWidth="2.2"
        d="M185 213Q178 230 188 254M190 232Q197 252 214 257M254 135Q266 162 252 181M256 182Q244 203 272 219M239 194Q248 206 260 206M350 262Q359 251 359 232"
      />
      <Ticking
        color="#684b40"
        points={[
          [196, 260, 4],
          [207, 267, 5],
          [205, 252, 2],
          [186, 242, 2],
          [215, 257, 3],
          [221, 243, 2],
          [225, 251, 3],
          [261, 200, 4],
          [258, 211, 2],
          [265, 221, 3],
          [283, 274, 6],
          [290, 282, 3],
          [288, 301, 5],
          [300, 319, 3],
          [363, 236, 3],
          [369, 227, 2],
          [362, 250, 3],
        ]}
      />
      <g className="hip">
        <Hock paint={down} />
        <g className="thigh">
          <path
            fill={down}
            d="M322 292C351 249 397 244 437 283C473 326 462 392 421 399Q393 405 375 384C345 365 290 344 322 292Z"
          />
          <path
            fill={liver}
            stroke="none"
            d="M330 282Q375 234 431 279L424 277L437 294Q416 279 400 296L404 288Q376 296 362 284L365 290Q346 279 330 282"
          />
          <path
            fill="#fff9e9"
            stroke="none"
            d="M344 296Q367 285 390 310L380 306Q407 330 443 320Q418 339 384 324L393 335Q357 324 344 296"
          />
          <path
            fill="#c2a58e"
            stroke="none"
            d="M332 339Q355 366 406 371L386 373Q420 390 443 368Q426 395 377 396L386 393L333 397L375 384Z"
          />
          <path
            fill="none"
            stroke="#9b7963"
            strokeWidth="1.5"
            d="M348 278Q370 261 394 268M329 322Q336 345 353 350M337 331Q350 347 369 349M418 357Q449 339 444 317M408 362q13-3 20-11M373 389l23-2"
          />
          <Ticking
            points={[
              [340, 301, 5],
              [351, 312, 7],
              [342, 318, 3],
              [363, 301, 4],
              [378, 307, 6],
              [381, 315, 3],
              [373, 328, 4],
              [388, 340, 3],
              [404, 332, 4],
              [416, 310, 5],
              [432, 303, 3],
              [434, 317, 6],
              [423, 326, 2],
              [394, 303, 2],
              [408, 318, 3],
              [344, 332, 2],
              [328, 314, 3],
              [350, 343, 3],
              [362, 351, 2],
              [388, 368, 3],
              [418, 378, 4],
              [406, 395, 3],
            ]}
          />
          <Ticking
            color="#8a6956"
            points={[
              [329, 307, 2],
              [368, 318, 3],
              [379, 334, 2],
              [361, 325, 4],
              [368, 332, 2],
              [388, 313, 2],
              [417, 333, 2],
              [434, 335, 3],
              [428, 346, 2],
              [390, 349, 2],
              [412, 367, 2],
              [417, 389, 2],
            ]}
          />
        </g>
      </g>
      <g className="shoulder">
        <path fill={fur} d="M233 236C212 257 229 284 225 302Q238 318 260 305Q290 254 264 223" />
        <path fill="none" stroke="#856451" strokeWidth="1.8" d="M257 276Q262 260 255 245" />
        <Ticking
          points={[
            [242, 247, 4],
            [253, 258, 9],
            [234, 264, 4],
            [245, 272, 5],
            [264, 273, 4],
            [234, 284, 6],
            [256, 282, 4],
          ]}
        />
        <g className="elbow">
          <path fill={fur} d="M225 299Q225 327 217 371L216 388Q233 402 245 389L247 371L261 303" />
          <path fill="#bfa38c" stroke="none" d="M254 304L232 369L231 389L242 387L245 369L258 307" />
          <path fill="none" stroke="#856451" strokeWidth="1.8" d="M229 372Q235 361 235 344" />
          <Ticking
            points={[
              [237, 315, 5],
              [249, 318, 3],
              [231, 327, 4],
              [239, 341, 4],
              [226, 351, 3],
              [234, 360, 2],
              [224, 374, 4],
              [243, 330, 3],
              [239, 354, 2],
            ]}
          />
          <circle cx="231" cy="382" r="14" fill={fur} stroke="none" />
          <g className="wrist">
            <path
              fill={fur}
              d="M217 375Q218 390 202 391Q185 391 181 400Q169 405 176 415Q182 422 197 420Q208 424 224 420Q252 423 247 402Q243 389 246 377"
            />
            <path
              fill="#bfa38c"
              stroke="none"
              d="M235 377Q230 402 235 407Q221 417 183 414Q182 420 209 418L239 416Q249 413 241 393L244 377"
            />
            <path
              fill="none"
              stroke="#856451"
              strokeWidth="1.8"
              d="M185 419Q181 409 194 403M201 421Q197 412 210 405M218 420Q217 412 226 408"
            />
            <Ticking
              points={[
                [231, 384, 2],
                [217, 397, 3],
                [200, 396, 2],
              ]}
            />
          </g>
        </g>
        <circle cx="243" cy="300" r="18" fill={fur} stroke="none" />
        <Ticking
          points={[
            [248, 294, 8],
            [234, 302, 3],
            [246, 306, 3],
          ]}
        />
      </g>
      <g className="neck">
        <g transform="translate(46 -7) scale(.79)">
          <g className="attention">
            <Head trick={trick} tennis={tennis} />
          </g>
        </g>
      </g>
    </g>
  );
}

export function Dog({ trick, replay = 0 }: { trick: number; replay?: number }) {
  const root = useRef<SVGSVGElement>(null);
  const [tennis, setTennis] = useState(false);
  useEffect(() => {
    if (trick !== HOCKEY) return;
    const catchBall = setTimeout(() => setTennis(true), 1680);
    return () => clearTimeout(catchBall);
  }, [trick, replay]);
  useLayoutEffect(() => {
    if (root.current) move(root.current, trick);
  }, [trick, replay]);
  return (
    <svg
      ref={root}
      className={'pup trick-' + trick}
      viewBox="0 0 600 460"
      aria-hidden="true"
      stroke={dark}
      strokeWidth="2.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        className="ground"
        fill="#273326"
        opacity=".18"
        stroke="none"
        cx="315"
        cy="409"
        rx={trick === 6 ? 250 : 193}
        ry="16"
      />
      {trick === 2 &&
        [0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(0 ${325 + i * 26})`}>
            <path
              className="trail"
              style={{ animationDelay: -i * 0.13 + 's' }}
              stroke="#fff8e5"
              strokeWidth="5"
              d="M0 0h42m14 0h13"
            />
          </g>
        ))}
      {trick === HOCKEY && <Hockey />}
      <g className="aerial">
        <g className="breath">
          <Body trick={trick} tennis={tennis || trick === HOCKEY} />
          {trick === ARCADE && <Rift key={replay} />}
        </g>
      </g>
      {trick === 5 &&
        [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${310 + i * 42} ${140 - i * 17})`}>
            <path
              className="love"
              style={{ animationDelay: i * 0.19 + 's' }}
              fill="#b94c49"
              stroke="none"
              d="M0 12C-36-9-10-27 0-12C12-27 34-9 0 12Z"
            />
          </g>
        ))}
    </svg>
  );
}
