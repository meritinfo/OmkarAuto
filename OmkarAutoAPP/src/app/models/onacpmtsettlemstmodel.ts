export class Onacpmtsettlemstmodel {
    masterId                    : string="";
    settleBranch                : string="";
    settleNo                    : string="";
    settleDate                  : string="";
    pmtLedger                   : string="";
    subLedgerId                 : string="";
    subLedgerDesc               : string="";
    totalAmount                 : string="";
    remarks                     : string="";
    yearId                      : string="";
    loggedInUser                : string="";
    branchName                  : string="";
    onAcPmtDetailsForSettleList : onAcPmtDetailsForSettleModel[] = [];
    onAcPmtSettleDtlList        : onAcPmtSettleDtlModel[] = [];
}

export class onAcPmtDetailsForSettleModel {
    dtlId          :  string="";
    masterId       :  string="";
    onAcPmtId      :  string="";    
    amountToSettle :  string="";    
    pmtAmount      :  string="";    
    pmtType        :  string="";    
    pmtDate        :  string="";    
}

export class onAcPmtSettleDtlModel {
    detailId   :  string="";
    masterId   :  string="";
    settleAgainstDoc    :  string="";
    docYear    :  string="";    
    docBranch  :  string="";    
    docNo      :  string="";    
    debitAc    :  string="";    
    dtlRemarks :  string="";    
    amountPaid :  string="";    
}

