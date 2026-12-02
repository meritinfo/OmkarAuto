import { Component, ViewChild } from '@angular/core';
import { FormArray,FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { Directlhpmtfinlinkmst } from 'src/app/models/directlhpmtfinlinkmstmodel';
import { LorryhirepmtService } from 'src/app/services/lorryhirepmt.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Reportmodel } from 'src/app/models/reportmodel';
import { ToastrService } from 'ngx-toastr';
import { Constants } from 'src/app/common/constants';
import { SharedService } from 'src/app/services/shared.service';
import { DocRenewalEntryService } from 'src/app/services/docrenewalentry.service';

@Component({
  selector: 'app-lorryhirefinlink',
  templateUrl: './lorryhirefinlink.component.html',
  styleUrls: ['./lorryhirefinlink.component.css']
})
export class LorryhirefinlinkComponent {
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
  creditacList: Dropdownmodel[] = [];
  lorryhiremodel = new Directlhpmtfinlinkmst();
  refDocAttachedImage: string = "";

  @ViewChild('attachmentInput', {
    static: true
  }) attachmentInput: any;

  selectLhpmtDetail = new Directlhpmtfinlinkmst();

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private lorryhirepmtService: LorryhirepmtService, private docrenewalEntryService: DocRenewalEntryService,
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
      .find((aa: { menuName: string; }) => aa.menuName === "Link Finance");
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
      cbsDate : new FormControl(this.loginDate,[Validators.required]),
      creditAc : new FormControl('',[Validators.required]),
      remarks: new FormControl('',),
    });
    
    this.getBranchList();  
    this.getPaymentCreditAcList();
  }

  get f() { return this.formUser.controls; }

  
  getPaymentCreditAcList(){
    this.requestmodel.strRequest = "B";
    this.docrenewalEntryService.getPaymentCreditAcList(this.requestmodel).subscribe((res) => {
      this.creditacList = res;
    });
  }
  
  showDetails() {
    var selectedDataVal = this.formUser.getRawValue();
    this.reportmodel.fromDate = selectedDataVal.fromDate;
    this.reportmodel.toDate = selectedDataVal.toDate;
    this.reportmodel.filterStr = selectedDataVal.branchCode;
   
    let frmdt = new Date(selectedDataVal.fromDate);
    let todt = new Date(selectedDataVal.toDate);
    let maxdt = new Date(this.loginDate);
    let mindt = new Date(this.minDate);

    if (maxdt<frmdt || frmdt<mindt || maxdt<todt || todt<mindt) {
      this.toastrService.warning("From Date and To Date should be with in Fin Year");
      return;
    }
    this.lorryhirepmtService.getLHFinLinkDetails(this.reportmodel).subscribe((res) => {
      this.lorryhiremodel = res;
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
      cbsDate:this.loginDate,       
      creditAc:""
    });
    this.route.navigate(['/lhpmtfinlink']);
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
      
    this.lorryhiremodel.pmtStation = selectedDataVal.branchCode;
    this.lorryhiremodel.appFromDate = selectedDataVal.fromDate;	
    this.lorryhiremodel.appToDate	= selectedDataVal.toDate;
    this.lorryhiremodel.cbsDate	= selectedDataVal.cbsDate;	
    this.lorryhiremodel.pmtType	= "B";	
    this.lorryhiremodel.bankAc	= selectedDataVal.creditAc;
    this.lorryhiremodel.remarks	= selectedDataVal.remarks;
    this.lorryhiremodel.yearId = this.year;
    this.lorryhiremodel.loggedInUser = this.loggedInUserID;
    this.lorryhirepmtService.lhFinLinkSubmitted(this.lorryhiremodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        this.formUser.patchValue({
          branchCode:this.branch,
          fromDate:this.fromDate,
          toDate:this.loginDate,
          cbsDate:this.loginDate,       
          creditAc:""
        });
        this.lorryhiremodel.directlhpmtfinlinkdtlList = [];
        this.route.navigate(['/lhpmtfinlink']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }      
    });
  }  
}