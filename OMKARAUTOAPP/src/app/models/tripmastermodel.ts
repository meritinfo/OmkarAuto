export class Tripmastermodel {
    tripId: string = "";                    
    tripBranch: string = "";
    yearId: string = "";
    vehicleMasterID: string = "";
    tripNo: string = "";
    deptDate: string = "";
    endDate: string = "";
    stmtDate: string = "";
    tripStatus: string = "";
    tripType: string = "";
    driverMasterID: string = "";
    definedMileage: string = "";
    emptyMileage: string = "";
    emptyKMs: string = "";
    closingKMR: string = "";
    openingKMR: string = "";
    distanceTripKM: string = "";
    ltsDslToBe: string = "";
    avgDslRate: string = "";
    opBalDsl: string = "";
    issuedDslLtrs: string = "";
    issuedDslAmt: string = "";
    dieselPassedLtrs: string = "";
    dieselPassedAmt: string = "";
    dieselVarianceAmt: string = "";
    clBalDsl: string = "";
    opBalDriver: string = "";
    paidDriverAdvance: string = "";
    totalAdblueExp: string = "";
    freightCollByDriver: string = "";
    expensesByDriver: string = "";
    totalBhattaDays: string = "";
    bhattaRate: string = "";
    bhattaAmt: string = "";
    totalLoading: string = "";
    totalUnloading: string = "";
    onTimeIncentiveAmt: string = "";
    multiDelIncentiveAmt: string = "";
    penaltyChargedToDr: string = "";
    penaltyRemarks: string = "";
    totalDriverAc: string = "";
    tripBalance: string = "";
    recdFromDriver: string = "";
    paidToDriver: string = "";
    netTripBalance: string = "";
    fastagAmount: string = "";
    tripTotalFreight: string = "";
    tripTotalExpenses: string = "";
    expensesByComp: string = "";
    tripCloseBy: string = "";
    tripCloseDt: string = "";
    tripCloseUpdateDt: string = "";
    tripLinkYN: string = "";
    reportDateTime: string = "";
    unloadDateTime: string = "";
    detentionDays: string = "";
    findocid: string = "";
    tripBr: string = "";
    vehicleNo: string = "";
    drName: string = "";  
    nextTrip: string = "";  
    remarks: string = "";  
    loggedInUser: string = "";
    createdBy: string = "";
    createdDate: string = "";
    modifiedBy: string = "";
    modifiedDate: string = "";

    driverList: DriverDetails[] = [];
    routeList: RouteDetails[] = [];
    dieselList: DieselDetails[] = [];
    adblueList: AdblueDetails[] = [];
    fasttagList: FasttagDetails[] = [];
    drExpList: TripDrExpDetails[] = [];
    cmpExpList: TripCmpExpDetails[] = [];
}

export class DriverDetails {
    pmtId: string = "";
    pmtBranch : string = "";
    pmtDate : string = "";
    transType : string = "";
    amountPaid: string = "";
    remarks : string = "";
    pmtType : string = "";
}

export class RouteDetails {
    refTbl : string = "";
    loadId : string = "";
    loadBranch : string = "";
    loadDate : string = "";
    loadType : string = "";
    loadFor : string = "";
    loadMemoNo: string = "";
    loadingFrom : string = "";
    consignorName: string = "";
    loadingTo : string = "";
    consigneeName: string = "";
    loadWt: string = "";
    unloadWt: string = "";
    extDetention: string = "";
    hireAmt : string = "";
    amtLd: string = "";
    amtUnLd:string = "";
    reportDate: string = "";
    unloadDate: string = "";
    detenDays: string = "";
    remarks : string = "";        
}

export class DieselDetails {
    detailID: string = "";
    transDate: string = "";
    dslQty: string = "";
    dslRate: string = "";
    amount : string = "";
    remarks: string = "";
}

export class AdblueDetails {
    tripId: string = "";
    pmtId: string = "";
    issueBranch: string = "";
    issueDate: string = "";
    issueParticulars : string = "";
    adblueLtrs: string = "";
    adblueAmt: string = "";
}

export class FasttagDetails {
    detailID: string = "";
    transDate: string = "";
    ftAmount: string = "";
    remarks: string = "";
}

export class TripDrExpDetails {
    expId: string = "";
    expParticulars: string = "";
    expAmt: string = "";
}

export class TripCmpExpDetails {
    enrouteExpId: string = "";
    expId: string = "";
    expParticulars: string = "";
    expAmt: string = "";
}