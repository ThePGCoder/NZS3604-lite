import {
  roofOnlyLightRoofLoadedDimension0to2,
  roofOnlyLightRoofLoadedDimension2to3,
  roofOnlyLightRoofLoadedDimension4to6,
  roofOnlyHeavyRoofLoadedDimension0to2,
  roofOnlyHeavyRoofLoadedDimension2to3,
  roofOnlyHeavyRoofLoadedDimension4to6,
  roofOnlyLightRoofLoadedDimension3to4,
  roofOnlyHeavyRoofLoadedDimension3to4,
} from "../../../../../data/lintel_data/roofOnlyData";
import { calculation10ReturnSizes } from "../calculations/calculation10ReturnSizes";

export const roofOnlyTableCase = (
  roofWeight: string,
  loadedDimension: number,
  span: number,
  setSolution: any
) => {
  switch (true) {
    case roofWeight == "Light Roof": {
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 0, upperRange: 2 },
        span,
        roofOnlyLightRoofLoadedDimension0to2,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 2, upperRange: 3 },
        span,
        roofOnlyLightRoofLoadedDimension2to3,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 3, upperRange: 4 },
        span,
        roofOnlyLightRoofLoadedDimension3to4,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 4, upperRange: 6 },
        span,
        roofOnlyLightRoofLoadedDimension4to6,
        setSolution
      );

      break;
    }

    case roofWeight == "Heavy Roof": {
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 0, upperRange: 2 },
        span,
        roofOnlyHeavyRoofLoadedDimension0to2,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 2, upperRange: 3 },
        span,
        roofOnlyHeavyRoofLoadedDimension2to3,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 3, upperRange: 4 },
        span,
        roofOnlyHeavyRoofLoadedDimension3to4,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 4, upperRange: 6 },
        span,
        roofOnlyHeavyRoofLoadedDimension4to6,
        setSolution
      );

      break;
    }
  }
};
