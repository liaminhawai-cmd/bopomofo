/* The torn notes: a jigsaw of real characters.
   Each piece is some of the character's own strokes (writing order, from 0), so it has its true
   shape and size: a thin 女, a tall 子. She drags each piece onto its faint outline.
     { kind: 'radicals', title, intro, chars: [{ c: '好', parts: [['女', 0, 2], ['子', 3, 5]] }], extra: ['木'], meaning }
   ['女', 0, 2] = the part's name, its first stroke, its last stroke. Parts with the same name can swap places.
   A character needs strokes in ../data/han-strokes.js or in MORE_STROKES (Make Me a Hanzi, see ../THIRD-PARTY.md). */
const MORE_STROKES = {"林":{"s":["M 326 494 Q 431 521 435 525 Q 444 532 439 541 Q 432 551 404 559 Q 362 565 328 545 L 283 531 Q 178 507 117 500 Q 81 494 107 478 Q 144 457 226 474 Q 244 478 265 481 L 326 494 Z","M 324 419 Q 324 455 326 494 L 328 545 Q 328 654 349 726 Q 364 751 334 771 Q 319 783 294 797 Q 272 815 251 799 Q 247 795 252 779 Q 282 734 283 661 Q 283 597 283 531 L 279 401 Q 270 212 270 210 Q 263 170 251 129 Q 239 86 265 30 Q 271 12 279 9 Q 285 2 292 10 Q 320 34 319 90 Q 318 127 323 393 L 324 419 Z","M 265 481 Q 210 346 58 149 Q 54 139 64 138 Q 88 138 193 265 Q 239 320 279 401 C 332 506 277 509 265 481 Z","M 323 393 Q 378 338 399 336 Q 411 336 416 353 Q 417 365 407 383 Q 397 398 374 405 Q 340 418 324 419 C 294 422 302 414 323 393 Z","M 659 526 Q 834 574 840 577 Q 849 587 844 595 Q 835 608 804 614 Q 771 620 739 606 Q 699 591 659 577 L 613 563 Q 553 550 489 540 Q 450 533 479 515 Q 524 491 587 509 Q 590 510 598 511 L 659 526 Z","M 658 483 Q 658 505 659 526 L 659 577 Q 659 688 680 761 Q 693 788 668 806 Q 652 818 621 837 Q 596 855 575 838 Q 569 834 576 817 Q 610 768 611 716 Q 612 646 613 563 L 611 432 Q 608 204 593 136 Q 572 49 592 7 Q 593 0 598 -9 Q 605 -28 613 -31 Q 620 -38 628 -29 Q 635 -25 646 -3 Q 656 22 656 56 Q 655 101 657 437 L 658 483 Z","M 598 511 Q 570 444 532 383 Q 487 313 383 185 Q 377 175 388 174 Q 394 173 403 181 Q 530 283 611 432 C 667 533 610 539 598 511 Z","M 657 437 Q 718 332 797 220 Q 813 199 844 198 Q 947 195 981 199 Q 991 200 992 205 Q 993 209 980 218 Q 829 296 770 360 Q 716 415 658 483 C 638 506 642 463 657 437 Z"]},"森":{"s":["M 527 690 Q 576 700 629 707 Q 689 717 698 725 Q 705 732 702 738 Q 696 748 674 755 Q 649 762 625 753 Q 573 738 521 725 L 472 715 Q 393 702 304 697 Q 276 694 295 679 Q 325 663 396 670 Q 418 674 445 676 L 527 690 Z","M 521 725 Q 531 785 542 802 Q 549 812 537 825 Q 486 867 457 857 Q 444 853 449 838 Q 471 804 472 715 L 471 625 Q 470 531 462 494 Q 461 482 477 443 Q 487 427 501 435 Q 516 448 512 542 Q 511 609 515 671 L 521 725 Z","M 445 676 Q 406 588 246 483 Q 230 473 244 470 Q 254 469 291 482 Q 331 494 367 520 Q 398 544 435 582 Q 456 604 471 625 C 517 688 461 710 445 676 Z","M 515 671 Q 588 596 666 527 Q 688 508 722 509 Q 783 510 847 528 Q 863 531 864 536 Q 865 542 852 546 Q 684 589 609 635 Q 591 645 527 690 C 502 707 494 692 515 671 Z","M 342 307 Q 384 317 435 323 Q 448 324 449 331 Q 450 343 435 350 Q 408 362 344 345 L 297 335 Q 171 311 136 309 Q 126 308 122 301 Q 119 292 132 282 Q 169 258 201 270 Q 244 286 278 294 L 342 307 Z","M 340 249 Q 341 283 342 307 L 344 345 Q 347 396 345 400 Q 339 421 302 433 Q 293 437 282 434 Q 275 430 280 417 Q 295 366 297 335 L 297 230 Q 291 106 279 60 Q 266 6 298 -35 Q 308 -48 318 -36 Q 333 -12 335 93 Q 335 165 339 217 L 340 249 Z","M 278 294 Q 229 171 70 37 Q 60 27 68 25 Q 75 21 86 27 Q 186 70 282 208 Q 289 221 297 230 C 356 305 290 322 278 294 Z","M 339 217 Q 367 199 399 176 Q 409 169 420 170 Q 427 171 430 180 Q 431 190 424 210 Q 412 237 340 249 C 310 254 314 233 339 217 Z","M 671 340 Q 704 347 840 366 Q 849 365 857 376 Q 858 386 838 396 Q 811 417 711 387 Q 695 387 673 378 L 622 368 Q 595 364 571 360 Q 534 356 492 350 Q 467 346 486 331 Q 516 310 554 317 Q 581 323 613 329 L 671 340 Z","M 670 309 Q 670 324 671 340 L 673 378 Q 674 403 681 423 Q 688 436 686 446 Q 680 453 635 481 Q 616 494 599 482 Q 595 478 600 465 Q 619 437 621 409 Q 621 390 622 368 L 625 255 Q 625 108 612 56 Q 605 29 625 -26 Q 631 -41 637 -43 Q 643 -49 648 -42 Q 655 -38 663 -21 Q 670 -2 670 25 Q 669 50 670 272 L 670 309 Z","M 613 329 Q 564 206 414 73 Q 404 63 412 61 Q 430 55 495 102 Q 552 144 620 247 Q 621 251 625 255 C 682 345 624 357 613 329 Z","M 670 272 Q 734 181 815 83 Q 833 65 860 67 Q 953 71 982 78 Q 991 81 992 85 Q 993 89 980 96 Q 859 145 790 199 Q 733 247 670 309 C 649 330 653 296 670 272 Z"]}};
const jigStrokes = c => (HAN_STROKES[c] || MORE_STROKES[c]).s;
// The box round some strokes. The numbers in an outline are x, y pairs; y goes up, from -124 to 900.
function jigBox(strokes, pad) {
  const n = strokes.join(' ').match(/-?\d+(\.\d+)?/g).map(Number), x = n.filter((_, i) => !(i % 2)), y = n.filter((_, i) => i % 2).map(v => 900 - v);
  const a = Math.min(...x) - pad, b = Math.min(...y) - pad;
  return { x: a, y: b, w: Math.max(...x) + pad - a, h: Math.max(...y) + pad - b };
}
const jigSvg = (strokes, b) => `<svg viewBox="${b.x} ${b.y} ${b.w} ${b.h}" aria-hidden="true"><g transform="translate(0 900) scale(1 -1)">${strokes.map(d => `<path d="${d}"/>`).join('')}</g></svg>`;

