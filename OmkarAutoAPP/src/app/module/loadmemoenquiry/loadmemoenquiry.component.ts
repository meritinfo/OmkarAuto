
import { Component, OnInit ,ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Fleetloadentrymodel } from 'src/app/models/fleetloadentrymodel';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { SharedService } from 'src/app/services/shared.service';
import { FleetLoadEntryService } from 'src/app/services/fleetloadentry.service';
import { ToastrService } from 'ngx-toastr';
import { Requestmodel } from 'src/app/models/requestmodel';


@Component({
  selector: 'app-loadmemoenquiry',
  templateUrl: './loadmemoenquiry.component.html',
  styleUrls: ['./loadmemoenquiry.component.css']
})
export class LoadmemoenquiryComponent {
  formUser!: FormGroup;
  loggedInUserID: string = '';
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  newDate: string = '';
  noPackages:string = '';
  formSubmitted = false;
  editMode = false;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  responseDetails = new Responsemodel();
  branchList: Dropdownmodel[] = [];
  yearList: Dropdownmodel[] = [];
  selectedLflDetails = new Fleetloadentrymodel();
  keywordLocation = 'dataName';
  attach1: string = "";
  formFilter!: FormGroup;
  step1Active = true;
  step2Active = false;
  step3Active = false;
  step4Active = false;
    
  constructor(private route: Router, private formBuilder: FormBuilder,  private flmodel:Fleetloadentrymodel,
    private lrentryService: FleetLoadEntryService, private commonService: CommonService,
    private sharedService: SharedService, private toastrService: ToastrService,
    private requestmodel: Requestmodel) {
  }
  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Load Memo Enquiry");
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
    
