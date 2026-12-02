import { Component, ViewChild } from '@angular/core';
import { FormArray,FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { Tdspayableentrymodel } from 'src/app/models/tdspayableentrymodel';
import { TdspayableentryService } from 'src/app/services/tdspayableentry.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { ToastrService } from 'ngx-toastr';
import { Constants } from 'src/app/common/constants';
import { SharedService } from 'src/app/services/shared.service';

@Component({
  selector: 'app-tdsentryadd',
  templateUrl: './tdsentryadd.component.html',
  styleUrls: ['./tdsentryadd.component.css']
})
export class TdsentryaddComponent {
  loggedInUserID: string = '';
  formUser!: FormGroup;
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  createdBy : string = "";
  modifiedBy: string = "";
  editMode= false;
  userSubmitted = false;
  keywordLocation = 'dataName';
  responseDetails = new Responsemodel();
  tdsSectionList: Dropdownmodel[] = [];
  tdsLedgerAcList: Dropdownmodel[] = [];
  tdsOnAccountList: Dropdownmodel[] = [];
  branchList: Dropdownmodel[] = [];
  tdspayableentrymodel = new Tdspayableentrymodel();
  seriesDoc: string = "";

  @ViewChild('attachmentInput', {
    static: true
  }) attachmentInput: any;

  selectedTdspayableentryDetail = new Tdspayableentrymodel();

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private Tdspayableentry: Tdspayableentrymodel, 
    private tdspayableentryService: TdspayableentryService, 
    private sharedService : SharedService,
    private commonService: CommonService,private toastrService: ToastrService,
    private requestmodel:Requestmodel) {
    this.Tdspayableentry = new Tdspayableentrymodel();
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "TDS Payable Entry");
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
    if (this.loggedInUserID) {
      console.log(this.loggedInUserID);
    }
    else {
      this.route.navigate(['/']);
    }
    var userData = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData !== 'undefined' && userData !== null && userData !== '') {
      this.branch = userData;
    }
    else {
      this.route.navigate(['/']);
    }

    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }
      
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();

    this.getBranchList();
    this.getTdsSectionList();
    this.gettdsLedgerAcList(); 
    this.gettdsOnAccountList();

    this.selectedTdspayableentryDetail = this.tdspayableentryService.getTdspayableentryDetails();
    this.formUser = this.formBuilder.group({
      branchCode : new FormControl(this.branch,[Validators.required]),
      dedDate : new FormControl(this.loginDate,[Validators.required]),
      tdsSection : new FormControl('',[Validators.required]),
      tdsLedgerAc : new FormControl('',[Validators.required]),
      totalGrossAmt : new FormControl('',[Validators.required]),
      totalTdsAmt : new FormControl('',[Validators.required]),
      arrayList: this.formBuilder.array([this.createIntialArray()]),
    }); 

    this.formArray.controls[0].get("tdsAmt")?.disable(); 

    this.formUser.controls["totalGrossAmt"].disable();
    this.formUser.controls["totalTdsAmt"].disable();

    if (this.selectedTdspayableentryDetail.masterId  != '') {      
      setTimeout(() => {
        this.formUser.patchValue(this.selectedTdspayableentryDetail);
        this.formUser.patchValue({
          dedDate: this.commonService.formatDate(this.selectedTdspayableentryDetail.dedDate),
          tdsLedgerAc: this.tdsLedgerAcList.find(e => e.dataId == this.selectedTdspayableentryDetail.tdsLedgerAc),
        })  
        if(this.selectedTdspayableentryDetail.ftmidJV!=""){
          this.getFinDocDetails(this.selectedTdspayableentryDetail.ftmidJV);  
        }           
        this.formUser.controls["branchCode"].disable();
        this.formUser.controls["dedDate"].disable();
      
        this.getTdspayableentryInnerGridList();
        this.editMode =true;
        this.createdBy = this.selectedTdspayableentryDetail.createdBy + " " + this.selectedTdspayableentryDetail.createdDate;
        this.modifiedBy = this.selectedTdspayableentryDetail.modifiedBy + " " + this.selectedTdspayableentryDetail.modifiedDate;
      }, 2000);  
    }
  }

  get f() { return this.formUser.controls; }

  get formArray() {
    return this.formUser.get("arrayList") as FormArray;    
  }
  
  createIntialArray() {
    return this.formBuilder.group({
      tdsOnAccountOf : [''],
      remarks : [''],
      grossAmt : [''],
      dedPct : [''],
      tdsAmt : [''],      
    });
  }

  getFinDocDetails(finId: string){
    this.requestmodel.strRequest=finId;
    this.commonService.getFinDocDetails(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.seriesDoc = res.message;
      } 
      else{
        this.seriesDoc = '';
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

  startWithFilter = function (List: Dropdownmodel[], query: string): any[] {
    return List.filter(x => x.dataName.toLowerCase().includes(query.toLowerCase()));
  };

  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }   

  getTdsSectionList(): void {
    this.tdspayableentryService.getTdsSectionList().subscribe((res) => {
      this.tdsSectionList = res;
    });
  }    
  gettdsLedgerAcList(): void {
    this.requestmodel.strRequest = 'EL'
    this.commonService.getAccountList(this.requestmodel).subscribe((res) => {
      this.tdsLedgerAcList = res;
    });
  }     
  gettdsOnAccountList(): void {
    this.requestmodel.strRequest = 'LL'
    this.commonService.getAccountList(this.requestmodel).subscribe((res) => {
      this.tdsOnAccountList = res;
    });
  }   

  getTdspayableentryInnerGridList(): void {
    this.requestmodel.strRequest = this.selectedTdspayableentryDetail.masterId; 
    this.tdspayableentryService.getTdspayableentryInnerGridList(this.requestmodel).subscribe((res) => {
      this.formArray.clear();
      this.tdspayableentrymodel = res;
      for (let i = 0; i < res.tdsPayableEntryDtlList.length; i++) {
        this.formArray.push(this.createIntialArray());
        this.formArray.controls[i].get("tdsOnAccountOf")?.setValue(this.tdsOnAccountList.find(e => e.dataId == res.tdsPayableEntryDtlList[i].tdsOnAccountOf));  
        this.formArray.controls[i].get("remarks")?.setValue(res.tdsPayableEntryDtlList[i].remarks);  
        this.formArray.controls[i].get("grossAmt")?.setValue(res.tdsPayableEntryDtlList[i].grossAmt);    
        this.formArray.controls[i].get("dedPct")?.setValue(res.tdsPayableEntryDtlList[i].dedPct);   
        this.formArray.controls[i].get("tdsAmt")?.setValue(res.tdsPayableEntryDtlList[i].tdsAmt); 
      
        this.formArray.controls[i].get("tdsAmt")?.disable(); 
      }     
    });
  }
  calTot(){
    var selectedDataValue = this.formUser.getRawValue();
    var grossAmt = 0, totalGrossAmt = 0;
    var dedPct = 0;
    var tdsAmt = 0, totalTdsAmt = 0;
    for (let i = 0; i < selectedDataValue.arrayList.length; i++) { 
      grossAmt = 0;
      dedPct = 0;
      if(selectedDataValue.arrayList[i].grossAmt != ""){
        grossAmt = parseFloat(selectedDataValue.arrayList[i].grossAmt);
      }
      if(selectedDataValue.arrayList[i].dedPct != ""){
        dedPct = parseFloat(selectedDataValue.arrayList[i].dedPct);
      }
      tdsAmt = grossAmt * dedPct/100;
      this.formArray.controls[i].get("tdsAmt")?.setValue(tdsAmt);
      totalGrossAmt = totalGrossAmt + grossAmt;
      totalTdsAmt = totalTdsAmt + tdsAmt;
    }
    this.formUser.patchValue({
      totalGrossAmt: totalGrossAmt,
      totalTdsAmt: totalTdsAmt,
    });
  }

  addItem(i: number): void {    
    var selectedDate = this.formUser.getRawValue();
    var arr = selectedDate.arrayList;
    if (arr[i].tdsOnAccountOf.dataId && arr[i].tdsAmt!="" && (parseFloat(arr[i].tdsAmt)>0)) {
      this.formArray.push(this.createIntialArray());      
      this.formArray.controls[i+1].get("tdsAmt")?.disable();
    } 
    else {
      this.toastrService.warning("Please Enter Details");
    }
  }

  removeItem(index: number){ 
    if (confirm("Are you sure, you want to delete this row?")) {
      this.formArray.removeAt(index);  
      this.calTot();
    }
  }  

  TdspayableentryDelete(): void {
    if(this.selectedTdspayableentryDetail.masterId  != '' ){
      this.requestmodel.strRequest = this.selectedTdspayableentryDetail.masterId ;
      this.requestmodel.strRequest1 = this.loggedInUserID;
      if (confirm("Are you sure, you want to delete this?")) {
            this.tdspayableentryService.tdspayableentryDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if (this.responseDetails.status) {
              this.toastrService.success(this.responseDetails.message);
              this.formUser.reset();
              this.route.navigate(['/tdsentry']);
            }
            else {
              this.toastrService.warning(this.responseDetails.message);
            }
        });
      }
    }
  }
    
  exit(): void {
    this.route.navigate(['/tdsentry']);
  }  

  TdspayableentrySubmitted(): void {
    if (this.formUser.invalid) {
      this.toastrService.warning("Please Enter Mandatory Fields ");   
      const controls = this.formUser.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toastrService.warning(name + "Fields is Invalid");   
        }
      }
      return;
    }

    var selectedDataValue = this.formUser.getRawValue();

    if (selectedDataValue.tdsLedgerAc.dataId) {
      //ignore
    }
    else{
      this.toastrService.warning(" Invalid TDS Ledger Ac");
      return;
    }
    
    let d3 = new Date(this.minDate);
    let d2 = new Date(this.maxDate);
    let d4 = new Date(selectedDataValue.dedDate);
    if (d3>d4 || d2<d4 ) {
      this.formUser.patchValue({
        dedDate: ''
      });
      this.toastrService.warning("Ded Date should be with in Fin Year");
      return;
    }

    this.Tdspayableentry.masterId = this.selectedTdspayableentryDetail.masterId ;
    this.Tdspayableentry.branchCode = selectedDataValue.branchCode;
    this.Tdspayableentry.dedDate = selectedDataValue.dedDate;
    this.Tdspayableentry.tdsSection= selectedDataValue.tdsSection;
    this.Tdspayableentry.tdsLedgerAc= selectedDataValue.tdsLedgerAc?selectedDataValue.tdsLedgerAc.dataId:'';
    this.Tdspayableentry.totalGrossAmt= selectedDataValue.totalGrossAmt.toString();
    this.Tdspayableentry.totalTdsAmt= selectedDataValue.totalTdsAmt.toString();
    this.Tdspayableentry.yearId= this.year;
    this.Tdspayableentry.loggedInUser=  this.loggedInUserID;

    this.Tdspayableentry.tdsPayableEntryDtlList = [];

    if(selectedDataValue.totalTdsAmt=="" || parseFloat(selectedDataValue.totalTdsAmt)==0 ){
      this.toastrService.warning("Total TDS Amount should not be zero");
      return;
    }
      
    for (let i = 0; i < selectedDataValue.arrayList.length; i++) {
      if (selectedDataValue.arrayList[i].tdsOnAccountOf.dataId){
        this.Tdspayableentry.tdsPayableEntryDtlList.push({
          'masterId': "",
          'tdsOnAccountOf': selectedDataValue.arrayList[i].tdsOnAccountOf.dataId,
          'remarks': selectedDataValue.arrayList[i].remarks.toString().toUpperCase(),
          'grossAmt': selectedDataValue.arrayList[i].grossAmt.toString(),
          'dedPct': selectedDataValue.arrayList[i].dedPct.toString(),
          'tdsAmt': selectedDataValue.arrayList[i].tdsAmt.toString(),        
        }) 
      } 
      else{
        this.toastrService.warning("Invalid TDS On Account Of Details");
        return;
      }
    } 
    
    if(this.Tdspayableentry.tdsPayableEntryDtlList.length==0){
      this.toastrService.warning("Please enter atleast one Record in Details");
      return;
    } 

    this.tdspayableentryService.tdspayableentrySubmitted(this.Tdspayableentry).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        this.route.navigate(['/tdsentry']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }      
    });
  }  
} 


