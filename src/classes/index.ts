import type { ClassDefinition, ClassKey } from "./types";
import type { SupportedLanguage } from "@/lib/types";
import { humanCellClass, getHumanCellClass, cellRegions, cellBoardRegions } from "./human-cell";
import { trigonometryClass, getTrigonometryClass, trigRegions, trigBoardRegions } from "./trigonometry";
import { biologicalClassificationClass } from "./biological-classification";
import { cellUnitClass } from "./cell-unit-of-life";
import { plantPhysiologyClass } from "./plant-physiology";
import { theLivingWorldClass } from "./the-living-world";
import { chemicalBondingClass } from "./chemical-bonding";
import { periodicClassificationClass } from "./periodic-classification";
import { basicConceptsChemistryClass } from "./basic-concepts-chemistry";
import { structureOfAtomClass } from "./structure-of-atom";
import { computerSystemsClass } from "./computer-systems";
import { programmingFundamentalsClass } from "./programming-fundamentals";
import { pythonProgrammingClass } from "./python-programming";
import { limitsAndDerivativesClass } from "./limits-and-derivatives";
import { relationsAndFunctionsClass } from "./relations-and-functions";
import { setsClass } from "./sets";
import { trigonometricFunctionsClass } from "./trigonometric-functions";
import { lawsOfMotionClass } from "./laws-of-motion";
import { motionInAStraightLineClass } from "./motion-in-a-straight-line";
import { unitsAndMeasurementsClass } from "./units-and-measurements";
import { workEnergyAndPowerClass } from "./work-energy-and-power";

export * from "./types";
export * from "./helpers";
export {
  humanCellClass,
  getHumanCellClass,
  cellRegions,
  cellBoardRegions,
  mitochondriaDetailedRegions,
  mitochondriaBoardRegions,
  getPreLabelNamingConventionLayout,
  cellImg,
  mitochondriaImg,
  buildMitochondriaBoard,
  cellInitialBoard,
  getCellInitialBoard,
  cellSceneBoards,
  cellSceneBoardsEn,
  cellSceneBoardsHi,
  buildCellScenes,
} from "./human-cell";

export {
  trigonometryClass,
  getTrigonometryClass,
  trigRegions,
  trigBoardRegions,
  trigInitialBoard,
  getTrigInitialBoard,
  buildTrigScenes,
  trigSceneBoards,
  trigSceneBoardsEn,
  trigSceneBoardsHi,
  trigImg,
  TRIG_IMAGE_LAYOUT,
} from "./trigonometry";

export const classesRegistry: Record<ClassKey, ClassDefinition> = {
  "human-cell": humanCellClass,
  "trigonometry": trigonometryClass,
  "biological-classification": biologicalClassificationClass,
  "cell-unit-of-life": cellUnitClass,
  "plant-physiology": plantPhysiologyClass,
  "the-living-world": theLivingWorldClass,
  "chemical-bonding": chemicalBondingClass,
  "periodic-classification": periodicClassificationClass,
  "basic-concepts-chemistry": basicConceptsChemistryClass,
  "structure-of-atom": structureOfAtomClass,
  "computer-systems": computerSystemsClass,
  "programming-fundamentals": programmingFundamentalsClass,
  "python-programming": pythonProgrammingClass,
  "limits-and-derivatives": limitsAndDerivativesClass,
  "relations-and-functions": relationsAndFunctionsClass,
  "sets": setsClass,
  "trigonometric-functions": trigonometricFunctionsClass,
  "laws-of-motion": lawsOfMotionClass,
  "motion-in-a-straight-line": motionInAStraightLineClass,
  "units-and-measurements": unitsAndMeasurementsClass,
  "work-energy-and-power": workEnergyAndPowerClass,
};

export const classKeys: ClassKey[] = [
  "human-cell",
  "trigonometry",
  "biological-classification",
  "cell-unit-of-life",
  "plant-physiology",
  "the-living-world",
  "chemical-bonding",
  "periodic-classification",
  "basic-concepts-chemistry",
  "structure-of-atom",
  "computer-systems",
  "programming-fundamentals",
  "python-programming",
  "limits-and-derivatives",
  "relations-and-functions",
  "sets",
  "trigonometric-functions",
  "laws-of-motion",
  "motion-in-a-straight-line",
  "units-and-measurements",
  "work-energy-and-power",
];

export const CANONICAL_DEMO_KEYS = new Set<string>([
  "human-cell",
  "trigonometry",
  "biological-classification",
  "cell-unit-of-life",
  "plant-physiology",
  "the-living-world",
  "chemical-bonding",
  "periodic-classification",
  "basic-concepts-chemistry",
  "structure-of-atom",
  "computer-systems",
  "programming-fundamentals",
  "python-programming",
  "limits-and-derivatives",
  "relations-and-functions",
  "sets",
  "trigonometric-functions",
  "laws-of-motion",
  "motion-in-a-straight-line",
  "units-and-measurements",
  "work-energy-and-power",
]);

export function isClassKey(key: string): key is ClassKey {
  return key in classesRegistry;
}

export function getClass(key: string, language: SupportedLanguage = "en"): ClassDefinition | undefined {
  if (key === "cell-diagram" || key === "human-cell") return getHumanCellClass(language);
  if (key === "trigonometry-diagram" || key === "trigonometry") return getTrigonometryClass(language);
  return classesRegistry[key as ClassKey];
}

export function getAllClasses(language: SupportedLanguage = "en"): ClassDefinition[] {
  return classKeys.map(k => getClass(k, language)!);
}

export function getClassInitialBoard(key: string, language: SupportedLanguage = "en") {
  const cls = getClass(key, language);
  return cls ? cls.initialBoard : undefined;
}

export function getClassScenes(key: string, language: SupportedLanguage = "en") {
  const cls = getClass(key, language);
  return cls ? cls.scenes : [];
}

export function getClassRegions(key: string, language: SupportedLanguage = "en") {
  const cls = getClass(key, language);
  return cls ? cls.regions || [] : [];
}

export function getClassScript(key: string, language: SupportedLanguage = "en") {
  const cls = getClass(key, language);
  return cls ? cls.script : undefined;
}
