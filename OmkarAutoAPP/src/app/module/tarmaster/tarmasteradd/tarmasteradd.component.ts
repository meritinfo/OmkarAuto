
import { Component, ViewChild } from '@angular/core';
import { FormArray,FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { Tarmasterlistmodel } from 'src/app/models/tarmasterlistmodel';
import { TarMasterModel } from 'src/app/models/tarmastermodel';
import { TarMasterService } from 'src/app/services/tarmaster.service';
import { DataTableDirective } from 'angular-datatables';
import { CommonService } from 'src/app/services/common.service';

import { Requestmodel } from 'src/app/models/requestmodel';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-tarmasteradd',
  templateUrl: './tarmasteradd.component.html',
  styleUrls: ['./tarmasteradd.component.css']
})
export class TarmasteraddComponent {
  loggedInUserID: string = '';
  formUser!: FormGroup;
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  challanId:string = '';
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
  stateList: Dropdownmodel[] = [];
  branchList: Dropdownmodel[] = [];
  yearList: Dropdownmodel[] = [];
  locationList: Dropdownmodel[] = [];
  selectedGdmMasterDetail = new TarMasterModel();
  
  
  constructor(private route: Router, private formBuilder: FormBuilder, 
    private tarmastermodel: TarMasterModel, 
    private tarMasterService: TarMasterService, 
    private commonService: CommonService,private toastrService: ToastrService,
    private requestmodel:Requestmodel) {
    this.tarmastermodel = new TarMasterModel();
  }
  
  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Truck Arrival Entry");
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
    
    this.fromDate = this.minDate ;

    this.selectedGdmMasterDetail = this.tarMasterService.getTarMasterDetails();
    this.formUser = this.formBuilder.group({
      tarBranch : new FormControl(this.branch,[Validators.required]),
      //slNo : new FormControl('',),
      tarNo : new FormControl('',[Validators.required]),
      tarDateTime : new FormControl(this.loginDate,[Validators.required]),
      //cancelYN : new FormControl('N'),
      challanYear : new FormControl('',[Validators.required]),
      //challanBranch : new FormControl('',[Validators.required]),
      challanNo : new FormControl('',[Validators.required]),
      truckNo : new FormControl('',),
      totalLoadPkgs : new FormControl('',),
      totalRecdPkgs : new FormControl('',),
      totalShortPkgs : new FormControl('',),
      totalExcessPkgs : new FormControl('',),
      remarks : new FormControl('',),
      arrayList: this.formBuilder.array([this.createTarArray()]),
    }); 
    this.getYearList();
    this.getBranchList();  
    this.getTarNo();

    this.formUser.controls["tarBranch"].disable(); 
    this.formUser.controls["truckNo"].disable(); 
    this.formUser.controls["totalShortPkgs"].disable(); 
    this.formUser.controls["totalLoadPkgs"].disable(); 
    this.formUser.controls["totalRecdPkgs"].disable(); 
    this.formUser.controls["totalExcessPkgs"].disable(); 

    this.formTyreArray.controls[0].get("gcNoteNo")?.disable();
    this.formTyreArray.controls[0].get("loadPkgs")?.disable(); 
    this.formTyreArray.controls[0].get("loadWt")?.disable(); 
    this.formTyreArray.controls[0].get("shortPkgs")?.disable();
    this.formTyreArray.controls[0].get("shortWt")?.disable();
    this.formTyreArray.controls[0].get("excessPkgs")?.disable(); 
    this.formTyreArray.controls[0].get("excessWt")?.disable();    
    
