import { Paginationmodel } from "./paginationmodel";
import { TarMasterModel } from "./tarmastermodel";

export class Tarmasterlistmodel {
  tarList: TarMasterModel[] = [];
    pageMetaData: Paginationmodel = new Paginationmodel;
}