export class TarMasterModel { 
    tarMasterID    : string = '';
    tarBranch      : string = '';
    slNo           : string = '';
    alpha          : string = '';
    tarNo          : string = '';
    tarDateTime    : string = '';
    cancelYN       : string = '';
    challanYear    : string = '';
    challanBranch  : string = '';
    challanNo      : string = '';
    challanId      : string = '';
    truckNo        : string = '';
    totalLoadPkgs  : string = '';
    totalRecdPkgs  : string = '';
    totalShortPkgs : string = '';
    totalExcessPkgs: string = '';
    remarks        : string = '';
    yearID         : string = '';
    branch         : string = '';
    loggedInUser   : string = '';
    tarMasterListData: TarDetailModel[] = [];
}
export class TarDetailModel {
    tarMasterID    : string = '';
    challanId      : string = '';
    gdmHsMasterID  : string = '';
    consignmentID  : string = '';
    loadPkgs       : string = '';
    loadWt         : string = '';
    recdPkgs       : string = '';
    recdWt         : string = '';
    shortPkgs      : string = '';
    shortWt        : string = '';
    excessPkgs     : string = '';
    excessWt       : string = '';
    arrivalStatus  : string = '';
    dtlRemarks      : string = '';
    gcNoteNo      : string = '';
    
}