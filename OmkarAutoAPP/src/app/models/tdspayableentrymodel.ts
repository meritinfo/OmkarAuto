export class Tdspayableentrymodel {
    masterId: string="";
    branchCode : string="";
    dedDate : string="";
    tdsSection : string="";
    tdsLedgerAc : string="";
    totalGrossAmt : string="";
    totalTdsAmt : string="";
    yearId : string="";
    ftmidJV : string="";
    branch : string="";
    tdsLedger : string="";
    createdBy : string="";
    createdDate : string="";
    modifiedBy : string="";
    modifiedDate : string="";
    loggedInUser : string="";
    tdsPayableEntryDtlList: TdsPayableEntryDtlModel[] = [];
}

export class TdsPayableEntryDtlModel {
    masterId : string="";
    tdsOnAccountOf : string="";
    remarks : string="";
    grossAmt : string="";
    dedPct : string="";
    tdsAmt : string="";
}