    var dashboard = sessionStorage.getItem('dashboard')?.toString();
    if (typeof dashboard !== 'undefined' && dashboard !== null && dashboard !== '') {
      this.dashboard = dashboard;
    }
    var userData3 = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData3 !== 'undefined' && userData3 !== null && userData3 !== '') {
      this.branch = userData3;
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
    
    this.getBranchList();
    this.getYearList();

    this.formFilter = this.formBuilder.group({
      loadMemoNo: new FormControl('',),
      yearId: new FormControl(this.year,),
      branch: new FormControl(this.branch,),
    });

    this.formUser = this.formBuilder.group({
      loadBranch  :new FormControl('',),
      loadMemoNo  : new FormControl('',),
      loadDate : new FormControl('',),  
      loadType: new FormControl('',),
      loadFor: new FormControl('',),
      loadingFrom : new FormControl('',),    
      loadingTo : new FormControl('',),    
      consignorName : new FormControl('',),
      consigneeName : new FormControl('',),  
      productId : new FormControl('',),  
      vehicleNo : new FormControl('',), 
      qtyPkgs: new FormControl('',),
      qtyWt: new FormControl('',),
      ratePerTon: new FormControl('',),
      hireAmt: new FormControl('',),
      advAmt: new FormControl('',),
      remarks: new FormControl('',),
      handlingRs: new FormControl('',),
      unLoadingRs: new FormControl('',),
      loadingDetnRs: new FormControl('',),
      unLoadingDetnRs: new FormControl('',),
      extrasRS: new FormControl('',),
      miscRs: new FormControl('',),
      othersRs: new FormControl('',),
      gtotalRs: new FormControl('',),
      handlingNarr: new FormControl('',),
      loadingDetnNarr: new FormControl('',),
      unLoadingNarr: new FormControl('',),
      unloadingDetenNarr: new FormControl('',),
      extrasNarr: new FormControl('',),
      miscNarr: new FormControl('',),
      othersNarr: new FormControl('',),
      loadingReportDate : new FormControl(''),
      despatchDate : new FormControl('',),
      unLoadingReportDate : new FormControl('',),
      deliveryDate : new FormControl('',),
      
      arrayBillList: this.formBuilder.array([this.createBillInitialArray()])  , 
      arrayMrList: this.formBuilder.array([this.createMrInitialArray()])  , 
   
    });
    
    const controls = this.formUser.controls;
    for (const name in controls) {
      controls[name].disable();      
    }   
  }

  get f() { return this.formUser.controls; } 
 
  get formBillArray() {
    return this.formUser.get("arrayBillList") as FormArray;
  }  

  get formMrArray() {
    return this.formUser.get("arrayMrList") as FormArray;
  }
 
  createMrInitialArray() {
    return this.formBuilder.group({
      mrNo: ['', []],
      mrDate: ['', []],
      billlrno: ['', []],
      recdAmt: ['', []],
      freightDed: ['', []],
      claimsDed: ['', []],
      tdsDed: ['', []],
      otherDed: ['', []],
      excessRecd: ['', []],
      dedRecovery: ['', []],
    });
  }  

  createBillInitialArray() {
    return this.formBuilder.group({
      billingStation : ['', []],
      billNo:  ['', []],
      billDate:  ['', []],
      billType:  ['', []],
      dueDate:  ['', []],
      collBranch:  ['', []],
      partyGstLocation:  ['', []],
      freight:  ['', []],
      others:  ['', []],
      subTotal:  ['', []],
      sgstAmt:  ['', []],
      cgstAmt:  ['', []],
      igstAmt:  ['', []],
      gtotal:  ['', []],
    });
  }  




  nextStep(index: number): void {
    if (index === 1) {
      this.step1Active = true;
      this.step2Active = false;
      this.step3Active = false;
      this.step4Active = false;      
    }
    if (index === 2) {
      this.step1Active = false;
      this.step2Active = true;
      this.step3Active = false;
      this.step4Active = false;   
    }
    if (index === 3) {
      this.step1Active = false;
      this.step2Active = false;
      this.step3Active = true;
      this.step4Active = false;   
    }
    if (index === 4) {
      this.step1Active = false;
      this.step2Active = false;
      this.step3Active = false;   
      this.step4Active = true;
    }
  }

  exit(): void {
    this.route.navigate([this.dashboard]);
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
  

  search(): void {
    var selectedDataVal = this.formFilter.getRawValue();
    this.requestmodel.strRequest = selectedDataVal.loadMemoNo;
    this.requestmodel.strRequest1 = selectedDataVal.branch;
    this.requestmodel.strRequest2 = selectedDataVal.yearId;
    this.lrentryService.getLoadMemoEnqDetails(this.requestmodel).subscribe((res) => {
      this.selectedLflDetails = res;
      this.formUser.patchValue(this.selectedLflDetails);
      this.formUser.patchValue({        
        loadDate: this.commonService.formatDate(this.selectedLflDetails.loadDate),
        loadingReportDate : this.commonService.formatDate(this.selectedLflDetails.loadingReportDate ),
        despatchDate  : this.commonService.formatDate(this.selectedLflDetails.despatchDate),
        unLoadingReportDate   : this.commonService.formatDate(this.selectedLflDetails.unLoadingReportDate),
        deliveryDate    : this.commonService.formatDate(this.selectedLflDetails.deliveryDate ),
      }); 
      if(this.selectedLflDetails.loadDate){
        //ignore
      }
      else{
        this.toastrService.warning("Load Memo does not Exists");
        return;
      }
      this.getCnEnqInnerGridList();
    });
  }
  
  getCnEnqInnerGridList(): void {
    this.requestmodel.strRequest = this.selectedLflDetails.loadId;
    this.lrentryService.getLoadMemoEnqInnerGridList(this.requestmodel).subscribe((res) => {
      this.formBillArray.clear();
      this.formMrArray.clear();
      for (let i = 0; i < res.billList.length; i++) {
        this.formBillArray.push(this.createBillInitialArray());
        this.formBillArray.controls[i].get("billingStation")?.setValue(res.billList[i].billingStation);
        this.formBillArray.controls[i].get("billNo")?.setValue(res.billList[i].billNo);
        this.formBillArray.controls[i].get("billDate")?.setValue(res.billList[i].billDate);
        this.formBillArray.controls[i].get("billType")?.setValue(res.billList[i].billType);
        this.formBillArray.controls[i].get("dueDate")?.setValue(res.billList[i].dueDate);
        this.formBillArray.controls[i].get("collBranch")?.setValue(res.billList[i].collBranch);
        this.formBillArray.controls[i].get("partyGstLocation")?.setValue(res.billList[i].partyGstLocation);
        this.formBillArray.controls[i].get("freight")?.setValue(res.billList[i].freight);
        this.formBillArray.controls[i].get("others")?.setValue(res.billList[i].others);
        this.formBillArray.controls[i].get("subTotal")?.setValue(res.billList[i].subTotal);
        this.formBillArray.controls[i].get("sgstAmt")?.setValue(res.billList[i].sgstAmt);
        this.formBillArray.controls[i].get("cgstAmt")?.setValue(res.billList[i].cgstAmt);
        this.formBillArray.controls[i].get("igstAmt")?.setValue(res.billList[i].igstAmt);
        this.formBillArray.controls[i].get("gtotal")?.setValue(res.billList[i].gtotal);
        this.formBillArray.controls[i].get("billingStation")?.disable();
        this.formBillArray.controls[i].get("billNo")?.disable();
        this.formBillArray.controls[i].get("billDate")?.disable();
        this.formBillArray.controls[i].get("billType")?.disable();
        this.formBillArray.controls[i].get("dueDate")?.disable();
        this.formBillArray.controls[i].get("collBranch")?.disable();
        this.formBillArray.controls[i].get("partyGstLocation")?.disable();
        this.formBillArray.controls[i].get("freight")?.disable();
        this.formBillArray.controls[i].get("others")?.disable();
        this.formBillArray.controls[i].get("subTotal")?.disable();
        this.formBillArray.controls[i].get("sgstAmt")?.disable();
        this.formBillArray.controls[i].get("cgstAmt")?.disable();
        this.formBillArray.controls[i].get("igstAmt")?.disable();
        this.formBillArray.controls[i].get("gtotal")?.disable();
      }    
     
      for (let i = 0; i < res.mrList.length; i++) {
        this.formMrArray.push(this.createMrInitialArray());
        this.formMrArray.controls[i].get("mrNo")?.setValue(res.mrList[i].mrNo);
        this.formMrArray.controls[i].get("mrDate")?.setValue(res.mrList[i].mrDate);
        this.formMrArray.controls[i].get("billlrno")?.setValue(res.mrList[i].billlrno);
        this.formMrArray.controls[i].get("recdAmt")?.setValue(res.mrList[i].recdAmt);
        this.formMrArray.controls[i].get("freightDed")?.setValue(res.mrList[i].freightDed);
        this.formMrArray.controls[i].get("claimsDed")?.setValue(res.mrList[i].claimsDed);
        this.formMrArray.controls[i].get("tdsDed")?.setValue(res.mrList[i].tdsDed);
        this.formMrArray.controls[i].get("otherDed")?.setValue(res.mrList[i].otherDed);
        this.formMrArray.controls[i].get("excessRecd")?.setValue(res.mrList[i].excessRecd);
        this.formMrArray.controls[i].get("dedRecovery")?.setValue(res.mrList[i].dedRecovery);
        this.formMrArray.controls[i].get("mrNo")?.disable();
        this.formMrArray.controls[i].get("mrDate")?.disable();
        this.formMrArray.controls[i].get("billlrno")?.disable();
        this.formMrArray.controls[i].get("recdAmt")?.disable();
        this.formMrArray.controls[i].get("freightDed")?.disable();
        this.formMrArray.controls[i].get("claimsDed")?.disable();   
        this.formMrArray.controls[i].get("tdsDed")?.disable();    
        this.formMrArray.controls[i].get("otherDed")?.disable(); 
        this.formMrArray.controls[i].get("excessRecd")?.disable();  
        this.formMrArray.controls[i].get("dedRecovery")?.disable();  
      }  
    });
  }
  
}
