import { author, blockContent, category, post } from "./schemas/post";
import { jobListing} from "./schemas/jobListing";
import { homePage} from "./schemas/home";
import { associates} from "./schemas/associates";
import { clients} from "./schemas/clients";
import {aboutPage} from './schemas/aboutUs';
import {abestos} from './schemas/abestos';
import {wasteWater} from './schemas/wasteWater';
import {harzardousWasteIncineration} from './schemas/hazardousWasteIncineration';
import {eWaste} from './schemas/eWaste';
import {thermalDesorptionUnit} from './schemas/thermalDesorptionUnit ';
import {tankFpso} from './schemas/tankFpso';
import {tankCleaning} from './schemas/tankCleaning';
import {boiler} from './schemas/boiler';
import {jetting} from './schemas/jetting';
import {pipeCleaning} from './schemas/pipeCleaning';
import {industrialCleaningEquipments} from './schemas/industrialCleaning';
import {wasteManagementEquipment} from './schemas/wasteManagement';
import {corporateGoverance} from './schemas/corporateGoverance';
import {growthStrategy} from './schemas/growthStrategy';
import {strategicAlliance} from './schemas/strategicAlliance';
import {boardOfDirectors} from './schemas/boardOfDirectors';
import {investorContact} from './schemas/investorContact';
import {secFilings} from './schemas/secFilings';
import {managementStaffs} from './schemas/managementStaffs';
import {experiencesNG} from './schemas/experiencesNG';
import {contactPageNG} from './schemas/contact';

// import { aboutUs} from "./schemas/aboutUs";

export const schema = {
  types: [
    post, 
    author,
    category,
    blockContent,
    jobListing,
    homePage,
    associates,
    clients,
    aboutPage,
    contactPageNG,
    harzardousWasteIncineration,
    abestos,
    wasteWater,
    eWaste,
    thermalDesorptionUnit,
    tankFpso,
    tankCleaning,
    boiler,
    jetting,
    pipeCleaning,
    industrialCleaningEquipments,
    wasteManagementEquipment,
    corporateGoverance,
    growthStrategy,
    strategicAlliance,
    boardOfDirectors,
    investorContact,
    secFilings,
    managementStaffs,
    experiencesNG,
  ]
}
