import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdblueDetails, Tripmastermodel } from 'src/app/models/tripmastermodel';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { TripSheetService } from 'src/app/services/tripsheet.service';
import { SharedService } from 'src/app/services/shared.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { ToastrService } from 'ngx-toastr';
import { Reportmodel } from 'src/app/models/reportmodel';

@Component({
  selector: 'app-tripsheetgsafeadd',
  templateUrl: './tripsheetgsafeadd.component.html',
  styleUrls: ['./tripsheetgsafeadd.component.css']
})
export class TripsheetgsafeaddComponent {
  loggedInUserID: string = '';
  year: string = '';
  loginDate: string = '';
  branch:string = '';
  minDate: string = '';  
  createdBy : string = "";
  modifiedBy: string = "";
  dslStmt: string = "";
  fstStmt: string = "";

  maxDate: string = '';
  fromDate: string = '';

  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  editMode = false;
  detailMode = false;

  formTripsheet!: FormGroup;
  formSubmitted = false;
  responseDetails = new Responsemodel();
  branchList: Dropdownmodel[] = [];
  vehicleList: Dropdownmodel[] = [];
  driverLists: Dropdownmodel[] = [];
  expmstList: Dropdownmodel[] = [];
  locationList: Dropdownmodel[] = [];
  keywordLocation = 'dataName';
  filter= new Reportmodel();

