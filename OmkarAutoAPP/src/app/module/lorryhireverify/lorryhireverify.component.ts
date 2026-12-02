import { Component, ViewChild } from '@angular/core';
import { FormArray,FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { Lorryhiremastermodel } from 'src/app/models/lorryhiremastermodel';
import { LorryhirepmtService } from 'src/app/services/lorryhirepmt.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Reportmodel } from 'src/app/models/reportmodel';
import { ToastrService } from 'ngx-toastr';
import { Constants } from 'src/app/common/constants';
import { SharedService } from 'src/app/services/shared.service';

@Component({
  selector: 'app-lorryhireverify',
  templateUrl: './lorryhireverify.component.html',
  styleUrls: ['./lorryhireverify.component.css']
})
export class LorryhireverifyComponent {
  loggedInUserID: string = '';
  formUser!: FormGroup;
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  createdBy : string = "";
  modifiedBy: string = "";
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  editMode= false;
  formSubmitted = false;
  keywordLocation = 'dataName';
  responseDetails = new Responsemodel();
  branchList: Dropdownmodel[] = [];  
  brandList: Dropdownmodel[] = [];
  vehicleList: Dropdownmodel[] = [];
  positionList: Dropdownmodel[] = [];
  tyreList: Dropdownmodel[] = [];
  lorryhiremodel = new Lorryhiremastermodel();
  refDocAttachedImage: string = "";

  @ViewChild('attachmentInput', {
    static: true
  }) attachmentInput: any;

  selectLhpmtDetail = new Lorryhiremastermodel();

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private lorryhirepmtService: LorryhirepmtService, 
    private sharedService : SharedService,private reportmodel:Reportmodel,
    private commonService: CommonService,private toastrService: ToastrService,
    private requestmodel:Requestmodel) {
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Verify LH Payment");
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
    
    this.fromDate = this.minDate ;
 
    this.formUser = this.formBuilder.group({
      branchCode : new FormControl(this.branch,[Validators.required]),
      fromDate : new FormControl(this.fromDate,[Validators.required]),
      toDate : new FormControl(this.loginDate,[Validators.required]),
      verifiedYN : new FormControl('N',),
    });
    
    this.getBranchList();  
    this.getUserRights();  
  }

  get f() { return this.formUser.controls; }
  
  showDetails() {
    var selectedDataVal = this.formUser.getRawValue();
    this.reportmodel.fromDate = selectedDataVal.fromDate;
    this.reportmodel.toDate = selectedDataVal.toDate;
    this.reportmodel.filterStr = selectedDataVal.branchCode;
    this.reportmodel.filterStr1 = selectedDataVal.verifiedYN;
   
    let frmdt = new Date(selectedDataVal.fromDate);
    let todt = new Date(selectedDataVal.toDate);
    let maxdt = new Date(this.loginDate);
    let mindt = new Date(this.minDate);

    if (maxdt<frmdt || frmdt<mindt || maxdt<todt || todt<mindt) {
      this.toastrService.warning("From Date and To Date should be with in Fin Year");
      return;
    }
    this.lorryhirepmtService.getLHVerifyDetails(this.reportmodel).subscribe((res) => {
      this.lorryhiremodel = res;
      if(selectedDataVal.verifiedYN=="Y"){
        for (let i = 0; i < this.lorryhiremodel.lhpmDetails.length; i++) {
          this.lorryhiremodel.lhpmDetails[i].selected = true;
        }
      }
    });
  }

  
  selectAll(e: any) {    
    if(e.target.checked){
      for (let i = 0; i < this.lorryhiremodel.lhpmDetails.length; i++) {
        this.lorryhiremodel.lhpmDetails[i].selected = true;
      }
    }
    else{
      for (let i = 0; i < this.lorryhiremodel.lhpmDetails.length; i++) {
        this.lorryhiremodel.lhpmDetails[i].selected = false;
      }
    }
  }
  
  selectedData(i: number, event: any) {
    this.lorryhiremodel.lhpmDetails[i].selected = event.target.checked; 
  }
  
  getUserRights(): void {
    this.requestmodel.strRequest = this.loggedInUserID;
    this.commonService.getUserRights(this.requestmodel).subscribe((res) => {
      if(res.canVerifyLHPMT!="Y"){
        this.route.navigate([this.dashboard]);
      }
    });
  }

  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }  
  
  exit(): void { 
    this.formUser.patchValue({
      branchCode:this.branch,
      fromDate:this.fromDate,
      toDate:this.loginDate,
      verifiedYN:"N"
    });
    this.showDetails();
    this.route.navigate(['/lhpmtverify']);
  }  
    
  submitLhVerifyForm(): void {
    if (this.formUser.invalid) {
      this.toastrService.warning("Please Enter Mandatory Fields ");   
      const controls = this.formUser.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toastrService.warning(name + " Fields is Invalid");   
        }
      }
      return;
    }
   
    var selectedDataVal=this.formUser.getRawValue();
   
    let frmdt = new Date(selectedDataVal.fromDate);
    let todt = new Date(selectedDataVal.toDate);
    let maxdt = new Date(this.loginDate);
    let mindt = new Date(this.minDate);

    if (maxdt<frmdt || frmdt<mindt || maxdt<todt || todt<mindt) {
      this.toastrService.warning("From Date and To Date should be with in Fin Year");
      return;
    }
         
    this.lorryhiremodel.loggedInUserID = this.loggedInUserID;
    this.lorryhirepmtService.lhVerifySubmitted(this.lorryhiremodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        this.formUser.patchValue({
          branchCode:this.branch,
          fromDate:this.fromDate,
          toDate:this.loginDate,
          verifiedYN:"N"
        });
        this.lorryhiremodel.lhpmDetails = [];
        this.route.navigate(['/lhpmtverify']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }      
    });
  }  
}