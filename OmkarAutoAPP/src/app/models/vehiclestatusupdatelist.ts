import { Paginationmodel } from "./paginationmodel";
import { Vehiclestatusupdatemodel } from "./vehiclestatusupdatemodel";

export class Vehiclestatusupdatelist {
    vehiclestatusList: Vehiclestatusupdatemodel[] = [];
    pageMetaData: Paginationmodel = new Paginationmodel;
}