Object.assign(TASKS, {
  radicals(t, reward, done) {
    openPanel(t.title || '🧩 The torn-up note', p => {
      const fb = h('div', { class: 'fb' }), row = h('div', { class: 'jigrow noruby' }), spots = [], items = [];
      const piece = (name, strokes) => {
        const b = jigBox(strokes, 34);
        return { w: name, e: h('span', { class: 'jpiece', style: `--w:${b.w / 1024};--h:${b.h / 1024}`, html: jigSvg(strokes, b) }) };
      };
      const boxes = t.chars.map(ch => {
        const box = h('div', { class: 'jigbox noruby' }), cap = h('div', { class: 'jigcap cjk' }), c = { ch, cap, box, left: ch.parts.length, miss: 0 };
        ch.parts.forEach(([name, from, to]) => {
          const strokes = jigStrokes(ch.c).slice(from, to + 1), b = jigBox(strokes, 10);
          const el = h('button', { class: 'jzone', 'aria-label': 'A gap', style: `left:${b.x / 10.24}%;top:${b.y / 10.24}%;width:${b.w / 10.24}%;height:${b.h / 10.24}%`, html: jigSvg(strokes, b) });
          box.append(el); spots.push({ el, w: name, c }); items.push(piece(name, strokes));
        });
        return h('div', { class: 'jigchar' }, box, cap);
      });
      (t.extra || []).forEach(x => items.push(piece(x, jigStrokes(x))));
      p.append(t.intro ? h('div', { class: 'q' }, t.intro) : null, h('div', { class: 'jignote' }, ...boxes), row, fb);
      matchUp(spots, items, row, {
        right: (it, s) => {
          fb.textContent = '';
          if (--s.c.left) return;
          s.c.box.classList.add('ok'); s.c.cap.innerHTML = rubyHTML(s.c.ch.c); track('hz:build', !s.c.miss, s.c.ch.c);
        },
        wrong: (it, s) => { s.c.miss++; fb.textContent = 'That piece does not fit there.'; },
        done: tries => {
          const msg = t.chars.map(c => c.c).join('');
          fb.append(h('div', {}, 'The note says: ' + (t.meaning || '') + ' +' + reward(true, tries ? 4 : (t.coins || 8), 'Torn note: ' + msg) + ' 🪙'));
          contBtn(p, done, true);
        }
      });
    });
  }
});
