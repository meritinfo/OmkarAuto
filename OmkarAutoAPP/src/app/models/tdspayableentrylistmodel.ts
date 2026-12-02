import { Paginationmodel } from "./paginationmodel";
import { Tdspayableentrymodel } from "./tdspayableentrymodel";

export class Tdspayableentrylistmodel {
    tdsPayableEntryList: Tdspayableentrymodel[] = [];
    pageMetaData: Paginationmodel = new Paginationmodel;
}
