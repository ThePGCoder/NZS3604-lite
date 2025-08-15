import { Box } from "@chakra-ui/react";
import SolutionElement from "../solution/SolutionElement";

export const calculation10ReturnSizes = (
  loadedDimension: number,
  loadedDimensionRange: { lowerRange: number; upperRange: number },
  span: number,
  spanRange: { lowerRange: number; upperRange: number; }[],
  setSolution: any,
  
) => {
  
  switch (true) {
    case loadedDimension >= loadedDimensionRange.lowerRange &&
      loadedDimension <= loadedDimensionRange.upperRange:
      {
        switch (true) {
          // @ts-ignore
          case span > spanRange[0].lowerRange &&
            span <= spanRange[0].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"90mmx70mm SG8"}
                solutionImage={"/timber/90x70.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[1].lowerRange &&
            span <= spanRange[1].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"90mmx90mm SG8"}
                solutionImage={"/timber/90x90.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[2].lowerRange &&
            span <= spanRange[2].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"140x70mm SG8"}
                solutionImage={"/timber/140x70.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[3].lowerRange &&
            span <= spanRange[3].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"140mmx90mm SG8"}
                solutionImage={"/timber/140x90.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[4].lowerRange &&
            span <= spanRange[4].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"190mmx70mm SG8"}
                solutionImage={"/timber/190x70.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[5].lowerRange &&
            span <= spanRange[5].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"190mmx90mm SG8"}
                solutionImage={"/timber/190x90.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[6].lowerRange &&
            span <= spanRange[6].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"240mmx70mm SG8"}
                solutionImage={"/timber/240x70.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[7].lowerRange &&
            span <= spanRange[7].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"240mmx90mm SG8"}
                solutionImage={"/timber/240x90.png"}
              />,
            ]);

          // @ts-ignore
          case span > spanRange[8].lowerRange &&
            span <= spanRange[8].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"290mmx70mm SG8"}
                solutionImage={"/timber/290x70.png"}
              />,
            ]);
          // @ts-ignore
          case span > spanRange[9].lowerRange &&
            span <= spanRange[9].upperRange:
            setSolution((oldArray: []) => [
              ...oldArray,
              <SolutionElement
                solutionSize={"290mmx90mm SG8"}
                solutionImage={"/timber/290x90.png"}
              />,
            ]);

          case span > spanRange[9].lowerRange && span < Infinity:
            setSolution((oldArray: []) => [
              ...oldArray,
              <Box color="red.500" _dark={{color: "red.300"}}>Error: Max span available with those selections is: {spanRange[9].upperRange}m</Box>
            ]);
        }
        
      }
      break;
      
  }
};
