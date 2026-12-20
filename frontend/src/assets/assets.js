import clinicLobby from "./clinic_lobby.webp";
import clinicReception from "./clinic_reception.webp";
import clinicRoom1 from "./clinic_room_1.webp";
import clinicRoom2 from "./clinic_room_2.webp";

import treatmentImplant from "./treatment_implant.webp";
import treatmentBraces from "./treatment_braces.webp";
import treatmentTherapy from "./treatment_therapy.webp";
import treatmentRestoration from "./treatment_restoration.webp";
import treatmentCrowns from "./treatment_crowns.webp";
import treatmentVeneers from "./treatment_veneers.webp";
import treatmentWhitening from "./treatment_whitening.webp";
import treatmentCleaning from "./treatment_cleaning.webp";
import treatmentKids from "./treatment_kids.webp";

import posterCatalogCover from "./poster_catalog_cover.webp";
import posterMission from "./poster_mission.webp";
import posterSterile from "./poster_sterile.webp";
import posterQualityLoupes from "./poster_quality_loupes.webp";
import posterDatabaseRestoration from "./poster_database_restoration.webp";
import posterConsultation from "./poster_consultation.webp";
import posterWarrantyContract from "./poster_warranty_contract.webp";
import posterBracesDiagnostics from "./poster_braces_diagnostics.webp";
import posterBracesProgress from "./poster_braces_progress.webp";
import posterEndoKofferdam from "./poster_endo_kofferdam.webp";
import posterEndoActivator from "./poster_endo_activator.webp";
import posterImplant3d from "./poster_implant_3d.webp";
import posterBridgePrep from "./poster_bridge_prep.webp";
import posterCrownFit from "./poster_crown_fit.webp";
import posterZirconiaMetal from "./poster_zirconia_metal.webp";
import posterVeneers from "./poster_veneers.webp";
import posterHygieneProbing from "./poster_hygiene_probing.webp";
import posterHygieneAirflow from "./poster_hygiene_airflow.webp";
import posterSmileTransformation from "./poster_smile_transformation.webp";

const thumbnails = import.meta.glob("./thumbnails/*.webp", { eager: true, import: "default" });

// Keep the original available for high-density displays and image indexing.
export const treatmentSrcSet = (key) => [
  `${thumbnails[`./thumbnails/${key}-480.webp`]} 480w`,
  `${thumbnails[`./thumbnails/${key}-768.webp`]} 768w`,
  `${ASSETS.treatments[key]} ${key === "kids" ? 1000 : 1200}w`,
].join(", ");

export const ASSETS = {
  clinic: {
    lobby: clinicLobby,
    reception: clinicReception,
    room1: clinicRoom1,
    room2: clinicRoom2,
  },
  treatments: {
    implant: treatmentImplant,
    braces: treatmentBraces,
    therapy: treatmentTherapy,
    restoration: treatmentRestoration,
    crowns: treatmentCrowns,
    veneers: treatmentVeneers,
    whitening: treatmentWhitening,
    cleaning: treatmentCleaning,
    kids: treatmentKids,
  },
  posters: {
    catalogCover: posterCatalogCover,
    mission: posterMission,
    sterile: posterSterile,
    qualityLoupes: posterQualityLoupes,
    databaseRestoration: posterDatabaseRestoration,
    consultation: posterConsultation,
    warrantyContract: posterWarrantyContract,
    bracesDiagnostics: posterBracesDiagnostics,
    bracesProgress: posterBracesProgress,
    endoKofferdam: posterEndoKofferdam,
    endoActivator: posterEndoActivator,
    implant3d: posterImplant3d,
    bridgePrep: posterBridgePrep,
    crownFit: posterCrownFit,
    zirconiaMetal: posterZirconiaMetal,
    veneers: posterVeneers,
    hygieneProbing: posterHygieneProbing,
    hygieneAirflow: posterHygieneAirflow,
    smileTransformation: posterSmileTransformation,
  },
};
