import { TennisBall } from './Antics';
import { useId } from 'react';

const ink = '#201a20';
const colors = {
  cocoa: ['#a86e49', '#573934', '#35262a', '#211b22', '#392729'],
  ear: ['#75503d', '#422f2a', '#271e22', '#372524'],
  muzzle: ['#fffaeb', '#f5e7cf', '#d7bda4', '#a98875'],
  nose: ['#ab8070', '#704942', '#553638', '#39252b'],
  ball: ['#ffad48', '#ff752d', '#e94918', '#a62c17'],
};

function FetchBall({ paint, tennis }: { paint: string; tennis: boolean }) {
  return (
    <>
      <path fill="#27191d" d="M217 461C231 537 257 598 319 604C384 610 413 545 443 491L418 450Z" />
      <path fill="#e6d0b2" stroke="none" d="M259 563C304 623 377 609 411 521Q331 608 259 563" />
      <g className="toy">
        {tennis ? (
          <g transform="translate(320 522) scale(3.1)">
            <TennisBall />
          </g>
        ) : (
          <>
            <circle cx="343" cy="503" r="85" fill={paint} />
            <path
              d="M383 428C356 489 346 555 374 581L396 568Q369 541 407 449Z"
              fill="#08769b"
              stroke="#193a49"
              strokeWidth="3"
            />
            <path
              fill="none"
              stroke="#ffad57"
              strokeWidth="4"
              d="M273 528Q287 561 314 569M296 509l32 12-12 6 14 11"
            />
            <path fill="none" stroke="#36b4cb" strokeWidth="4" d="M380 467Q362 511 373 544" />
          </>
        )}
      </g>
    </>
  );
}

