import inputs from "./inputs.json";
const x = {};

const Gizmoz = () => {
  //   console.log(inputs);

  const fun = () => {
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];

      if (input in x) {
        x[input] += 1;
      } else {
        x[input] = 1;
      }
    }

    const sorted = Object.entries(x).sort((a, b) => a[1] - b[1]);
    console.log(sorted[0]);
    console.log(sorted[1]);
    console.log(sorted[2]);

    console.log(sorted[2][0] * sorted[1][0] * sorted[0][0]);

    // Object.values(x).forEach((element) => {
    //   console.log(element);
    //   console.log(Object.values(x).sort());
    // });
  };
  fun();

  //   console.log(x[6] === undefined);
  //   console.log(4 in x);
  //   console.log(x);
  //   console.log(x[499]);
  //   console.log(x[499]);
    // console.log(x);

  return <div>Gizmoz</div>;
};

export default Gizmoz;
