import { createContext, Dispatch, SetStateAction, useContext } from "react";

interface GlobalContextProps {
    step: number;
    setStep: Dispatch<SetStateAction<number>>;
    nextStep: () => void;
    backStep: () => void;
    
    stepsExpanded: boolean;
    setStepsExpanded: Dispatch<SetStateAction<boolean>>;
    address: string;
    setAddress: Dispatch<SetStateAction<string>>;
    access: string;
    setAccess: Dispatch<SetStateAction<string>>;
    consented: string;
    setConsented: Dispatch<SetStateAction<string>>;
    carpetFloorProtection: string;
    setCarpetFloorProtection: Dispatch<SetStateAction<string>>;
    hardFloorProtection: string;
    setHardFloorProtection: Dispatch<SetStateAction<string>>;
    demolition: string;
    setDemolition: Dispatch<SetStateAction<string>>;
    floorArea: string;
    setFloorArea: Dispatch<SetStateAction<string>>;
    wallHeight: string;
    setWallHeight: Dispatch<SetStateAction<string>>;
    cornersNumber: string;
    setCornersNumber: Dispatch<SetStateAction<string>>;
    openingsNumber: string;
    setOpeningsNumber: Dispatch<SetStateAction<string>>;
    wingWallArea: string;
    setWingWallArea: Dispatch<SetStateAction<string>>;
    totalBracingLength: string;
    setTotalBracingLength: Dispatch<SetStateAction<string>>;
    
    ceilingBatten: string;
    setCeilingBatten: Dispatch<SetStateAction<string>>;
    bathCradle: string;
    setBathCradle: Dispatch<SetStateAction<string>>;
    flushShower: string;
    setFlushShower: Dispatch<SetStateAction<string>>;
    recessesAndNiches: string;
    setRecessesAndNiches: Dispatch<SetStateAction<string>>;
    loadBearingRecessesAndNiches: string;
    setLoadBearingRecessesAndNiches: Dispatch<SetStateAction<string>>;
    desiredWallFinish: string;
    setDesiredWallFinish: Dispatch<SetStateAction<string>>;
    tilePercentage: number;
    setTilePercentage: Dispatch<SetStateAction<number>>;
    
    requiredLining: string;
    setRequiredLining: Dispatch<SetStateAction<string>>;
    requiredSubstrate: string;
    setRequiredSubstrate: Dispatch<SetStateAction<string>>;
    
    desiredFloorFinish: string;
    setDesiredFloorFinish: Dispatch<SetStateAction<string>>;
    linedCeiling: boolean;
    setLinedCeiling: Dispatch<SetStateAction<boolean>>;
    architraveProfile: string;
    setArchitraveProfile: Dispatch<SetStateAction<string>>;
    skirtingProfile: string;
    setSkirtingProfile: Dispatch<SetStateAction<string>>;
    scotiaProfile: string;
    setScotiaProfile: Dispatch<SetStateAction<string>>;
    towelRail: boolean;
    setTowelRail: Dispatch<SetStateAction<boolean>>;
    toiletRollHolder: boolean;
    setToiletRollHolder: Dispatch<SetStateAction<boolean>>;
    mirrorCabinet: boolean;
    setMirrorCabinet: Dispatch<SetStateAction<boolean>>;
}

export const GlobalContext = createContext<GlobalContextProps>({
    step: 0,
    setStep: () => {},
    nextStep: () => {},
    backStep: () => {},
    
    stepsExpanded: false,
    setStepsExpanded: () => {},
    address: "",
    setAddress: () => {},   
    access: "",
    setAccess: () => {},
    consented: "",
    setConsented: () => {},
    carpetFloorProtection: "",
    setCarpetFloorProtection: () => {},
    hardFloorProtection: "",
    setHardFloorProtection: () => {},
    demolition: "",
    setDemolition: () => {},
    floorArea: "",
    setFloorArea: () => {},
    wallHeight: "",
    setWallHeight: () => {},
    cornersNumber: "",
    setCornersNumber: () => {},
    openingsNumber: "",
    setOpeningsNumber: () => {},
    wingWallArea: "",
    setWingWallArea: () => {},
    totalBracingLength: "",
    setTotalBracingLength: () => {},
    
    ceilingBatten: "",
    setCeilingBatten: () => {},
    bathCradle: "",
    setBathCradle: () => {},
    flushShower: "",
    setFlushShower: () => {},
    recessesAndNiches: "",
    setRecessesAndNiches: () => {},
    loadBearingRecessesAndNiches: "",
    setLoadBearingRecessesAndNiches: () => {},
    desiredWallFinish: "",
    setDesiredWallFinish: () => {},
    tilePercentage: 0,
    setTilePercentage: () => {},
    requiredSubstrate: "",
    setRequiredSubstrate: () => {},
    requiredLining: "",
    setRequiredLining: () => {},
    desiredFloorFinish: "",
    setDesiredFloorFinish: () => {},
    linedCeiling: false,
    setLinedCeiling: () => {},
    architraveProfile: "",
    setArchitraveProfile: () => {},
    skirtingProfile: "",
    setSkirtingProfile: () => {},
    scotiaProfile: "",
    setScotiaProfile: () => {},
    towelRail:  false,
    setTowelRail: () => {},
    toiletRollHolder: false,
    setToiletRollHolder: () => {},
    mirrorCabinet: false,
    setMirrorCabinet: () => {}
})

export const useGlobalContext = () => useContext(GlobalContext);