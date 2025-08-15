import {
  roofAndWallHeavyRoofLightWallLoadedDimension0to2,
  roofAndWallHeavyRoofLightWallLoadedDimension2to3,
  roofAndWallHeavyRoofLightWallLoadedDimension3to4,
  roofAndWallHeavyRoofLightWallLoadedDimension4to6,
  roofAndWallHeavyRoofMediumWallLoadedDimension0to2,
  roofAndWallHeavyRoofMediumWallLoadedDimension2to3,
  roofAndWallHeavyRoofMediumWallLoadedDimension3to4,
  roofAndWallHeavyRoofMediumWallLoadedDimension4to6,
  roofAndWallLightRoofLightWallLoadedDimension0to2,
  roofAndWallLightRoofLightWallLoadedDimension2to3,
  roofAndWallLightRoofLightWallLoadedDimension3to4,
  roofAndWallLightRoofLightWallLoadedDimension4to6,
  roofAndWallLightRoofMediumWallLoadedDimension0to2,
  roofAndWallLightRoofMediumWallLoadedDimension2to3,
  roofAndWallLightRoofMediumWallLoadedDimension3to4,
  roofAndWallLightRoofMediumWallLoadedDimension4to6,
} from "../../../../../data/lintel_data/roofAndWallData";
import { calculation10ReturnSizes } from "../calculations/calculation10ReturnSizes";

export const roofAndWallTableCase = (
  wallWeight: string,
  roofWeight: string,
  loadedDimension: number,
  span: number,
  setSolution: any
) => {
  switch (true) {
    case roofWeight == "Light Roof" && wallWeight == "Light Wall": {
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 0, upperRange: 2 },
        span,
        roofAndWallLightRoofLightWallLoadedDimension0to2,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 2, upperRange: 3 },
        span,
        roofAndWallLightRoofLightWallLoadedDimension2to3,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 3, upperRange: 4 },
        span,
        roofAndWallLightRoofLightWallLoadedDimension3to4,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 4, upperRange: 6 },
        span,
        roofAndWallLightRoofLightWallLoadedDimension4to6,
        setSolution
      );

      break;
    }

    case roofWeight == "Light Roof" && wallWeight == "Medium Wall": {
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 0, upperRange: 2 },
        span,
        roofAndWallLightRoofMediumWallLoadedDimension0to2,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 2, upperRange: 3 },
        span,
        roofAndWallLightRoofMediumWallLoadedDimension2to3,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 3, upperRange: 4 },
        span,
        roofAndWallLightRoofMediumWallLoadedDimension3to4,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 4, upperRange: 6 },
        span,
        roofAndWallLightRoofMediumWallLoadedDimension4to6,
        setSolution
      );

      break;
    }

    case roofWeight == "Heavy Roof" && wallWeight == "Light Wall": {
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 0, upperRange: 2 },
        span,
        roofAndWallHeavyRoofLightWallLoadedDimension0to2,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 2, upperRange: 3 },
        span,
        roofAndWallHeavyRoofLightWallLoadedDimension2to3,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 3, upperRange: 4 },
        span,
        roofAndWallHeavyRoofLightWallLoadedDimension3to4,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 4, upperRange: 6 },
        span,
        roofAndWallHeavyRoofLightWallLoadedDimension4to6,
        setSolution
      );

      break;
    }

    case roofWeight == "Heavy Roof" && wallWeight == "Medium Wall": {
      console.log("this")
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 0, upperRange: 2 },
        span,
        roofAndWallHeavyRoofMediumWallLoadedDimension0to2,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 2, upperRange: 3 },
        span,
        roofAndWallHeavyRoofMediumWallLoadedDimension2to3,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 3, upperRange: 4 },
        span,
        roofAndWallHeavyRoofMediumWallLoadedDimension3to4,
        setSolution
      );
      calculation10ReturnSizes(
        loadedDimension,
        { lowerRange: 4, upperRange: 6 },
        span,
        roofAndWallHeavyRoofMediumWallLoadedDimension4to6,
        setSolution
      );

      break;
    }
  }
};
