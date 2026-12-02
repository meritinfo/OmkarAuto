import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup,FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Responsemodel } from 'src/app/models/responsemodel';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { CommonService } from 'src/app/services/common.service';
import { SharedService } from 'src/app/services/shared.service';
import { VehiclestatusupdateService } from 'src/app/services/vehiclestatusupdate.service';
import { Vehiclestatusupdatemodel } from 'src/app/models/vehiclestatusupdatemodel';

import { Requestmodel } from 'src/app/models/requestmodel';

@Component({
  selector: 'app-vehiclestatusupdate',
  templateUrl: './vehiclestatusupdate.component.html',
  styleUrls: ['./vehiclestatusupdate.component.css']
})
export class VehiclestatusupdateComponent {
  loggedInUserID: string = '';
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  fromDate: string = '';
  minDate: string = '';
  maxDate: string = '';
  ptype: string = '';
  formVehicleStatus!: FormGroup;
  keywordLocation = 'dataName';

  formSubmitted = false;
  responseDetails = new Responsemodel();
  vehiclestatusupdatemodel = new Vehiclestatusupdatemodel();
  vehicleFltGrpList: Dropdownmodel[] = [];
  vehicleList: Dropdownmodel[] = [];
  vehicleStatusList: Dropdownmodel[] = [];
  editMode = false;
  createmode  = true;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  showButton = true;
  dashboard: string ="";
  
  selectedvehicleStatusDetail = new Vehiclestatusupdatemodel();

  constructor(private vehiclestatusupdateModel: Vehiclestatusupdatemodel, private commonService: CommonService,  
    private route: Router,private vehiclestatusupdateService: VehiclestatusupdateService, 
    private formBuilder: FormBuilder, private toasterService: ToastrService,
    private sharedService: SharedService,private requestmodel:Requestmodel) {
    this.vehiclestatusupdatemodel = new Vehiclestatusupdatemodel();
  }
  ngOnInit(): void {
    //this.sharedService.loading = true;
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
        .find(((aa: { menuName: string; }) => aa.menuName === "Vehicle Status Update"));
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
    
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
    this.fromDate = this.minDate ;
        
    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    var branchData = sessionStorage.getItem('userBranch')?.toString();
    if (typeof branchData !== 'undefined' && branchData !== null && branchData !== '') {
      this.branch = branchData;
    }
    
    this.sharedService.loggedInStatus = true;
    var userData = sessionStorage.getItem('uid')?.toString();
    if (typeof userData !== 'undefined' && userData !== null && userData !== '') {
      this.loggedInUserID = userData;
    }
    if (this.loggedInUserID) {
      console.log(this.loggedInUserID);
    }
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }
    else {
      this.route.navigate(['/']);
    }
   // this.getVehicleNoList();
    this.getVehicleStatusList();
    this.getFltGrpList(); 
    this.selectedvehicleStatusDetail = this.vehiclestatusupdateService.getVehiclestatusupdateDetails();
    this.formVehicleStatus = this.formBuilder.group({
      fleetGroupId: new FormControl('',[Validators.required]),
      statusDate: new FormControl(this.loginDate,[Validators.required]),
      arrayList: this.formBuilder.array([this.createInitialArray()]) 
    });
    
