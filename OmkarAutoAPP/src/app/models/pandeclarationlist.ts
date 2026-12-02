import { Paginationmodel } from "./paginationmodel";
import { Pandeclarationmodel } from "./pandeclarationmodel";

export class Pandeclarationlist {
    panDeclarationLst: Pandeclarationmodel[] = [];
    pageMetaData: Paginationmodel = new Paginationmodel;
}