    if (this.selectedGdmMasterDetail.tarMasterID  != '') {
      setTimeout(() => {    
        this.formUser.patchValue(this.selectedGdmMasterDetail);
        this.formUser.patchValue({
          tarDateTime: this.commonService.formatDate(this.selectedGdmMasterDetail.tarDateTime),
        }) 
        
        this.formUser.controls['tarNo'].disable();   
        this.formUser.controls['challanYear'].disable();   
        this.formUser.controls['challanNo'].disable();     
        
        this.getTarMasterInnerGridList();
        this.editMode =true;
       // this.createdBy = this.selectedSparesPurchaseMasterDetail.createdBy + " " + this.selectedSparesPurchaseMasterDetail.createdDate;
       // this.modifiedBy = this.selectedSparesPurchaseMasterDetail.modifiedBy + " " + this.selectedSparesPurchaseMasterDetail.modifiedDate;
      }, 2000);  
    }
  }

  get f() { return this.formUser.controls; }
  get formTyreArray() {
    return this.formUser.get("arrayList") as FormArray;    
  }
  
  createTarArray() {
    return this.formBuilder.group({
      gdmHsMasterID: [''],
      consignmentID: [''],
      loadPkgs: [''],
      loadWt: [''],
      recdPkgs: [''],
      recdWt: [''],
      shortPkgs: [''],
      shortWt: [''],
      excessPkgs: [''],
      excessWt: [''],
      arrivalStatus: [''],
      dtlRemarks: [''],
      gcNoteNo: [''],
    });
  }
  
  getTarNo(): void {
    var selectedData = this.formUser.getRawValue();
     
    this.requestmodel.strRequest = "TAR"
    this.requestmodel.strRequest1 = selectedData.tarBranch;
    this.requestmodel.strRequest2 = this.year;
    this.requestmodel.strRequest3 = "";

    this.commonService.getDocAutoGenNo(this.requestmodel).subscribe((res: Responsemodel) => {
      if (res.status) {
        this.formUser.patchValue({
          tarNo: res.message
        });
      }
    });
  }  

  getTarMasterInnerGridList(): void {
    this.requestmodel.strRequest = this.selectedGdmMasterDetail.tarMasterID; 
    this.tarMasterService.getTarMasterInnerGridList(this.requestmodel).subscribe((res) => {
      this.formTyreArray.clear();
      this.tarmastermodel= res;
      if(res.tarMasterListData.length!=0){
        this.challanId = res.tarMasterListData[0].challanId;    
      }
      for (var i = 0; i < res.tarMasterListData.length; i++) {
        this.formTyreArray.push(this.createTarArray());
        this.formTyreArray.controls[i].get("gdmHsMasterID")?.setValue(res.tarMasterListData[i].gdmHsMasterID);
        this.formTyreArray.controls[i].get("consignmentID")?.setValue(res.tarMasterListData[i].consignmentID);
        this.formTyreArray.controls[i].get("loadPkgs")?.setValue(res.tarMasterListData[i].loadPkgs);
        this.formTyreArray.controls[i].get("loadWt")?.setValue(res.tarMasterListData[i].loadWt);
        this.formTyreArray.controls[i].get("recdPkgs")?.setValue(res.tarMasterListData[i].recdPkgs);
        this.formTyreArray.controls[i].get("recdWt")?.setValue(res.tarMasterListData[i].recdWt);
        this.formTyreArray.controls[i].get("shortPkgs")?.setValue(res.tarMasterListData[i].shortPkgs);
        this.formTyreArray.controls[i].get("shortWt")?.setValue(res.tarMasterListData[i].shortWt);
        this.formTyreArray.controls[i].get("excessPkgs")?.setValue(res.tarMasterListData[i].excessPkgs);
        this.formTyreArray.controls[i].get("excessWt")?.setValue(res.tarMasterListData[i].excessWt);
        this.formTyreArray.controls[i].get("arrivalStatus")?.setValue(res.tarMasterListData[i].arrivalStatus);
        this.formTyreArray.controls[i].get("dtlRemarks")?.setValue(res.tarMasterListData[i].dtlRemarks); 
        this.formTyreArray.controls[i].get("gcNoteNo")?.setValue(res.tarMasterListData[i].gcNoteNo);        
      
        this.formTyreArray.controls[i].get("gcNoteNo")?.disable();
        this.formTyreArray.controls[i].get("loadPkgs")?.disable(); 
        this.formTyreArray.controls[i].get("loadWt")?.disable(); 
        this.formTyreArray.controls[i].get("shortPkgs")?.disable();
        this.formTyreArray.controls[i].get("shortWt")?.disable();
        this.formTyreArray.controls[i].get("excessPkgs")?.disable(); 
        this.formTyreArray.controls[i].get("excessWt")?.disable();    
      }     
    });
  }
  
  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }

  getYearList():void{
    this.commonService.getYearList().subscribe((res) => {
      this.yearList = res;
    });
  }   
  
  searchStatement(): void {
    var selectedDataVal = this.formUser.getRawValue();
    this.requestmodel.strRequest= selectedDataVal.challanYear.toString();
    this.requestmodel.strRequest1= selectedDataVal.challanNo;

    this.tarMasterService.getTarConsignmentChallan(this.requestmodel).subscribe((res: TarMasterModel) => {
      this.formTyreArray.clear();
      if(res.tarMasterListData.length!=0){
        this.challanId = res.challanId;
        this.formUser.patchValue({
          truckNo: res.truckNo,
        });
      }
      for (let i = 0; i < res.tarMasterListData.length; i++) {
        this.formTyreArray.push(this.createTarArray());
        this.formTyreArray.controls[i].get("gdmHsMasterID")?.setValue(res.tarMasterListData[i].gdmHsMasterID);
        this.formTyreArray.controls[i].get("consignmentID")?.setValue(res.tarMasterListData[i].consignmentID);
        this.formTyreArray.controls[i].get("gcNoteNo")?.setValue(res.tarMasterListData[i].gcNoteNo);      
        this.formTyreArray.controls[i].get("loadPkgs")?.setValue(res.tarMasterListData[i].loadPkgs);
        this.formTyreArray.controls[i].get("loadWt")?.setValue(res.tarMasterListData[i].loadWt);    

        this.formTyreArray.controls[i].get("gcNoteNo")?.disable();
        this.formTyreArray.controls[i].get("loadPkgs")?.disable(); 
        this.formTyreArray.controls[i].get("loadWt")?.disable(); 
        this.formTyreArray.controls[i].get("shortPkgs")?.disable();
        this.formTyreArray.controls[i].get("shortWt")?.disable();
        this.formTyreArray.controls[i].get("excessPkgs")?.disable(); 
        this.formTyreArray.controls[i].get("excessWt")?.disable();    
      }
    });
  }
  
  addItem(i: number): void {    
    var selectedDate = this.formUser.getRawValue();
    if (this.formTyreArray.value[i].consignmentID != "" && this.formTyreArray.value[i].loadPkgs!="" ) {
      this.formTyreArray.push(this.createTarArray());   
      this.formTyreArray.controls[i + 1].get("gcNoteNo")?.disable();
      this.formTyreArray.controls[i + 1].get("loadPkgs")?.disable(); 
      this.formTyreArray.controls[i + 1].get("loadWt")?.disable(); 
      this.formTyreArray.controls[i + 1].get("shortPkgs")?.disable();
      this.formTyreArray.controls[i + 1].get("shortWt")?.disable();
      this.formTyreArray.controls[i + 1].get("excessPkgs")?.disable(); 
      this.formTyreArray.controls[i + 1].get("excessWt")?.disable();    
    } 
    else {
      this.toastrService.warning("Please Enter  Details");
    }
  }
   
  removeItem(index: number){ 
    if (confirm("Are you sure, you want to delete this row?")) {
      this.formTyreArray.removeAt(index); 
      this.onPkgsChange();
      //this.onActWtChange();
    }
  }  

  onPkgsChange() {
    var totalRecdPkgs = 0;
    var totalShortPkgs = 0;
    var totalExcessPkgs = 0;
    var loadPkgs = 0;

    var selectedDataValue = this.formUser.getRawValue();

    for (var i = 0; i < selectedDataValue.arrayList.length; i++) {
      let load = parseFloat(selectedDataValue.arrayList[i].loadPkgs) || 0;
      let recd = parseFloat(selectedDataValue.arrayList[i].recdPkgs) || 0;
      let shortPkgs = 0;
      let excessPkgs = 0;
      loadPkgs += load;
      if (selectedDataValue.arrayList[i].recdPkgs != "") {
        totalRecdPkgs += recd;

        if (load > recd) {
          shortPkgs = load - recd;
        }
        else if (recd > load) {
          excessPkgs = recd - load;
        }

        totalShortPkgs += shortPkgs;
        totalExcessPkgs += excessPkgs;
      }

      this.formTyreArray.controls[i].get("shortPkgs")?.setValue(shortPkgs);
      this.formTyreArray.controls[i].get("excessPkgs")?.setValue(excessPkgs);
    }

    this.formUser.patchValue({
        totalRecdPkgs: totalRecdPkgs,
        totalLoadPkgs: loadPkgs,
        totalShortPkgs: totalShortPkgs,
        totalExcessPkgs: totalExcessPkgs
    });
  }

  onActWtChange(){

    var selectedDataValue = this.formUser.getRawValue();

    for (var i = 0; i < selectedDataValue.arrayList.length; i++) {
      let load = parseFloat(selectedDataValue.arrayList[i].loadWt) || 0;
      let recd = parseFloat(selectedDataValue.arrayList[i].recdWt) || 0;
      let shortWt = 0;
      let excessWt = 0;
      if (selectedDataValue.arrayList[i].recdPkgs != "") {
        if (load > recd) {
          shortWt = load - recd;
        }
        else if (recd > load) {
          excessWt = recd - load;
        }
      }

      this.formTyreArray.controls[i].get("shortWt")?.setValue(shortWt);
      this.formTyreArray.controls[i].get("excessWt")?.setValue(excessWt);
    }
  }
  
  tarMasterDelete(): void {
    if(this.selectedGdmMasterDetail.tarMasterID  != '' ){
      this.requestmodel.strRequest =this.selectedGdmMasterDetail.tarMasterID 
        if (confirm("Are you sure, you want to delete this?")) {
          this.tarMasterService.tarMasterDelete(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if (this.responseDetails.status) {
            this.toastrService.success(this.responseDetails.message);
            this.formUser.reset();
            this.route.navigate(['/tarentrylist']);
          }
          else {
            this.toastrService.warning(this.responseDetails.message);
          }
        });
      }
    }
  }
  
  exit(): void {
    this.route.navigate(['/tarentrylist']);
  } 

  submitTarMasterForm(): void {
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
 
    this.tarmastermodel.tarMasterID =this.selectedGdmMasterDetail.tarMasterID;
    this.tarmastermodel.tarBranch = selectedDataValue.tarBranch;
    //this.tarmastermodel.slNo = selectedDataValue.slNo;
    this.tarmastermodel.alpha = "";//selectedDataValue.alpha;
    this.tarmastermodel.tarNo = selectedDataValue.tarNo;
    this.tarmastermodel.tarDateTime = selectedDataValue.tarDateTime;
    this.tarmastermodel.cancelYN = ""//selectedDataValue.cancelYN;
    this.tarmastermodel.challanYear = selectedDataValue.challanYear;
    this.tarmastermodel.challanBranch = selectedDataValue.tarBranch;
    this.tarmastermodel.challanNo = selectedDataValue.challanNo;
    this.tarmastermodel.challanId = this.challanId;
    this.tarmastermodel.truckNo = selectedDataValue.truckNo?.toString().toUpperCase();
    this.tarmastermodel.totalLoadPkgs = selectedDataValue.totalLoadPkgs?.toString();
    this.tarmastermodel.totalRecdPkgs = selectedDataValue.totalRecdPkgs?.toString();
    this.tarmastermodel.totalShortPkgs = selectedDataValue.totalShortPkgs?.toString();
    this.tarmastermodel.totalExcessPkgs = selectedDataValue.totalExcessPkgs?.toString();
    this.tarmastermodel.remarks = selectedDataValue.remarks?.toString().toUpperCase();
    this.tarmastermodel.yearID = this.year;
    this.tarmastermodel.loggedInUser = this.loggedInUserID;
    this.tarmastermodel.tarMasterListData = [];
      
    for (var i = 0; i < selectedDataValue.arrayList.length; i++) {
      if ((selectedDataValue.arrayList[i].consignmentID? selectedDataValue.arrayList[i].consignmentID:"")!= "" ) {
        this.tarmastermodel.tarMasterListData.push({
          'tarMasterID': "",
          'challanId': this.challanId,
          'gdmHsMasterID': selectedDataValue.arrayList[i].gdmHsMasterID,
          'consignmentID': selectedDataValue.arrayList[i].consignmentID,
          'loadPkgs': selectedDataValue.arrayList[i].loadPkgs,
          'loadWt': selectedDataValue.arrayList[i].loadWt,
          'recdPkgs': selectedDataValue.arrayList[i].recdPkgs,
          'recdWt': selectedDataValue.arrayList[i].recdWt,
          'shortPkgs': selectedDataValue.arrayList[i].shortPkgs.toString(),
          'shortWt': selectedDataValue.arrayList[i].shortWt.toString(),
          'excessPkgs': selectedDataValue.arrayList[i].excessPkgs.toString(),
          'excessWt': selectedDataValue.arrayList[i].excessWt.toString(),
          'arrivalStatus': selectedDataValue.arrayList[i].arrivalStatus,
          'dtlRemarks': selectedDataValue.arrayList[i].dtlRemarks?.toString().toUpperCase(), 
          'gcNoteNo': selectedDataValue.arrayList[i].gcNoteNo,   
        }) 
      }   
    }                      
    if(this.tarmastermodel.tarMasterListData.length==0){
      this.toastrService.warning("Please enter atleast one Record in Details");
      return;
    }
  
    this.userSubmitted = true;  
  
    this.tarMasterService.tarMasterSubmitted(this.tarmastermodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        this.route.navigate(['/tarentrylist']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }      
    });
  }  
  
}
  