    //this.getVehicleNoList(); 
    this.formArray.controls[0].get("vehicleMasterId")?.disable();     
    if (this.selectedvehicleStatusDetail.statusId  != '') {
      setTimeout(() => {      
        this.formVehicleStatus.patchValue(this.selectedvehicleStatusDetail);
        this.formVehicleStatus.patchValue({
          statusDate: this.commonService.formatDate(this.selectedvehicleStatusDetail.statusDate),
        })          
        this.formVehicleStatus.controls["fleetGroupId"].disable();
        this.formVehicleStatus.controls["statusDate"].disable();
         this.getVehicleNoList();
        this.getVehicleStatusUpdateInnerGridList();
        this.showButton = false;
        this.editMode = true;       

      }, 2000);  
    }
  }
   
  get f() { return this.formVehicleStatus.controls; }

  get formArray() {
    return this.formVehicleStatus.get("arrayList") as FormArray;
  }
  
  getVehicleNoList(): void {
    this.vehiclestatusupdateService.getVehicleIdList().subscribe((res) => {
      this.vehicleList = res;
    });
  }
  
  getVehicleStatusList(): void {
    this.vehiclestatusupdateService.getVehicleStatusList().subscribe((res) => {
      this.vehicleStatusList = res;
    });
  }
    
  // getVehicleFltGrpList(): void {
  //   this.commonService.getVehicleTypeFltGroupList().subscribe((res) => {
  //     this.vehicleFltGrpList = res;
  //   });
  // }

  getFltGrpList(): void {
    this.sharedService.getFltGroupList().subscribe((res) => {
      this.vehicleFltGrpList = res;
    });
  }

  searchStatement(): void {
    this.getVehicleNoList();
    this.getVehicleSearchDetails();
  }

  getVehicleSearchDetails(){
    var selectedDataValue = this.formVehicleStatus.getRawValue();
    this.requestmodel.strRequest =  selectedDataValue.fleetGroupId;
    this.vehiclestatusupdateService.getVehicleStatusUpdateSearchList(this.requestmodel).subscribe((res: Vehiclestatusupdatemodel) => {
      this.vehiclestatusupdatemodel = res;
      this.formArray.clear();   
      this.formVehicleStatus.controls["fleetGroupId"].disable();
      for (let i = 0; i < res.vehicleStatusDtl.length; i++) {
        this.formArray.push(this.createInitialArray());
        this.formArray.controls[i].get("vehicleMasterId")?.setValue(res.vehicleStatusDtl[i].vehicleMasterId);   
        this.formArray.controls[i].get("vehicleMasterId")?.disable();          
      }      
    });
  }

  getVehicleStatusUpdateInnerGridList(): void {
    var selectedDataValue = this.formVehicleStatus.getRawValue();
    this.requestmodel.strRequest =   this.selectedvehicleStatusDetail.statusId;
    this.vehiclestatusupdateService.getVehicleStatusUpdateInnerGridList(this.requestmodel).subscribe((res: Vehiclestatusupdatemodel) => {
      this.vehiclestatusupdatemodel = res;
      this.formArray.clear();
      for (let i = 0; i < res.vehicleStatusDtl.length; i++) {
      // this.getVehicleNoList();
        this.formArray.push(this.createInitialArray());
        this.formArray.controls[i].get("vehicleMasterId")?.setValue(res.vehicleStatusDtl[i].vehicleMasterId); 
        this.formArray.controls[i].get("vehicleStatus")?.setValue(res.vehicleStatusDtl[i].vehicleStatus); 
        this.formArray.controls[i].get("statusRemarks")?.setValue(res.vehicleStatusDtl[i].statusRemarks);    
        this.formArray.controls[i].get("vehicleMasterId")?.disable();    
      }  
    });
  }
  createInitialArray() {
    return this.formBuilder.group({
      vehicleMasterId:  ['', []],
      vehicleStatus:  ['', []],
      statusRemarks:  ['', []],
    }); 
  }
  
  vehicleStausDelete(): void {
    if(this.selectedvehicleStatusDetail.statusId != '' ){
      this.requestmodel.strRequest = this.selectedvehicleStatusDetail.statusId ;
      this.requestmodel.strRequest1 = this.loggedInUserID;
      if (confirm("Are you sure, you want to delete this?")) {
        this.vehiclestatusupdateService.vehicalstatusupdateDetailsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if (this.responseDetails.status) {
            this.toasterService.success(this.responseDetails.message);
            this.formVehicleStatus.reset();
            this.route.navigate(['/vehstatus']);
          }
          else {
            this.toasterService.warning(this.responseDetails.message);
          }
        });
      }
    }
  }
  
  exit(): void {
    this.route.navigate(['/vehstatus']);
  }

  vehiclestatusupdateDetailsSubmitted(): void {
    if (this.formVehicleStatus.invalid) {
      this.toasterService.warning("Please Enter Mandatory Fields ");   
      const controls = this.formVehicleStatus.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toasterService.warning(name + " Fields is Invalid");   
        }
      }
      return;
    }
       
    var selectedDataValue = this.formVehicleStatus.getRawValue();
    
    this.vehiclestatusupdateModel.statusId = this.selectedvehicleStatusDetail.statusId ;
    this.vehiclestatusupdateModel.fleetGroupId= selectedDataValue.fleetGroupId;
    this.vehiclestatusupdateModel.statusDate = selectedDataValue.statusDate;
    this.vehiclestatusupdateModel.loggedInUser =  this.loggedInUserID;
    
    this.vehiclestatusupdateModel.vehicleStatusDtl = [];
        
    for (let i = 0; i < selectedDataValue.arrayList.length; i++) {      
      if (selectedDataValue.arrayList[i].vehicleStatus!="") 
      {
        this.vehiclestatusupdateModel.vehicleStatusDtl.push({
          'statusId': "",
          'statusDate': selectedDataValue.statusDate,
          'vehicleMasterId': selectedDataValue.arrayList[i].vehicleMasterId,
          'vehicleStatus':  selectedDataValue.arrayList[i].vehicleStatus,
          'statusRemarks': selectedDataValue.arrayList[i].statusRemarks.toString().toUpperCase(),
        }) 
      }   
    } 
    
    if(selectedDataValue.arrayList.length.length == 0){
      this.toasterService.warning("Please enter atleast one Record in Details");
      return;
    }
  
    this.formSubmitted = true;    
    this.vehiclestatusupdateService.vehiclestatusupdateDetailsSubmitted(this.vehiclestatusupdateModel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toasterService.success(this.responseDetails.message);
        this.formVehicleStatus.reset();
        this.route.navigate(['/vehstatus']); 
      }
      else {
        this.toasterService.warning(this.responseDetails.message);
      }      
    });
  }    
  
}




  
