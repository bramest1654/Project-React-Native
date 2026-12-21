import React from "react";
import renderer, { act } from "react-test-renderer";
import PriceSummary from "../src/components/PriceSummary";

it("PriceSummary sesuai snapshot", () => {
  let tree;
  act(() => {
    tree = renderer.create(
      <PriceSummary
        basePrice={1050000}
        extraHours="2"
        tripType="Luar kota"
        total={1400000}
      />,
    );
  });
  expect(tree.toJSON()).toMatchSnapshot();
});
