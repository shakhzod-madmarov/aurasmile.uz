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
};
