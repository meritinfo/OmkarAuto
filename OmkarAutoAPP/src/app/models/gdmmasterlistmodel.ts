import { Paginationmodel } from "./paginationmodel";
import { Gdmmastermodel } from "./gdmmastermodel";

export class Gdmmasterlistmodel {
  gdmList: Gdmmastermodel[] = [];
    pageMetaData: Paginationmodel = new Paginationmodel;
}