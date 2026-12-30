// Back squat, viewed just to the athlete’s right of centre.
export function draw(depth: number, nodes?: NodeListOf<SVGElement>) {
  const hip = 136 * depth,
    shift = -18 * depth,
    drop = hip + 24 * depth,
    lean = 1 - (24 * depth) / 135;
  let svg = "";
  // Keep the initial SVG intact. Only update attributes that changed.
  let cursor = 0;
  function update(attribute: string, value: string) {
    if (!nodes) return false;
    const target = nodes[cursor++];
    if (target.getAttribute(attribute) !== value)
      target.setAttribute(attribute, value);
    return true;
  }
  const path = (d: string, fill = true, w = 1.6) => {
    if (update("d", d)) return;
    svg +=
      '<path d="' +
      d +
      '" stroke-width="' +
      w +
      '"' +
      (fill ? "" : ' fill="none"') +
      "/>";
  };
  const detail = (d: string, w = 1.25) => path(d, false, w);
  const group = (transform: string) => {
    if (update("transform", transform)) return;
    svg += '<g transform="' + transform + '">';
  };
  const end = () => {
    if (!nodes) svg += "</g>";
  };
  function pair(fn: () => void) {
    for (const side of [1, -1]) {
      group("scale(" + side + " 1)");
      fn();
      end();
    }
  }
  group("translate(320 0)");

  // Projected knees track out over planted feet.
  const kneeBend = Math.sin(depth * 1.48);
  for (const side of [1, -1]) {
    const ankle = 74 * side,
      kneeX = side * (64 + 43 * kneeBend) + 13 * kneeBend;
    const kneeY = 390 + 10 * depth - side * (4 + 6 * depth);
    const hipX = shift + side * 35,
      hipY = 281 + hip - side * 4;
    group(
      "translate(" +
        ankle +
        " " +
        -side * 5 +
        ") scale(" +
        side * (1 + side * 0.19) +
        " 1) translate(-41 0)"
    );
    path(
      "M29 506Q41 514 54 505L59 520Q72 529 86 531Q96 535 93 546H23Q19 537 25 527Z"
    );
    detail(
      "M24 539H93M37 516L54 511M39 523L58 518M44 529L64 524M29 526Q27 533 34 533H55"
    );

    end();
    const shinLength = 510 - side * 5 - kneeY;
    group(
      "matrix(" +
        side +
        " 0 " +
        (ankle - kneeX) / shinLength +
        " 1 " +
        kneeX +
        " " +
        kneeY +
        ")"
    );
    path(
      "M-19 0Q-26 31 -14 59L-11 " + shinLength + "H12Q12 87 22 48Q26 26 19 1Z"
    );
    detail("M11 23Q16 49 4 74M-13 40L-5 73M-12 90H13M-11 96H12");
    end();
    const dx = kneeX - hipX,
      dy = kneeY - hipY,
      len = Math.hypot(dx, dy);
    group(
      "translate(" +
        hipX +
        " " +
        hipY +
        ") rotate(" +
        (Math.atan2(-dx, dy) * 180) / Math.PI +
        ") scale(" +
        side +
        " 1)"
    );
    path(
      "M-30 0 Q-31 " +
        len * 0.5 +
        " -20 " +
        len +
        " q21 29 41 0 Q38 " +
        len * 0.54 +
        " 33 -6Z"
    );
    group("translate(0 " + len + ")");
    detail("M-17 -34Q-17 -11 -8 -9L-4 -28 M23 -32L12 -11");
    end();
    end();
  }
  group("translate(" + shift + " " + hip + ")");
  path("M-54 251Q-70 272 -72 295L-43 303L0 311L43 303L72 295Q70 272 54 251Z");
  detail("M-36 275L0 307L36 275");
  end();
  for (const side of [1, -1]) {
    const dx = side * (29 + 43 * kneeBend) + 13 * kneeBend - shift,
      dy = 109 + 10 * depth - hip - side * 6 * depth;
    const length = Math.hypot(dx, dy);
    group(
      "translate(" +
        (shift + 35 * side) +
        " " +
        (281 + hip - side * 4) +
        ") rotate(" +
        (Math.atan2(-dx, dy) * 180) / Math.PI +
        ") scale(" +
        side +
        " 1)"
    );
    const hem = length * 0.44;
    path("M-29 1L-30 " + hem + "q33 5 64 0L33 -1");
    detail("M-29 " + (hem - 6) + "q33 5 62 0M18 0L22 " + (hem - 8));
    end();
    group(
      "translate(" +
        (side * (64 + 43 * kneeBend) + 13 * kneeBend) +
        " " +
        (390 + 10 * depth - side * (4 + 6 * depth)) +
        ") rotate(" +
        side * depth * 9 +
        ")"
    );
    path("M-22 -15Q0 -10 22 -15L21 23Q0 28 -21 23Z");
    detail("M-22 -9Q0 -4 22 -9M-21 17Q0 22 21 17M-8 0H8L4 10H-4Z");
    end();
  }
  group("translate(0 " + drop + ")");
  // A slight angle exposes the near plate face and the far stack.
  group("translate(0 114) rotate(-1.6)");
  path("M-296 -4H296V4H-296Z");
  for (const side of [1, -1]) {
    group("scale(" + side + " 1)");
    path("M173 -7H291V7H173Z");
    for (let j = 0; j < 4; j++) {
      const x = side < 0 ? 184 + j * 17 : 235 - j * 17;
      path("M" + x + " -51h15a11 51 0 0 1 0 102h-15a11 51 0 0 1 0 -102Z");
      const c = side < 0 ? x + 15 : x;
      if (!nodes)
        svg +=
          '<ellipse cx="' +
          c +
          '" cy="0" rx="11" ry="51"/><ellipse cx="' +
          c +
          '" cy="0" rx="8" ry="43"/>';
    }
    if (side < 0) path("M249 -7H291V7H249Z");
    path("M254 -15H264V15H254Z");
    detail("M274 -6V6M281 -6V6M288 -6V6");
    end();
  }
  end();
  group(
    "translate(0 127) matrix(1 0 " +
      shift / 135 +
      " " +
      lean +
      " 0 0) translate(0 -127)"
  );
  path(
    "M-17 88Q-29 105 -54 111Q-85 116 -88 142L-72 197Q-60 210 -56 254H56Q60 210 72 197L88 142Q85 116 54 111Q29 105 17 88Z"
  );
  pair(() => {
    detail(
      "M3 145Q23 129 54 137Q72 141 72 161Q58 190 6 178Q1 168 3 151M9 134L44 124M13 186L33 185M12 202Q24 197 31 201M10 218L27 218M47 196L36 210M44 210L36 220"
    );
    path(
      "M42 108L60 112Q50 154 56 168Q62 188 73 198L57 247H21Q31 228 33 203Q39 151 42 108Z"
    );
    detail("M48 113Q44 195 31 233M57 183L57 220");
  });
  end();

  group("translate(" + shift + " " + (hip - drop) + ")");
  path("M-59 234Q0 242 59 234L60 264Q0 270 -60 264Z");
  detail(
    "M-57 240Q0 248 57 240M-57 258Q0 264 57 258M-18 240H18V263H-18ZM-12 246H10V257H-12Z M6 251H23M34 251h3m8 0h3"
  );
  end();
  // Neck, head and beard

  group("translate(" + (8 + depth * 7) + " " + depth * 6 + ")");
  path("M-23 74L-24 103Q-19 122 0 128Q19 122 24 103L23 74Z");
  path(
    "M-29 61Q-39 53 -33 72L-27 79Q-23 93 -10 100L0 103L10 100Q23 93 27 79L33 72Q39 53 29 61L29 37L-29 37Z"
  );
  path(
    "M-28 68Q-34 60 -33 48Q-39 42 -32 35Q-33 23 -19 24Q-13 13 -4 19Q3 10 14 19Q28 15 29 26Q41 29 33 41L30 65L25 61L21 42Q11 46 2 41Q-9 47 -20 42L-24 61Z"
  );
  detail("M-25 34Q-18 26 -11 29M-3 32Q8 23 16 28M21 31L26 36");

  group("translate(8 0) scale(.81 1)");
  pair(() => {
    detail(
      "M5 61L19 57L23 61M9 65H18M12 65V67M4 67L6 76L2 77M27 67Q23 82 12 82L5 81L0 82M18 85L12 94M15 103L10 113",
      1.8
    );
  });
  detail("M-8 87Q0 85 8 87M-4 92H4");
  end();

  end();
  // Elbows remain under the grip as the bar follows the shoulders.
  group("rotate(-1.6 0 114)");
  pair(() => {
    path(
      "M63 150 Q63 115 87 121 Q107 121 116 156L127 129L148 135Q150 168 132 195Q124 207 112 202Q87 196 78 173Z"
    );
    detail(
      "M67 154Q80 166 100 149M75 132Q92 121 104 147M83 164Q90 187 107 187M112 154L107 185Q110 194 122 194M137 143Q137 165 123 180"
    );
    path(
      "M126 136L130 119L126 111L130 103Q134 98 139 103Q145 98 149 104Q155 100 158 109L157 118L146 140Z"
    );
    detail(
      "M132 113L135 105M141 114L143 105M150 114L152 106M130 118L140 118L145 122"
    );
    path("M124 126L150 131L147 142L121 137Z");
    detail("M124 132L148 137");
  });
  end();
  end();
  end();
  return svg;
}
