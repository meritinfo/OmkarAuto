export class Vehiclestatusupdatemodel {
    statusId: string = ''; 
    fleetGroupId:string = "";
    statusDate:string = "";
    fleetGroup:string = "";
    loggedInUser : string = ""; 
      
    vehicleStatusDtl: Vehiclestatusdetail[] = [];
}
export class Vehiclestatusdetail {
  statusId: string = ''; 
  statusDate:string = "";
  vehicleMasterId: string = "";
  vehicleStatus: string = "";
  statusRemarks: string = "";
}