// Draw in the reference portrait's coordinate system. Each moving part has a local pivot.
export function Head({ trick, tennis }: { trick: number; tennis: boolean }) {
  const id = useId();
  const fill = (name: keyof typeof colors) => 'url(#' + id + name + ')';
  const fetch = trick === 0 || trick === 9;
  const resting = trick === 6;
  return (
    <g className="profile">
      <g transform="translate(0 12) scale(.4)" stroke={ink} strokeWidth="5">
        <defs>
          {Object.entries(colors).map(([name, stops]) => (
            <linearGradient key={name} id={id + name} x1="10%" x2="63%" y1="0%" y2="100%">
              {stops.map((color, i) => (
                <stop key={color} offset={i / (stops.length - 1)} stopColor={color} />
              ))}
            </linearGradient>
          ))}
        </defs>
        <g className="held" opacity={fetch ? 1 : 0}>
          <FetchBall paint={fill('ball')} tennis={tennis} />
        </g>
        <g className="jaw" opacity={fetch || resting ? 0 : 1}>
          <path fill="#3f2025" d="M184 453C197 535 243 566 306 553C360 542 391 498 433 486L405 443Z" />
          <path fill="#e3c5a9" stroke="none" d="M219 517C261 564 323 547 380 507C329 560 257 572 219 517" />
          <g className="tongue">
            <path d="M242 483C247 524 192 569 226 583C264 599 296 542 318 478Z" fill="#de8179" />
            <path d="M269 509Q259 536 245 553" fill="none" stroke="#a9464b" />
          </g>
        </g>
        {trick === 9 && (
          <g className="catch-teeth" fill="#fff8e5" stroke="#57363a" strokeWidth="2.5">
            <path d="M290 492Q299 534 312 494L326 483Q336 516 345 477Z" />
          </g>
        )}
        <path
          fill={fill('cocoa')}
          d="M111 419C141 373 218 345 266 302Q288 279 277 247L283 254Q272 222 282 215Q289 201 325 195C381 147 439 136 483 137L470 131Q568 132 610 211L642 348Q602 474 516 490L524 482Q486 509 426 502Q386 478 358 489C274 534 144 518 111 449Z"
        />
        <g stroke="none">
          <path fill="#412e2a" d="M276 226Q287 194 330 198Q299 224 285 267L285 245Z" />
          <path
            fill="#805440"
            d="M316 224Q357 151 472 140Q387 161 365 191L384 179Q346 211 320 263L332 220L302 265Z"
          />
          <path fill="#cb8c59" d="M327 207Q362 167 410 154L373 175L389 169Q352 188 322 232L339 202Z" />
          <path
            fill="#261d22"
            opacity=".78"
            d="M302 313C349 280 351 234 400 229L387 237Q422 223 457 248C507 290 515 329 578 309L541 470Q460 518 381 477L316 442Z"
          />
          <path
            fill="#392629"
            opacity=".42"
            d="M322 324Q448 359 525 288Q506 357 536 419Q478 382 454 419L463 407Q430 411 393 453Z"
          />
          <path fill="#4c322f" d="M334 307C349 258 397 243 432 270Q396 257 383 276L394 273L368 300Z" />
          <path fill="#71493a" d="M352 262Q381 229 421 254Q385 244 352 262" />
          <path fill="#55332e" d="M365 303Q404 327 450 285Q419 338 365 303" />
          <path
            fill={fill('muzzle')}
            d="M108 422C142 369 213 353 268 305L310 311L294 319Q339 312 357 334L327 330L341 341L303 334Q280 338 297 358L289 361Q328 391 322 427L333 417L326 447L355 436L339 451Q359 448 374 478L342 498Q224 539 121 467Z"
          />
          <path
            fill="#fff8e7"
            d="M132 402Q171 358 267 312L238 334L289 321Q246 343 220 374L229 358Q199 369 194 393L192 380Z"
          />
          <path fill="#c8a78d" d="M174 476Q238 515 301 483L286 498L349 486Q258 536 158 483Z" />
          <path
            fill="#705145"
            d="M252 375Q260 365 272 371L274 367Q285 386 264 390L265 386Q247 392 252 375M278 454Q309 431 306 448Q299 465 276 461L286 456Z"
          />
          {[
            [237, 358, 7],
            [246, 351, 4],
            [201, 372, 5],
            [259, 353, 3],
            [223, 408, 6],
            [231, 415, 3],
            [214, 435, 3],
            [250, 449, 5],
            [232, 456, 4],
            [259, 469, 4],
            [276, 478, 6],
            [244, 484, 3],
            [220, 471, 3],
            [300, 472, 4],
            [198, 455, 4],
            [308, 452, 3],
          ].map(([cx, cy, r], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={r}
              ry={r * 0.7}
              fill="#593c35"
              transform={`rotate(${i * 41} ${cx} ${cy})`}
            />
          ))}
        </g>
        <g className="nose">
          <path
            fill={fill('nose')}
            stroke="#40282a"
            d="M106 423C109 401 148 389 184 405Q208 415 193 443C188 468 172 481 157 477Q103 458 106 423Z"
          />
          <path
            fill="#36212a"
            stroke="none"
            d="M161 427Q164 410 185 420Q198 427 179 448Q184 426 161 427M115 443Q125 437 140 455Q124 451 115 443"
          />
          <path fill="none" stroke="#b38876" strokeWidth="6" d="M117 419Q130 405 152 407" />
          <path fill="none" stroke="#79514b" d="M153 455Q174 469 182 441" />
        </g>
        <g fill="none" stroke="#fce9cb" strokeWidth="2.3" opacity=".7">
          <path d="M291 454Q356 433 403 448M286 466Q356 456 392 476M279 477Q336 476 364 498M206 481L207 516M216 491L221 522M243 495L254 526" />
        </g>
        <path d="M188 497C310 545 368 448 422 493" fill="none" stroke="#2d191d" strokeWidth="7" />
        <g className="eye">
          <path fill="#dbb795" d="M370 296C373 269 404 248 434 287Q411 321 370 296Z" />
          <circle cx="402" cy="284" r="23" fill="#74402a" />
          <path fill="#ba7242" stroke="none" d="M384 284Q402 308 422 280Q416 316 384 295Z" />
          <circle cx="400" cy="280" r="16" fill="#17151a" stroke="none" />
          <path fill="#696471" stroke="none" d="M384 278Q396 264 415 277L409 282Q399 276 384 282" />
          <circle cx="392" cy="275" r="7.5" fill="#fff8e3" stroke="none" />
          <circle cx="408" cy="287" r="3" fill="#ecdfd0" stroke="none" />
          <path fill="none" stroke="#160f16" strokeWidth="9" d="M367 296Q389 241 436 285" />
        </g>
        <path fill="none" stroke="#170f14" strokeWidth="6" d="M370 296Q402 321 434 287" />
        <g className="ear">
          <path
            fill={fill('ear')}
            d="M533 217C569 166 668 199 698 243Q742 301 724 391L735 369Q743 412 709 471L721 461Q688 550 632 566L646 554C582 584 551 545 566 481L558 496Q544 457 562 404L551 412C580 340 522 286 543 246"
          />
          <g fill="none">
            <path
              stroke="#1b171e"
              strokeWidth="12"
              d="M565 243C537 328 616 336 578 454Q564 495 578 524M612 393Q592 480 624 510"
            />
            <path
              stroke="#583a31"
              strokeWidth="8"
              d="M564 216C604 216 570 291 631 326Q661 345 663 404M602 230Q625 304 683 310M635 437Q651 493 619 540"
            />
            <path
              stroke="#8c5941"
              strokeWidth="4"
              d="M569 207C622 204 604 255 662 276M583 270Q593 321 642 338M689 358Q708 389 694 420"
            />
            <path
              stroke="#251a20"
              strokeWidth="6"
              d="M628 233C654 301 702 271 709 364M680 386Q696 476 658 511M582 466Q575 530 609 542"
            />
          </g>
        </g>
        <g fill="none" stroke="#d59764" strokeWidth="3" opacity=".65">
          <path d="M327 197Q367 142 460 141M354 181Q412 128 501 138M444 156Q530 121 585 188M307 250Q325 206 361 183M264 313L320 276M312 279L335 247M364 208Q387 184 419 177M292 296L309 277" />
        </g>
      </g>
      {trick === 3 && (
        <g className="royal">
          <path fill="#ebb149" d="M135 89L115 44L156 58L170 17L195 52L228 26L222 74Z" />
          <path stroke="#fff1b8" d="M141 80L215 67" />
          <path fill="#377065" d="M164 57L172 46L181 55L174 66Z" />
          <path
            fill="#22212a"
            d="M113 114L129 113L125 134Q111 129 113 114ZM132 112L191 108L185 136Q159 162 139 137Z"
          />
          <path strokeWidth="6" d="M124 119L136 119M189 114L225 103" />
          <path stroke="#b6b5ac" d="M149 135l11-16m-3 17 11-17" />
        </g>
      )}
    </g>
  );
}