  selectedTripSheetDetails = new Tripmastermodel();

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private tripsheetmodel: Tripmastermodel, private tripSheetService: TripSheetService, 
    private commonService: CommonService, private sharedService: SharedService, 
    private requestmodel:Requestmodel,
    private toastrService: ToastrService) {
    this.tripsheetmodel = new Tripmastermodel();

  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((( aa: { menuName: string; }) => aa.menuName === "Trip Sheet"));      
      if (privilegeStatus) {
        this.createStatus = privilegeStatus.createYN.toLowerCase() === "y" ? true : false;
        this.editStatus = privilegeStatus.editYN.toLowerCase() === "y" ? true : false;
        this.deleteStatus = privilegeStatus.deleteYN.toLowerCase() === "y" ? true : false;
         this.viewStatus = privilegeStatus.viewYN.toLowerCase() === "y" ? true : false;
      }
    }
    var dashboard = sessionStorage.getItem('dashboard')?.toString();
    if (typeof dashboard !== 'undefined' && dashboard !== null && dashboard !== '') {
      this.dashboard = dashboard;
    }
    if(!this.viewStatus){      
      this.route.navigate([this.dashboard]);
    }
        
    this.sharedService.loggedInStatus = true;
    var userData = sessionStorage.getItem('uid')?.toString();
    if (typeof userData !== 'undefined' && userData !== null && userData !== '') {
      this.loggedInUserID = userData;
    }
    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }
    else {
      this.route.navigate(['/']);
    }

      
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
    this.fromDate = this.minDate ;

    var userData = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData !== 'undefined' && userData !== null && userData !== '') {
      this.branch = userData;
    }
    else {
      this.route.navigate(['/']);
    }
    this.getExpList();
    this.getDriverList();
    this.getBranchList();
    this.getVehicleNoList();
    this.getLocationList();
    this.getTripStmtType();

    this.formTripsheet = this.formBuilder.group({
      tripBranch: new FormControl(this.branch, [Validators.required]),
      vehicleMasterID: new FormControl('', [Validators.required]),
      tripNo: new FormControl('', [Validators.required]),
      deptDate:  new FormControl(this.loginDate, [Validators.required]),
      endDate:  new FormControl(this.loginDate, [Validators.required]),
      stmtDate:  new FormControl(this.loginDate, [Validators.required]),
      tripStatus:  new FormControl('',),
      tripType:  new FormControl('L',),
      driverMasterID:  new FormControl('', [Validators.required]),
      definedMileage: new FormControl('',[Validators.required]),
      closingKMR:new FormControl('',[Validators.required]),
      openingKMR: new FormControl('',),
      distanceTripKM: new FormControl('',[Validators.required]),
      ltsDslToBe: new FormControl('',),
      avgDslRate: new FormControl('',[Validators.required]),
      dieselPassedAmt: new FormControl('',),
      issuedDslAmt: new FormControl('',),
      opBalDriver: new FormControl('',),
      paidDriverAdvance: new FormControl('',),
      totalAdblueExp : new FormControl('',),
      expensesByDriver: new FormControl('',),
      bhattaAmt: new FormControl('',),
      totalLoading : new FormControl('',),
      totalUnloading: new FormControl('',),
      onTimeIncentiveAmt: new FormControl('',),
      multiDelIncentiveAmt: new FormControl('',),
      penaltyChargedToDr: new FormControl('',),
      penaltyRemarks: new FormControl('',),
      totalDriverAc: new FormControl('',),
      tripBalance: new FormControl('',),
      recdFromDriver: new FormControl('',),
      paidToDriver: new FormControl('',),
      netTripBalance: new FormControl('',[Validators.required]),
      fastagAmount: new FormControl('',),
      tripTotalFreight: new FormControl('',),
      tripTotalExpenses: new FormControl('',[Validators.required]),
      expensesByComp: new FormControl('',),
      detentionDays: new FormControl('',),
      tripCloseDt: new FormControl('',),
      tripLinkYN: new FormControl('',),
      remarks: new FormControl('',),

      driverList: this.formBuilder.array([this.createDriverArray()]),
      routeList: this.formBuilder.array([this.createRouteArray()]),
      dieselList: this.formBuilder.array([this.createDieselArray()]),
      adblueList:this.formBuilder.array([this.createAdblueArray()]),
      fasttagList: this.formBuilder.array([this.createFasttagArray()]),
      drExpList: this.formBuilder.array([this.createTripDrExpArray()]),
      cmpExpList: this.formBuilder.array([this.createTripCmpExpArray()])
    });

    this.selectedTripSheetDetails = this.tripSheetService.getTripMasterDetails();

    this.formTripsheet.controls['tripBranch'].disable(); 
    this.formTripsheet.controls['tripNo'].disable();
    this.formTripsheet.controls['ltsDslToBe'].disable();
    this.formTripsheet.controls['avgDslRate'].disable();   
    this.formTripsheet.controls['detentionDays'].disable();     
    this.formTripsheet.controls['distanceTripKM'].disable();     
    this.formTripsheet.controls['issuedDslAmt'].disable();       
    this.formTripsheet.controls['fastagAmount'].disable();          
    this.formTripsheet.controls['dieselPassedAmt'].disable();   
    this.formTripsheet.controls['paidDriverAdvance'].disable();    
    this.formTripsheet.controls['totalAdblueExp'].disable();    
    this.formTripsheet.controls['expensesByDriver'].disable();   
    this.formTripsheet.controls['expensesByComp'].disable();     
    //this.formTripsheet.controls['bhattaAmt'].disable();       
    this.formTripsheet.controls['totalLoading'].disable();       
    this.formTripsheet.controls['totalUnloading'].disable();       
    this.formTripsheet.controls['tripBalance'].disable();      
    this.formTripsheet.controls['netTripBalance'].disable();     
    this.formTripsheet.controls['tripTotalFreight'].disable();     
    this.formTripsheet.controls['tripTotalExpenses'].disable();   
    this.formTripsheet.controls['totalDriverAc'].disable();     
    this.formTripsheet.controls['tripCloseDt'].disable();
    
    this.formDriverArray.controls[0].get("pmtBranch")?.disable();
    this.formDriverArray.controls[0].get("pmtDate")?.disable();
    this.formDriverArray.controls[0].get("pmtType")?.disable();
    this.formDriverArray.controls[0].get("amountPaid")?.disable();
    this.formDriverArray.controls[0].get("remarks")?.disable();
    this.formAdblueArray.controls[0].get("issueBranch")?.disable();
    
    this.formRouteArray.controls[0].get("refTbl")?.disable();
    this.formRouteArray.controls[0].get("loadBranch")?.disable();
    this.formRouteArray.controls[0].get("loadDate")?.disable();
    this.formRouteArray.controls[0].get("loadType")?.disable();
    this.formRouteArray.controls[0].get("loadFor")?.disable();
    this.formRouteArray.controls[0].get("loadMemoNo")?.disable();
    this.formRouteArray.controls[0].get("loadingFrom")?.disable();
    this.formRouteArray.controls[0].get("consignorName")?.disable();
    this.formRouteArray.controls[0].get("loadingTo")?.disable();
    this.formRouteArray.controls[0].get("consigneeName")?.disable();
    this.formRouteArray.controls[0].get("loadWt")?.disable();
    this.formRouteArray.controls[0].get("hireAmt")?.disable();
    this.formRouteArray.controls[0].get("detenDays")?.disable();        
    this.formRouteArray.controls[0].get("remarks")?.disable();

    this.formDieselArray.controls[0].get("transDate")?.disable();
    this.formDieselArray.controls[0].get("dslQty")?.disable();
    this.formDieselArray.controls[0].get("dslRate")?.disable();
    this.formDieselArray.controls[0].get("amount")?.disable();
    this.formDieselArray.controls[0].get("remarks")?.disable();

    this.formAdblueArray.controls[0].get("issueDate")?.disable();
    this.formAdblueArray.controls[0].get("issueParticulars")?.disable();
    this.formAdblueArray.controls[0].get("adblueLtrs")?.disable();
    this.formAdblueArray.controls[0].get("adblueAmt")?.disable();    
    
    this.formCmpExpTypeArray.controls[0].get("expId")?.disable();
    this.formCmpExpTypeArray.controls[0].get("expParticulars")?.disable();
    this.formCmpExpTypeArray.controls[0].get("expAmt")?.disable();

    setTimeout(() => {
      this.sharedService.loading = true;

      if (this.selectedTripSheetDetails.tripId != '') {        
        this.formTripsheet.controls['openingKMR'].disable();  
        this.formTripsheet.controls['opBalDriver'].disable();        
        this.formTripsheet.controls['deptDate'].disable();     
        this.formTripsheet.controls['endDate'].disable();    
        this.formTripsheet.controls['vehicleMasterID'].disable();  

        this.formTripsheet.patchValue(this.selectedTripSheetDetails);
        this.formTripsheet.patchValue({
          stmtDate: this.commonService.formatDate(this.selectedTripSheetDetails.stmtDate),
          deptDate: this.commonService.formatDate(this.selectedTripSheetDetails.deptDate),
          endDate: this.commonService.formatDate(this.selectedTripSheetDetails.endDate),
          tripCloseDt: this.commonService.formatDate(this.selectedTripSheetDetails.tripCloseDt),
          reportDateTime: this.commonService.formatDate(this.selectedTripSheetDetails.reportDateTime),
          unloadDateTime: this.commonService.formatDate(this.selectedTripSheetDetails.unloadDateTime),
          vehicleMasterID: this.vehicleList.find(e => e.dataId == this.selectedTripSheetDetails.vehicleMasterID),
          driverMasterID: this.driverLists.find(e => e.dataId == this.selectedTripSheetDetails.driverMasterID),
        }); 
        if(this.selectedTripSheetDetails.tripStatus!="Y"){
          this.formTripsheet.patchValue({
            tripStatus:""
          }); 
        }
        if(this.selectedTripSheetDetails.tripLinkYN!="Y"){
          this.formTripsheet.patchValue({
            tripLinkYN:""
          }); 
        }   
        if(this.selectedTripSheetDetails.tripType=="C"){
          this.formTripsheet.controls['closingKMR'].clearValidators();
          this.formTripsheet.controls['distanceTripKM'].clearValidators();
        }
        else{      
          this.formTripsheet.controls['closingKMR'].setValidators([Validators.required]);
          this.formTripsheet.controls['distanceTripKM'].setValidators([Validators.required]);
        }
        
        this.formTripsheet.controls['closingKMR'].updateValueAndValidity();  
        this.formTripsheet.controls['distanceTripKM'].updateValueAndValidity();        
              
        this.editMode = true;
        this.createdBy = this.selectedTripSheetDetails.createdBy + " " + this.selectedTripSheetDetails.createdDate;
        this.modifiedBy = this.selectedTripSheetDetails.modifiedBy + " " + this.selectedTripSheetDetails.modifiedDate; 
        this.getTripSheetInnerGridList();
      }  
      else{        
        this.getBhattaRate(this.loginDate);
      }     
      this.sharedService.loading = false;
    }, 2000);  
  }
  
  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }
  
  getVehicleNoList(): void {
    this.commonService.getVehicleIdList().subscribe((res) => {
      this.vehicleList = res;
    });
  }

  getTripStmtType(): void {
    this.commonService.getTripStmtType().subscribe((res) => {
      this.dslStmt = res.strRequest;
      this.fstStmt = res.strRequest1;
    });
  }

  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
  }
  
  getDriverList(): void {
    this.commonService.getDriverList().subscribe((res) => {
      this.driverLists = res;
    });
  }

  getExpList(): void {
    this.commonService.getExpList().subscribe((res) => {
      this.expmstList = res;
    });
  }


  get f() { return this.formTripsheet.controls; }
  
  get formDriverArray() {
    return this.formTripsheet.get("driverList") as FormArray;
  }

  get formRouteArray() {
    return this.formTripsheet.get("routeList") as FormArray;
  }

  get formDieselArray() {
    return this.formTripsheet.get("dieselList") as FormArray;
  }

  get formFasttagArray() {
    return this.formTripsheet.get("fasttagList") as FormArray;
  }

  get formDrExpTypeArray() {
    return this.formTripsheet.get("drExpList") as FormArray;
  }

  get formCmpExpTypeArray() {
    return this.formTripsheet.get("cmpExpList") as FormArray;
  }
  
  get formAdblueArray() {
    return this.formTripsheet.get("adblueList") as FormArray;
  }

  createDriverArray() {
    return this.formBuilder.group({
      pmtId: [''],
      pmtBranch: [''],
      pmtDate: [''],
      transType: [''],
      amountPaid: [''],
      remarks: [''],
      pmtType: [''],
    });
  }
  
  createAdblueArray() {
    return this.formBuilder.group({
      pmtId: [''],
      issueBranch: [''],
      issueDate: [''],
      issueParticulars: [''],
      adblueLtrs: [''],
      adblueAmt: [''], 
    });
  }
  
  createRouteArray() {
    return this.formBuilder.group({
      refTbl: [''],
      loadId: [''],
      loadBranch:[''],
      loadDate: [''],
      loadType: [''],
      loadFor: [''],
      loadMemoNo: [''],
      loadingFrom: [''],
      loadingTo: [''],
      hireAmt: [''],
      amtLd: [''],
      amtUnLd: [''],
      reportDate : [''],
      unloadDate: [''],
      detenDays: [''],
      remarks: [''],
    });
  }
  
  createDieselArray() {
    return this.formBuilder.group({
      detailID:  [''],
      transDate:  [''],
      dslQty:  [''],
      dslRate:  [''],
      amount:  [''],
      remarks: [''],
    });
  }
  
  createFasttagArray() {
    return this.formBuilder.group({
      detailID:  [''],
      transDate:  [''],
      ftAmount:  [''],
      remarks: [''],
    });
  }

  createTripDrExpArray() {
    return this.formBuilder.group({
      expId:  [''],
      expParticulars:  [''],
      expAmt:  [''],
    });
  }

  createTripCmpExpArray() {
    return this.formBuilder.group({
      enrouteExpId:  [''],
      expId:  [''],
      expParticulars:  [''],
      expAmt:  [''],
    });
  }

  onTripTypeChange(e:any){
    if(e.target.value=="C"){
      this.formTripsheet.controls['closingKMR'].clearValidators();
      this.formTripsheet.controls['distanceTripKM'].clearValidators();
    }
    else{      
      this.formTripsheet.controls['closingKMR'].setValidators([Validators.required]);
      this.formTripsheet.controls['distanceTripKM'].setValidators([Validators.required]);
    }
    
    this.formTripsheet.controls['closingKMR'].updateValueAndValidity();  
    this.formTripsheet.controls['distanceTripKM'].updateValueAndValidity();    
  }

  selectNewEvent(e:any) {      
    this.requestmodel.strRequest = e.dataId;
    this.requestmodel.strRequest1 = this.year;
    this.tripSheetService.getNextTripNo(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.formTripsheet.patchValue({
          tripNo: this.responseDetails.message
        });  
        if(this.responseDetails.message == "1")   {
          this.formTripsheet.controls['openingKMR'].enable();   
          this.formTripsheet.controls['opBalDriver'].enable();  
        }     
        else{ 
          if(this.editMode){
            this.formTripsheet.controls['openingKMR'].disable(); 
          }         
          this.formTripsheet.controls['opBalDriver'].disable();     
        }     
        this.getDslMileage(e.dataId);       
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
        this.formTripsheet.patchValue({
          tripNo: ""
        });  
      }   
    });  
  }   

  onChangeSearch(search: string) {
    // fetch remote data from here
    // And reassign the 'data' which is binded to 'data' property.
  }

  onFocused(e: any) {
    // do something
  }

  startWithFilter = function (vehicleList: Dropdownmodel[], query: string): any[] {
    return vehicleList.filter(x => x.dataName.toLowerCase().includes(query.toLowerCase()));
  };  
  
  endWithFilter = function (List: Dropdownmodel[], query: string): any[] {
    return List.filter(x => x.dataName.toLowerCase().includes(query.toLowerCase()));
  };

  getDslMileage(e:any) {
    this.requestmodel.strRequest= e;
    this.commonService.getDslMileage(this.requestmodel).subscribe((res: Responsemodel) => {
      if(res.status){
        this.formTripsheet.patchValue({
          definedMileage : res.message
        });
      }
    });
  }

  getBhattaRate(e:any) {
    this.requestmodel.strRequest= e;
    this.commonService.getBhattaRate(this.requestmodel).subscribe((res: Responsemodel) => {
      if(res.status){
        this.formTripsheet.patchValue({
          bhattaRate : res.message
        });
      }
    });
  }

  getOpeningBal(){
    var selectedDataValue = this.formTripsheet.getRawValue();
   
    this.filter.filterStr = selectedDataValue.vehicleMasterID.dataId ;
    this.filter.filterStr1 = selectedDataValue.tripNo ;
    this.filter.filterStr2 = this.year;
    this.filter.filterStr3 = selectedDataValue.driverMasterID.dataId;
    this.filter.search = selectedDataValue.stmtDate ;
           
    this.commonService.getOpeningBal(this.filter).subscribe((res: Reportmodel) => {
      this.formTripsheet.patchValue({
        openingKMR : res.filterStr,
        opBalDriver: res.filterStr2,
        //avgDslRate: res.filterStr3,
      });       
    });
  }

  refreshOpBal(){
    this.getOpeningBal();
    setTimeout(() => {
      this.calTotal();      
    }, 1000);
  }
  

  getDetails(){
    var selectedDataValue = this.formTripsheet.getRawValue();
    if(selectedDataValue.deptDate =='' || selectedDataValue.endDate =='')
    {
      this.toastrService.warning("Please Select Dept  Date & End Date ");          
      return;

    }
    var validvehi = this.vehicleList.find(e => e.dataId == selectedDataValue.vehicleMasterID.dataId) 
    if (typeof validvehi !== 'undefined' && validvehi !== null && validvehi.dataId!="" && validvehi.dataId!="0") {
        //ignore
       this.detailMode= true;
    }
    else{
     // this.detailMode= true;
      this.toastrService.warning("Please Enter Valid  Vehicle No");          
      return;
    }

    var totalDslQty = 0;
    var issuedDslAmt = 0;
    var fastagAmount = 0;
    var expensesByComp = 0;
    var paidDriverAdvance = 0;
    var tripTotalFreight = 0;  
    var totalAdblueExp = 0;

    var deptDate = new Date(selectedDataValue.deptDate);
    var endDate = new Date(selectedDataValue.endDate);    
    var diff = Math.abs(deptDate.getTime() - endDate.getTime());
    var totalBhattaDays  = Math.ceil(diff / (1000 * 3600 * 24)); 

    this.filter.fromDate = selectedDataValue.deptDate;
    this.filter.toDate = selectedDataValue.endDate;
    this.filter.filterStr = selectedDataValue.vehicleMasterID.dataId;
    
    this.tripSheetService.getTripMasterInnerSearchList(this.filter).subscribe((res: Tripmastermodel) => {
      //this.tripsheetmodel = res;
      this.formDriverArray.clear();
      this.formRouteArray.clear();
      this.formDieselArray.clear();
      this.formAdblueArray.clear();
      this.formFasttagArray.clear();
      this.formCmpExpTypeArray.clear();
      
      for (let i = 0; i < res.driverList.length; i++) {
        this.formDriverArray.push(this.createDriverArray());
        this.formDriverArray.controls[i].get("pmtId")?.setValue(res.driverList[i].pmtId);
        this.formDriverArray.controls[i].get("pmtBranch")?.setValue(res.driverList[i].pmtBranch);
        this.formDriverArray.controls[i].get("pmtDate")?.setValue(this.commonService.formatDate(res.driverList[i].pmtDate));
        this.formDriverArray.controls[i].get("pmtType")?.setValue(res.driverList[i].pmtType);
        this.formDriverArray.controls[i].get("amountPaid")?.setValue(res.driverList[i].amountPaid);
        this.formDriverArray.controls[i].get("remarks")?.setValue(res.driverList[i].remarks);
        
        paidDriverAdvance = paidDriverAdvance + parseFloat(res.driverList[i].amountPaid);

        this.formDriverArray.controls[i].get("pmtBranch")?.disable();
        this.formDriverArray.controls[i].get("pmtDate")?.disable();
        this.formDriverArray.controls[i].get("pmtType")?.disable();
        this.formDriverArray.controls[i].get("amountPaid")?.disable();
        this.formDriverArray.controls[i].get("remarks")?.disable();
      }
      for (let i = 0; i < res.adblueList.length; i++) {
        this.formAdblueArray.push(this.createAdblueArray());
        this.formAdblueArray.controls[i].get("pmtId")?.setValue(res.adblueList[i].pmtId);
        this.formAdblueArray.controls[i].get("issueBranch")?.setValue(res.adblueList[i].issueBranch);
        this.formAdblueArray.controls[i].get("issueDate")?.setValue(this.commonService.formatDate(res.adblueList[i].issueDate));
        this.formAdblueArray.controls[i].get("issueParticulars")?.setValue(res.adblueList[i].issueParticulars);
        this.formAdblueArray.controls[i].get("adblueLtrs")?.setValue(res.adblueList[i].adblueLtrs);
        this.formAdblueArray.controls[i].get("adblueAmt")?.setValue(res.adblueList[i].adblueAmt);
        
        totalAdblueExp = totalAdblueExp + parseFloat(res.adblueList[i].adblueAmt);

        this.formAdblueArray.controls[i].get("issueBranch")?.disable();
        this.formAdblueArray.controls[i].get("issueDate")?.disable();
        this.formAdblueArray.controls[i].get("issueParticulars")?.disable();
        this.formAdblueArray.controls[i].get("adblueLtrs")?.disable();
        this.formAdblueArray.controls[i].get("adblueAmt")?.disable();
      }      
      for (let i = 0; i < res.routeList.length; i++) {
        this.formRouteArray.push(this.createRouteArray());
        this.formRouteArray.controls[i].get("refTbl")?.setValue(res.routeList[i].refTbl);
        this.formRouteArray.controls[i].get("loadId")?.setValue(res.routeList[i].loadId);
        this.formRouteArray.controls[i].get("loadBranch")?.setValue(res.routeList[i].loadBranch);
        this.formRouteArray.controls[i].get("loadDate")?.setValue(this.commonService.formatDate(res.routeList[i].loadDate));
        this.formRouteArray.controls[i].get("loadType")?.setValue(res.routeList[i].loadType);
        this.formRouteArray.controls[i].get("loadFor")?.setValue(res.routeList[i].loadFor);
        this.formRouteArray.controls[i].get("loadMemoNo")?.setValue(res.routeList[i].loadMemoNo);
        this.formRouteArray.controls[i].get("loadingFrom")?.setValue(res.routeList[i].loadingFrom);
        this.formRouteArray.controls[i].get("loadingTo")?.setValue(res.routeList[i].loadingTo);
        this.formRouteArray.controls[i].get("hireAmt")?.setValue(res.routeList[i].hireAmt);
        this.formRouteArray.controls[i].get("remarks")?.setValue(res.routeList[i].remarks);

        tripTotalFreight = tripTotalFreight + parseFloat(res.routeList[i].hireAmt);

        this.formRouteArray.controls[i].get("refTbl")?.disable();
        this.formRouteArray.controls[i].get("loadBranch")?.disable();
        this.formRouteArray.controls[i].get("loadDate")?.disable();
        this.formRouteArray.controls[i].get("loadType")?.disable();
        this.formRouteArray.controls[i].get("loadFor")?.disable();
        this.formRouteArray.controls[i].get("loadMemoNo")?.disable();
        this.formRouteArray.controls[i].get("loadingFrom")?.disable();
        this.formRouteArray.controls[i].get("consignorName")?.disable();
        this.formRouteArray.controls[i].get("loadingTo")?.disable();
        this.formRouteArray.controls[i].get("consigneeName")?.disable();
        this.formRouteArray.controls[i].get("loadWt")?.disable();
        this.formRouteArray.controls[i].get("hireAmt")?.disable();
        this.formRouteArray.controls[i].get("detenDays")?.disable();        
        this.formRouteArray.controls[i].get("remarks")?.disable();
      }
      if(this.dslStmt=="T"){
        this.formDieselArray.push(this.createDieselArray());
      }
      else{
        for (let i = 0; i < res.dieselList.length; i++) {
          this.formDieselArray.push(this.createDieselArray());
          this.formDieselArray.controls[i].get("detailID")?.setValue(res.dieselList[i].detailID);
          this.formDieselArray.controls[i].get("transDate")?.setValue(this.commonService.formatDate(res.dieselList[i].transDate));
          this.formDieselArray.controls[i].get("dslQty")?.setValue(res.dieselList[i].dslQty);
          this.formDieselArray.controls[i].get("dslRate")?.setValue(res.dieselList[i].dslRate);
          this.formDieselArray.controls[i].get("amount")?.setValue(res.dieselList[i].amount);
          this.formDieselArray.controls[i].get("remarks")?.setValue(res.dieselList[i].remarks);

          totalDslQty = totalDslQty + parseFloat(res.dieselList[i].dslQty);
          issuedDslAmt = issuedDslAmt + parseFloat(res.dieselList[i].amount);

          this.formDieselArray.controls[i].get("transDate")?.disable();
          this.formDieselArray.controls[i].get("dslQty")?.disable();
          this.formDieselArray.controls[i].get("dslRate")?.disable();
          this.formDieselArray.controls[i].get("amount")?.disable();
          this.formDieselArray.controls[i].get("remarks")?.disable();
        }
      }
      if(this.fstStmt=="T"){
        this.formFasttagArray.push(this.createFasttagArray());
      }
      else{
        for (let i = 0; i < res.fasttagList.length; i++) {
          this.formFasttagArray.push(this.createFasttagArray());
          this.formFasttagArray.controls[i].get("detailID")?.setValue(res.fasttagList[i].detailID);
          this.formFasttagArray.controls[i].get("transDate")?.setValue(this.commonService.formatDate(res.fasttagList[i].transDate));
          this.formFasttagArray.controls[i].get("ftAmount")?.setValue(res.fasttagList[i].ftAmount);
          this.formFasttagArray.controls[i].get("remarks")?.setValue(res.fasttagList[i].remarks);

          fastagAmount = fastagAmount + parseFloat(res.fasttagList[i].ftAmount);

          this.formFasttagArray.controls[i].get("transDate")?.disable();
          this.formFasttagArray.controls[i].get("ftAmount")?.disable();
          this.formFasttagArray.controls[i].get("remarks")?.disable();
        }
      }
      for (let i = 0; i < res.cmpExpList.length; i++) {
        this.formCmpExpTypeArray.push(this.createTripCmpExpArray());
        this.formCmpExpTypeArray.controls[i].get("enrouteExpId")?.setValue(res.cmpExpList[i].enrouteExpId);
        this.formCmpExpTypeArray.controls[i].get("expId")?.setValue(res.cmpExpList[i].expId);
        this.formCmpExpTypeArray.controls[i].get("expParticulars")?.setValue(res.cmpExpList[i].expParticulars);
        this.formCmpExpTypeArray.controls[i].get("expAmt")?.setValue(res.cmpExpList[i].expAmt);

        expensesByComp = expensesByComp + parseFloat(res.cmpExpList[i].expAmt);

        this.formCmpExpTypeArray.controls[i].get("expId")?.disable();
        this.formCmpExpTypeArray.controls[i].get("expParticulars")?.disable();
        this.formCmpExpTypeArray.controls[i].get("expAmt")?.disable();
      }
     
      var bhattaRate =selectedDataValue.bhattaRate == ""? 0: parseFloat(selectedDataValue.bhattaRate);
      var avgDslRate = 0;
      if(totalDslQty>0){        
        avgDslRate = issuedDslAmt / totalDslQty
      }

      this.formTripsheet.patchValue({
        issuedDslAmt: issuedDslAmt.toFixed(2), 
        fastagAmount: fastagAmount.toFixed(2), 
        avgDslRate: avgDslRate.toFixed(2), 
        expensesByComp: expensesByComp.toFixed(2),  
        // totalBhattaDays: totalBhattaDays,
        // bhattaAmt: (bhattaRate * totalBhattaDays).toFixed(2), 
        tripTotalFreight: tripTotalFreight.toFixed(2),
        paidDriverAdvance: paidDriverAdvance.toFixed(2),
        totalAdblueExp: totalAdblueExp.toFixed(2),
      });
      this.calcDieselAmt();
    }); 
  }

  getTripSheetInnerGridList(): void {
    this.requestmodel.strRequest= this.selectedTripSheetDetails.tripId;
    var tripTotalFreight = 0;
    this.tripSheetService.getTripMasterInnerGridList(this.requestmodel).subscribe((res: Tripmastermodel) => {
      //this.tripsheetmodel = res;
      this.formDriverArray.clear();
      this.formRouteArray.clear();
      this.formDieselArray.clear();
      this.formAdblueArray.clear();
      this.formFasttagArray.clear();
      this.formDrExpTypeArray.clear(); 
      this.formCmpExpTypeArray.clear(); 

      if((res.drExpList?res.drExpList.length:0)==0){
        this.formDrExpTypeArray.push(this.createTripDrExpArray());
      }
      if((res.cmpExpList?res.cmpExpList.length:0)==0){
        this.formCmpExpTypeArray.push(this.createTripCmpExpArray());
      }
      for (let i = 0; i < res.driverList.length; i++) {
        this.formDriverArray.push(this.createDriverArray());
        this.formDriverArray.controls[i].get("pmtId")?.setValue(res.driverList[i].pmtId);
        this.formDriverArray.controls[i].get("pmtBranch")?.setValue(res.driverList[i].pmtBranch);
        this.formDriverArray.controls[i].get("pmtDate")?.setValue(this.commonService.formatDate(res.driverList[i].pmtDate));
        this.formDriverArray.controls[i].get("pmtType")?.setValue(res.driverList[i].pmtType);
        this.formDriverArray.controls[i].get("amountPaid")?.setValue(res.driverList[i].amountPaid);
        this.formDriverArray.controls[i].get("remarks")?.setValue(res.driverList[i].remarks);        
        
        this.formDriverArray.controls[i].get("pmtBranch")?.disable();
        this.formDriverArray.controls[i].get("pmtDate")?.disable();
        this.formDriverArray.controls[i].get("pmtType")?.disable();
        this.formDriverArray.controls[i].get("amountPaid")?.disable();
        this.formDriverArray.controls[i].get("remarks")?.disable();
      }
      for (let i = 0; i < res.routeList.length; i++) {
        this.formRouteArray.push(this.createRouteArray());
        this.formRouteArray.controls[i].get("refTbl")?.setValue(res.routeList[i].refTbl);
        this.formRouteArray.controls[i].get("loadId")?.setValue(res.routeList[i].loadId);
        this.formRouteArray.controls[i].get("loadBranch")?.setValue(res.routeList[i].loadBranch);
        this.formRouteArray.controls[i].get("loadDate")?.setValue(this.commonService.formatDate(res.routeList[i].loadDate));
        this.formRouteArray.controls[i].get("loadType")?.setValue(res.routeList[i].loadType);
        this.formRouteArray.controls[i].get("loadFor")?.setValue(res.routeList[i].loadFor);
        this.formRouteArray.controls[i].get("loadMemoNo")?.setValue(res.routeList[i].loadMemoNo);
        this.formRouteArray.controls[i].get("loadingFrom")?.setValue(res.routeList[i].loadingFrom);
        this.formRouteArray.controls[i].get("loadingTo")?.setValue(res.routeList[i].loadingTo);
        this.formRouteArray.controls[i].get("hireAmt")?.setValue(res.routeList[i].hireAmt);
        this.formRouteArray.controls[i].get("amtLd")?.setValue(res.routeList[i].amtLd);
        this.formRouteArray.controls[i].get("amtUnLd")?.setValue(res.routeList[i].amtUnLd);        
        this.formRouteArray.controls[i].get("reportDate")?.setValue(this.commonService.formatDate(res.routeList[i].reportDate));
        this.formRouteArray.controls[i].get("unloadDate")?.setValue(this.commonService.formatDate(res.routeList[i].unloadDate));
        this.formRouteArray.controls[i].get("detenDays")?.setValue(res.routeList[i].detenDays);
        this.formRouteArray.controls[i].get("remarks")?.setValue(res.routeList[i].remarks);

        tripTotalFreight = tripTotalFreight + parseFloat(res.routeList[i].hireAmt);

        this.formRouteArray.controls[i].get("refTbl")?.disable();
        this.formRouteArray.controls[i].get("loadBranch")?.disable();
        this.formRouteArray.controls[i].get("loadDate")?.disable();
        this.formRouteArray.controls[i].get("loadType")?.disable();
        this.formRouteArray.controls[i].get("loadFor")?.disable();
        this.formRouteArray.controls[i].get("loadMemoNo")?.disable();
        this.formRouteArray.controls[i].get("loadingFrom")?.disable();
        this.formRouteArray.controls[i].get("consignorName")?.disable();
        this.formRouteArray.controls[i].get("loadingTo")?.disable();
        this.formRouteArray.controls[i].get("consigneeName")?.disable();
        this.formRouteArray.controls[i].get("loadWt")?.disable();
        this.formRouteArray.controls[i].get("hireAmt")?.disable();
        this.formRouteArray.controls[i].get("remarks")?.disable();
      }
      for (let i = 0; i < res.dieselList.length; i++) {
        this.formDieselArray.push(this.createDieselArray());
        this.formDieselArray.controls[i].get("detailID")?.setValue(res.dieselList[i].detailID);
        this.formDieselArray.controls[i].get("transDate")?.setValue(this.commonService.formatDate(res.dieselList[i].transDate));
        this.formDieselArray.controls[i].get("dslQty")?.setValue(res.dieselList[i].dslQty);
        this.formDieselArray.controls[i].get("dslRate")?.setValue(res.dieselList[i].dslRate);
        this.formDieselArray.controls[i].get("amount")?.setValue(res.dieselList[i].amount);
        this.formDieselArray.controls[i].get("remarks")?.setValue(res.dieselList[i].remarks);
        
        this.formDieselArray.controls[i].get("transDate")?.disable();
        this.formDieselArray.controls[i].get("dslQty")?.disable();
        this.formDieselArray.controls[i].get("dslRate")?.disable();
        this.formDieselArray.controls[i].get("amount")?.disable();
        this.formDieselArray.controls[i].get("remarks")?.disable();
      }
      for (let i = 0; i < res.adblueList.length; i++) {
        this.formAdblueArray.push(this.createAdblueArray());
        this.formAdblueArray.controls[i].get("pmtId")?.setValue(res.adblueList[i].pmtId);
        this.formAdblueArray.controls[i].get("issueBranch")?.setValue(res.adblueList[i].issueBranch);
        this.formAdblueArray.controls[i].get("issueDate")?.setValue(this.commonService.formatDate(res.adblueList[i].issueDate));
        this.formAdblueArray.controls[i].get("issueParticulars")?.setValue(res.adblueList[i].issueParticulars);
        this.formAdblueArray.controls[i].get("adblueLtrs")?.setValue(res.adblueList[i].adblueLtrs);
        this.formAdblueArray.controls[i].get("adblueAmt")?.setValue(res.adblueList[i].adblueAmt);

        this.formAdblueArray.controls[i].get("issueBranch")?.disable();
        this.formAdblueArray.controls[i].get("issueDate")?.disable();
        this.formAdblueArray.controls[i].get("issueParticulars")?.disable();
        this.formAdblueArray.controls[i].get("adblueLtrs")?.disable();
        this.formAdblueArray.controls[i].get("adblueAmt")?.disable();
      }      
      for (let i = 0; i < res.fasttagList.length; i++) {
        this.formFasttagArray.push(this.createFasttagArray());
        this.formFasttagArray.controls[i].get("detailID")?.setValue(res.fasttagList[i].detailID);
        this.formFasttagArray.controls[i].get("transDate")?.setValue(this.commonService.formatDate(res.fasttagList[i].transDate));
        this.formFasttagArray.controls[i].get("ftAmount")?.setValue(res.fasttagList[i].ftAmount);
        this.formFasttagArray.controls[i].get("remarks")?.setValue(res.fasttagList[i].remarks);

        this.formFasttagArray.controls[i].get("transDate")?.disable();
        this.formFasttagArray.controls[i].get("ftAmount")?.disable();
        this.formFasttagArray.controls[i].get("remarks")?.disable();
      }
      
      for (let i = 0; i < res.drExpList.length; i++) {
        this.formDrExpTypeArray.push(this.createTripDrExpArray());
        this.formDrExpTypeArray.controls[i].get("expId")?.setValue(res.drExpList[i].expId);
        this.formDrExpTypeArray.controls[i].get("expParticulars")?.setValue(res.drExpList[i].expParticulars);
        this.formDrExpTypeArray.controls[i].get("expAmt")?.setValue(res.drExpList[i].expAmt);

        this.formDrExpTypeArray.controls[i].get("expId")?.disable();
        this.formDrExpTypeArray.controls[i].get("expParticulars")?.disable();
        this.formDrExpTypeArray.controls[i].get("expAmt")?.disable();
      }
      for (let i = 0; i < res.cmpExpList.length; i++) {
        this.formCmpExpTypeArray.push(this.createTripCmpExpArray());
        this.formCmpExpTypeArray.controls[i].get("enrouteExpId")?.setValue(res.cmpExpList[i].enrouteExpId);
        this.formCmpExpTypeArray.controls[i].get("expId")?.setValue(res.cmpExpList[i].expId);
        this.formCmpExpTypeArray.controls[i].get("expParticulars")?.setValue(res.cmpExpList[i].expParticulars);
        this.formCmpExpTypeArray.controls[i].get("expAmt")?.setValue(res.cmpExpList[i].expAmt);

        this.formCmpExpTypeArray.controls[i].get("expId")?.disable();
        this.formCmpExpTypeArray.controls[i].get("expParticulars")?.disable();
        this.formCmpExpTypeArray.controls[i].get("expAmt")?.disable();
      }
       this.formTripsheet.patchValue({ 
        tripTotalFreight: tripTotalFreight.toFixed(2),
      });
      this.calcDieselAmt();
    });
  }

  calTotal(){
    var selectedDataValue = this.formTripsheet.getRawValue();  
    var recdFromDriver = selectedDataValue.recdFromDriver==''?0:parseFloat(selectedDataValue.recdFromDriver);
    var paidToDriver = selectedDataValue.paidToDriver==''?0:parseFloat(selectedDataValue.paidToDriver);
    if(recdFromDriver>0 && paidToDriver>0){
      this.toastrService.warning("Both Recd And Paid can not entered");
      this.formTripsheet.patchValue({
        recdFromDriver: "",
        paidToDriver: "",
      });  
      return;
    }
    
    // var bhattaRate = selectedDataValue.bhattaRate==''?0:parseFloat(selectedDataValue.bhattaRate);   
    // var totalBhattaDays = selectedDataValue.totalBhattaDays==''?0:parseFloat(selectedDataValue.totalBhattaDays);    
    // var bhattaAmt = (bhattaRate * totalBhattaDays);    
    var issuedDslAmt = selectedDataValue.issuedDslAmt==''?0:parseFloat(selectedDataValue.issuedDslAmt);
    var bhattaAmt = selectedDataValue.bhattaAmt==''?0:parseFloat(selectedDataValue.bhattaAmt);
    var opBalDriver = selectedDataValue.opBalDriver==''?0:parseFloat(selectedDataValue.opBalDriver);
    var paidDriverAdvance = selectedDataValue.paidDriverAdvance==''?0:parseFloat(selectedDataValue.paidDriverAdvance);
    var totalAdblueExp = selectedDataValue.totalAdblueExp==''?0:parseFloat(selectedDataValue.totalAdblueExp);
    var expensesByDriver = selectedDataValue.expensesByDriver==''?0:parseFloat(selectedDataValue.expensesByDriver);
    var onTimeIncentiveAmt = selectedDataValue.onTimeIncentiveAmt==''?0:parseFloat(selectedDataValue.onTimeIncentiveAmt);
    var multiDelIncentiveAmt = selectedDataValue.multiDelIncentiveAmt==''?0:parseFloat(selectedDataValue.multiDelIncentiveAmt);
    var penaltyChargedToDr = selectedDataValue.penaltyChargedToDr==''?0:parseFloat(selectedDataValue.penaltyChargedToDr);
    var dieselPassedAmt = selectedDataValue.dieselPassedAmt==''?0:parseFloat(selectedDataValue.dieselPassedAmt);
    var fastagAmount = selectedDataValue.fastagAmount==''?0:parseFloat(selectedDataValue.fastagAmount);
    var expensesByComp = selectedDataValue.expensesByComp==''?0:parseFloat(selectedDataValue.expensesByComp);
    var totalLoading = selectedDataValue.totalLoading ==''?0:parseFloat(selectedDataValue.totalLoading);
    var totalUnloading = selectedDataValue.totalUnloading ==''?0:parseFloat(selectedDataValue.totalUnloading);
   
    var totalDriverAc =  dieselPassedAmt + expensesByDriver + bhattaAmt 
                        + totalLoading + totalUnloading 
                      + onTimeIncentiveAmt + multiDelIncentiveAmt - penaltyChargedToDr;
    var tripBalance = totalDriverAc + opBalDriver - paidDriverAdvance - totalAdblueExp - issuedDslAmt;
    var netTripBalance = tripBalance + recdFromDriver - paidToDriver;
    var tripTotalExpenses = totalDriverAc + fastagAmount + expensesByComp; 

    this.formTripsheet.patchValue({
      bhattaAmt: bhattaAmt.toFixed(2),
      totalDriverAc: totalDriverAc.toFixed(2),
      tripBalance: tripBalance.toFixed(2),
      netTripBalance: netTripBalance.toFixed(2),
      tripTotalExpenses: tripTotalExpenses.toFixed(2),
    });  
  }

  calLoadingAmt(){    
    var totalLoading = 0, totalUnloading = 0;
    var selectedDataValue = this.formTripsheet.getRawValue();
    for (let i = 0; i < selectedDataValue.routeList.length; i++) {
      if(selectedDataValue.routeList[i].amtLd!=''){
        totalLoading = totalLoading + parseFloat(selectedDataValue.routeList[i].amtLd);
      }
      if(selectedDataValue.routeList[i].amtUnLd!=''){
        totalUnloading = totalUnloading + parseFloat(selectedDataValue.routeList[i].amtUnLd);
      }
    }
    this.formTripsheet.patchValue({
      totalLoading: totalLoading.toFixed(2),
      totalUnloading: totalUnloading.toFixed(2),
    });
    this.calTotal();
  }

  calDetentionDays(){    
    var selectedDataValue = this.formTripsheet.getRawValue();
    var detentionDays = 0;
    
    for (let i = 0; i < selectedDataValue.routeList.length; i++) {
      if(selectedDataValue.routeList[i].reportDate!="" && selectedDataValue.routeList[i].unloadDate!=""){
        var date1 = new Date(selectedDataValue.routeList[i].reportDate);
        var date2 = new Date(selectedDataValue.routeList[i].unloadDate);
        var Difference_In_Time = date2.getTime() - date1.getTime();       
        var Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
        if (!Number.isNaN(Difference_In_Days)) {
          detentionDays = detentionDays + Difference_In_Days;          
          this.formRouteArray.controls[i].get("detenDays")?.setValue(Difference_In_Days);
        }         
      }
    }
    this.formTripsheet.patchValue({
        detentionDays: detentionDays.toString(),
    });
  }
  

  changeTripClose(e:any){
    if(e.target.checked){
      this.formTripsheet.controls['tripCloseDt'].enable();
      this.formTripsheet.patchValue({
        tripCloseDt: this.loginDate,
      });  
    }
    else {
      this.formTripsheet.controls['tripCloseDt'].disable();
      this.formTripsheet.patchValue({
        tripCloseDt: "",
      });  
    }
  }
  
  addItem(index: number): void { 
    var selectedDataValue = this.formTripsheet.getRawValue();
    if (selectedDataValue.drExpList[index].expId != "" && 
      selectedDataValue.drExpList[index].expAmt != "" ) {
      this.formDrExpTypeArray.push(this.createTripDrExpArray());      
    } 
    else {
      this.toastrService.warning("Please select Required Fields ");
    }
  }
  
  removeItem(index: number){ 
    if (confirm("Are you sure, you want to delete this row?")) {
      this.formDrExpTypeArray.removeAt(index);
      this.onExpAmt();
    }
  }  
  addItemFasttag(index: number): void { 
    var selectedDataValue = this.formTripsheet.getRawValue();
    if (selectedDataValue.fasttagList[index].ftAmount != "") {
      this.formFasttagArray.push(this.createFasttagArray());      
    } 
    else {
      this.toastrService.warning("Please select Required Fields ");
    }
  }
  
  removeItemFasttag(index: number){ 
    if (confirm("Are you sure, you want to delete this row?")) {
      this.formFasttagArray.removeAt(index);
      this.onFastTagAmt();
    }
  }

  calcDieselAmt(){     
    var selectedval = this.formTripsheet.getRawValue();
    var avgDslRate = selectedval.avgDslRate ? parseFloat(selectedval.avgDslRate) : 0
    var ltsDslToBe = selectedval.ltsDslToBe ? parseFloat(selectedval.ltsDslToBe) : 0
    this.formTripsheet.patchValue({
      dieselPassedAmt:(ltsDslToBe*avgDslRate).toFixed(2),
    });
  }

  onKmrChange(){
    var totaldistanceTripKM = 0;
    var ltsDslToBe = 0;
  
    var selectedval = this.formTripsheet.getRawValue();
    var cKMR = selectedval.closingKMR ? parseFloat(selectedval.closingKMR) : 0
    var oKMR = selectedval.openingKMR ? parseFloat(selectedval.openingKMR) : 0
    
    totaldistanceTripKM = cKMR-oKMR;

    if(totaldistanceTripKM != 0){
      if(selectedval.definedMileage!=0){
        ltsDslToBe = totaldistanceTripKM/parseFloat(selectedval.definedMileage);
      }

      this.formTripsheet.patchValue({
        distanceTripKM : totaldistanceTripKM,
        ltsDslToBe:ltsDslToBe.toFixed(2),
      });
      this.calTotal();
    }
    else{
      this.formTripsheet.patchValue({
        closingKMR: "",
        distanceTripKM : "",
        ltsDslToBe:"",
      });
      
      this.toastrService.warning("Invalid Distance Trip KM");
      return;
    }    
  }  

  onExpAmt(){    
    var expensesByDriver = 0;
    var selectedDataValue = this.formTripsheet.getRawValue();
    for (let i = 0; i < selectedDataValue.drExpList.length; i++) {
      if(selectedDataValue.drExpList[i].expId!=''){
        expensesByDriver = expensesByDriver + parseFloat(selectedDataValue.drExpList[i].expAmt);
      }
    }
    this.formTripsheet.patchValue({
      expensesByDriver: expensesByDriver.toFixed(2),
    });
    this.calTotal();
  }
  
  onFastTagAmt(){    
    var fastagAmount = 0;
    var selectedDataValue = this.formTripsheet.getRawValue();
    for (let i = 0; i < selectedDataValue.fasttagList.length; i++) {
      if(selectedDataValue.fasttagList[i].ftAmount!=''){
        fastagAmount = fastagAmount + parseFloat(selectedDataValue.fasttagList[i].ftAmount);
      }
    }
    this.formTripsheet.patchValue({
      fastagAmount: fastagAmount.toFixed(2),
    });
    this.calTotal();
  }
    
  deleteTripsheetForm(): void {
    this.requestmodel.strRequest =this.selectedTripSheetDetails.tripId;;
    this.requestmodel.strRequest1 = this.loggedInUserID;
    if (confirm("Are you sure, you want to delete this?")) {
      this.tripSheetService.tripMasterDetailsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (this.responseDetails.status) {
          this.toastrService.success(this.responseDetails.message);
          this.formTripsheet.reset();
          this.route.navigate(['/tripsheetgsafe']);
        }
        else {
          this.toastrService.warning(this.responseDetails.message);
        }
      });
    }
  }  

  exit(): void {    
    this.route.navigate(['/tripsheetgsafe']);
  }

  //Submit user form details //
  submitTripSheetForm(): void {
    this.formSubmitted = true;
    if (this.formTripsheet.invalid) {
      this.toastrService.warning("Please Enter Mandatory Fields"); 
      const controls = this.formTripsheet.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toastrService.warning(name + " Fields is Invalid");   
        }
      } 
      return;
    }
    
    var selectedDataValue = this.formTripsheet.getRawValue();
    // const d3 = this.minDate?Date.parse(this.minDate):0;
    // const d2 = this.maxDate?Date.parse(this.maxDate):0;
    // const d4 = selectedDataValue.stmtDate?Date.parse(selectedDataValue.stmtDate):0;
    // if (d3>d4 || d2<d4 ) {
    //   this.formTripsheet.patchValue({
    //     stmtDate: ''
    //   });
    //   this.toastrService.warning("Invalid Stmt Date");
    //   return
    // }

    let d3 = new Date(this.minDate);
    let d2 = new Date(this.maxDate);
    let d4 = new Date(selectedDataValue.stmtDate);
    if (d3>d4 || d2<d4 ) {
      this.formTripsheet.patchValue({
        stmtDate: ''
      });
      this.toastrService.warning("Invalid Stmt Date");
      return
    }

    // if (selectedDataValue.netTripBalance=="") {
    //   this.toastrService.warning(" Net Trip balance is Invalid");   
    //   return;
    // }
    // if (selectedDataValue.tripTotalExpenses=="") {
    //   this.toastrService.warning(" Total Trip Expenses is Invalid");   
    //   return;
    // }
    var validdriver = this.driverLists.find(e => e.dataId == selectedDataValue.driverMasterID.dataId) 
    if (typeof validdriver !== 'undefined' && validdriver !== null && validdriver.dataId!="" && validdriver.dataId!="0") {
        //ignore
    }
    else{
      this.toastrService.warning("Please Enter Valid  Driver Name");          
      return;
    }
    var validvehi = this.vehicleList.find(e => e.dataId == selectedDataValue.vehicleMasterID.dataId) 
    if (typeof validvehi !== 'undefined' && validvehi !== null && validvehi.dataId!="" && validvehi.dataId!="0") {
        //ignore
    }
    else{
      this.toastrService.warning("Please Enter Valid  Vehicle No");          
      return;
    }
    var recdFromDriver = selectedDataValue.recdFromDriver==''?0:parseFloat(selectedDataValue.recdFromDriver);
    var paidToDriver = selectedDataValue.paidToDriver==''?0:parseFloat(selectedDataValue.paidToDriver);
    if(recdFromDriver>0 && paidToDriver>0){
      this.toastrService.warning("Both Recd And Paid can not entered");
      return;
    }

    this.tripsheetmodel.tripId = this.selectedTripSheetDetails.tripId ;
    this.tripsheetmodel.tripBranch = selectedDataValue.tripBranch;
    this.tripsheetmodel.tripNo = selectedDataValue.tripNo;
    this.tripsheetmodel.vehicleMasterID = selectedDataValue.vehicleMasterID.dataId;
    this.tripsheetmodel.deptDate = selectedDataValue.deptDate;
    this.tripsheetmodel.endDate = selectedDataValue.endDate;
    this.tripsheetmodel.stmtDate = selectedDataValue.stmtDate;
    this.tripsheetmodel.tripStatus = selectedDataValue.tripStatus?"Y":"N";
    this.tripsheetmodel.tripType = selectedDataValue.tripType;
    this.tripsheetmodel.driverMasterID = selectedDataValue.driverMasterID.dataId;
    this.tripsheetmodel.definedMileage = selectedDataValue.definedMileage.toString();
    this.tripsheetmodel.closingKMR = selectedDataValue.closingKMR.toString();
    this.tripsheetmodel.openingKMR= selectedDataValue.openingKMR.toString();
    this.tripsheetmodel.distanceTripKM= selectedDataValue.distanceTripKM.toString();
    this.tripsheetmodel.ltsDslToBe= selectedDataValue.ltsDslToBe.toString();
    this.tripsheetmodel.avgDslRate= selectedDataValue.avgDslRate.toString();
    this.tripsheetmodel.issuedDslAmt= selectedDataValue.issuedDslAmt.toString();
    this.tripsheetmodel.dieselPassedAmt= selectedDataValue.dieselPassedAmt.toString();
    this.tripsheetmodel.opBalDriver= selectedDataValue.opBalDriver.toString();
    this.tripsheetmodel.paidDriverAdvance= selectedDataValue.paidDriverAdvance.toString();
    this.tripsheetmodel.totalAdblueExp= selectedDataValue.totalAdblueExp.toString();
    this.tripsheetmodel.expensesByDriver= selectedDataValue.expensesByDriver.toString();
    this.tripsheetmodel.bhattaAmt= selectedDataValue.bhattaAmt.toString();
    this.tripsheetmodel.totalLoading= selectedDataValue.totalLoading.toString();
    this.tripsheetmodel.totalUnloading= selectedDataValue.totalUnloading.toString();
    this.tripsheetmodel.onTimeIncentiveAmt = selectedDataValue.onTimeIncentiveAmt.toString();
    this.tripsheetmodel.multiDelIncentiveAmt = selectedDataValue.multiDelIncentiveAmt.toString();
    this.tripsheetmodel.penaltyChargedToDr = selectedDataValue.penaltyChargedToDr.toString();
    this.tripsheetmodel.penaltyRemarks = selectedDataValue.penaltyRemarks.toString().toUpperCase();
    this.tripsheetmodel.totalDriverAc =  selectedDataValue.totalDriverAc.toString();
    this.tripsheetmodel.tripBalance = selectedDataValue.tripBalance.toString();
    this.tripsheetmodel.recdFromDriver = selectedDataValue.recdFromDriver.toString();
    this.tripsheetmodel.paidToDriver = selectedDataValue.paidToDriver.toString();
    this.tripsheetmodel.netTripBalance= selectedDataValue.netTripBalance.toString();
    this.tripsheetmodel.fastagAmount= selectedDataValue.fastagAmount.toString();
    this.tripsheetmodel.expensesByComp= selectedDataValue.expensesByComp.toString();
    this.tripsheetmodel.tripTotalFreight= selectedDataValue.tripTotalFreight.toString();
    this.tripsheetmodel.tripTotalExpenses= selectedDataValue.tripTotalExpenses.toString();
    this.tripsheetmodel.tripCloseDt= selectedDataValue.tripCloseDt;
    this.tripsheetmodel.tripLinkYN = selectedDataValue.tripLinkYN?"Y":"N";
    this.tripsheetmodel.detentionDays= selectedDataValue.detentionDays.toString();
    this.tripsheetmodel.remarks= selectedDataValue.remarks.toString().toUpperCase();
    this.tripsheetmodel.yearId = this.year;
    this.tripsheetmodel.loggedInUser = this.loggedInUserID;

    this.tripsheetmodel.driverList = [];
    this.tripsheetmodel.routeList = [];
    this.tripsheetmodel.dieselList = [];
    this.tripsheetmodel.adblueList = [];
    this.tripsheetmodel.fasttagList = [];
    this.tripsheetmodel.drExpList = [];
    this.tripsheetmodel.cmpExpList = [];

    for (let i = 0; i < selectedDataValue.driverList.length; i++) {
      if(selectedDataValue.driverList[i].pmtId!=''){
        this.tripsheetmodel.driverList.push({
          'pmtId': selectedDataValue.driverList[i].pmtId,
          'pmtBranch':  selectedDataValue.driverList[i].pmtBranch,
          'pmtDate':  selectedDataValue.driverList[i].pmtDate,
          'transType':  selectedDataValue.driverList[i].transType,
          'amountPaid':  selectedDataValue.driverList[i].amountPaid.toString(),
          'remarks':  selectedDataValue.driverList[i].remarks.toString().toUpperCase(),
          'pmtType': selectedDataValue.driverList[i].pmtType.toString(),
        })
      }
    }

    for (let i = 0; i < selectedDataValue.adblueList.length; i++) {
      if(selectedDataValue.adblueList[i].pmtId!=''){
        this.tripsheetmodel.adblueList.push({
          'tripId':"",
          'pmtId': selectedDataValue.adblueList[i].pmtId,
          'issueBranch':  selectedDataValue.adblueList[i].issueBranch,
          'issueDate':  selectedDataValue.adblueList[i].issueDate,
          'issueParticulars':  selectedDataValue.adblueList[i].issueParticulars.toString().toUpperCase(),
          'adblueLtrs':  selectedDataValue.adblueList[i].adblueLtrs.toString(),
          'adblueAmt':  selectedDataValue.adblueList[i].adblueAmt.toString(),
        })
      }
    }
    
    for (let i = 0; i < selectedDataValue.routeList.length; i++) {
      if(selectedDataValue.routeList[i].loadId!=''){
        var loadingfrom= this.locationList.find(e => e.dataName == selectedDataValue.routeList[i].loadingFrom) 
        var loadingto= this.locationList.find(e => e.dataName == selectedDataValue.routeList[i].loadingTo) 
        this.tripsheetmodel.routeList.push({
          'refTbl': selectedDataValue.routeList[i].refTbl,
          'loadId': selectedDataValue.routeList[i].loadId,
          'loadBranch': selectedDataValue.routeList[i].loadBranch,
          'loadDate':  selectedDataValue.routeList[i].loadDate,
          'loadType':  selectedDataValue.routeList[i].loadType,
          'loadFor': selectedDataValue.routeList[i].loadFor,
          'loadMemoNo':  selectedDataValue.routeList[i].loadMemoNo.toString(),
          'loadingFrom': loadingfrom?loadingfrom.dataId:"" ,
          'consignorName':  '',
          'loadingTo':  loadingto?loadingto.dataId:"" ,
          'consigneeName':  '',
          'loadWt':  '',
          'unloadWt':  '',
          'extDetention':'',
          'hireAmt':  selectedDataValue.routeList[i].hireAmt.toString(),
          'amtLd': selectedDataValue.routeList[i].amtLd.toString(),
          'amtUnLd':selectedDataValue.routeList[i].amtUnLd.toString(),
          'reportDate':  selectedDataValue.routeList[i].reportDate,
          'unloadDate':  selectedDataValue.routeList[i].unloadDate,
          'detenDays':  selectedDataValue.routeList[i].detenDays.toString(),
          'remarks':  selectedDataValue.routeList[i].remarks.toString().toUpperCase(),
        })
      }
    }

    for (let i = 0; i < selectedDataValue.dieselList.length; i++) {
      if(selectedDataValue.dieselList[i].detailID!=''){
        this.tripsheetmodel.dieselList.push({
          'detailID': selectedDataValue.dieselList[i].detailID,
          'transDate': selectedDataValue.dieselList[i].transDate,
          'dslQty':  selectedDataValue.dieselList[i].dslQty.toString(),
          'dslRate':  selectedDataValue.dieselList[i].dslRate.toString(),
          'amount':  selectedDataValue.dieselList[i].amount.toString(),
          'remarks': selectedDataValue.dieselList[i].remarks.toString().toUpperCase(),
        })
      }
    }
    
    for (let i = 0; i < selectedDataValue.fasttagList.length; i++) {
      if(selectedDataValue.fasttagList[i].ftAmount!=''){
        this.tripsheetmodel.fasttagList.push({
          'detailID': selectedDataValue.fasttagList[i].detailID,
          'transDate': selectedDataValue.fasttagList[i].transDate,
          'ftAmount':  selectedDataValue.fasttagList[i].ftAmount.toString(),
          'remarks': selectedDataValue.fasttagList[i].remarks.toString().toUpperCase(),
        })
      }
    }
    
    for (let i = 0; i < selectedDataValue.drExpList.length; i++) {
      if(selectedDataValue.drExpList[i].expId!=''){
        this.tripsheetmodel.drExpList.push({
          'expId': selectedDataValue.drExpList[i].expId,
          'expParticulars':  selectedDataValue.drExpList[i].expParticulars.toString().toUpperCase(),
          'expAmt':  selectedDataValue.drExpList[i].expAmt.toString(),
         })
      }
    }

    for (let i = 0; i < selectedDataValue.cmpExpList.length; i++) {
      if(selectedDataValue.cmpExpList[i].enrouteExpId!=''){
        this.tripsheetmodel.cmpExpList.push({
          'enrouteExpId': selectedDataValue.cmpExpList[i].enrouteExpId,
          'expId': selectedDataValue.cmpExpList[i].expId,
          'expParticulars':  selectedDataValue.cmpExpList[i].expParticulars.toString().toUpperCase(),
          'expAmt':  selectedDataValue.cmpExpList[i].expAmt.toString(),
         })
      }
    }

    this.tripSheetService.tripMasterGsafeSubmitted(this.tripsheetmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success("Saved succsessfully");
        this.formTripsheet.reset();
        this.route.navigate(['/tripsheetgsafe']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }   
    });
  }

}

