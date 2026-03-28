function donut() {
  let A = 0;
  let B = 0;

  setInterval(() => {
    let output = [];
    let zBuffer = [];

    for (let i = 0; i < 1760; i++) {
      output[i] = " ";
      zBuffer[i] = 0;
    }

    for (let j = 0; j < 6.28; j += 0.07) {
      for (let i = 0; i < 6.28; i += 0.02) {
        let sinA = Math.sin(A);
        let cosA = Math.cos(A);
        let sinB = Math.sin(B);
        let cosB = Math.cos(B);

        let sinI = Math.sin(i);
        let cosI = Math.cos(i);
        let sinJ = Math.sin(j);
        let cosJ = Math.cos(j);

        let h = cosJ + 2;
        let D = 1 / (sinI * h * sinA + sinJ * cosA + 5);
        let t = sinI * h * cosA - sinJ * sinA;

        let x = Math.floor(40 + 30 * D * (cosI * h * cosB - t * sinB));
        let y = Math.floor(12 + 15 * D * (cosI * h * sinB + t * cosB));

        let o = x + 80 * y;
        let N = Math.floor(
          8 *
            ((sinJ * sinA - sinI * cosJ * cosA) * cosB -
              sinI * cosJ * sinA -
              sinJ * cosA -
              cosI * cosJ * sinB)
        );

        if (y < 22 && y >= 0 && x >= 0 && x < 80 && D > zBuffer[o]) {
          zBuffer[o] = D;
          output[o] = ".,-~:;=!*#$@"[N > 0 ? N : 0];
        }
      }
    }

    console.clear();

    let result = "";
    for (let i = 0; i < 1760; i++) {
      result += i % 80 ? output[i] : "\n";
    }

    console.log(result);

    A += 0.04;
    B += 0.02;
  }, 50);
}

donut();