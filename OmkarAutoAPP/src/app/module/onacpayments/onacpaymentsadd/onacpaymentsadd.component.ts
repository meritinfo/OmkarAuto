import { Component,ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Onacpaymentsmodel } from 'src/app/models/onacpaymentsmodel';
import { OnacpaymentsService } from 'src/app/services/onacpayments.service';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { SharedService } from 'src/app/services/shared.service';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-onacpaymentsadd',
  templateUrl: './onacpaymentsadd.component.html',
  styleUrls: ['./onacpaymentsadd.component.css']
})
export class OnacpaymentsaddComponent {
  year           : string = '';
  branch         : string = '';
  loggedInUserID : string = '';
  formUser!      : FormGroup;
  formSubmitted  = false;
  editMode       = false;
  createStatus   = false;
  editStatus     = false;
  deleteStatus   = false;
  viewStatus     = false; 
  createdBy      : string = "";
  modifiedBy     : string = "";
  dashboard      : string ="";
  loginDate      : string = '';
  fromDate       : string = '';
  maxDate        : string = '';
  minDate        : string = '';
  responseDetails = new Responsemodel();
  branchList     : Dropdownmodel[] = [];
  creditAcList     : Dropdownmodel[] = [];
  ledgerAcList     : Dropdownmodel[] = [];
  subLedgerList     : Dropdownmodel[] = [];
  selectedOnacpaymentsmodel = new Onacpaymentsmodel();

  constructor(private route: Router, private formBuilder: FormBuilder,
    private sharedService: SharedService, private onacpaymentsService: OnacpaymentsService, 
    private onacpaymentsmodel: Onacpaymentsmodel, 
    private commonService: CommonService, private requestmodel:Requestmodel,
    private toasterService: ToastrService ) {
    this.onacpaymentsmodel = new Onacpaymentsmodel();
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "On Account Payments");
      if (privilegeStatus) {
        this.createStatus = privilegeStatus.createYN.toLowerCase() === "y" ? true : false;
        this.editStatus = privilegeStatus.editYN.toLowerCase() === "y" ? true : false;
        this.deleteStatus = privilegeStatus.deleteYN.toLowerCase() === "y" ? true : false;
        this.viewStatus = privilegeStatus.viewYN.toLowerCase() === "y" ? true : false;
      }
    }
    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    var branchData = sessionStorage.getItem('userBranch')?.toString();
    if (typeof branchData !== 'undefined' && branchData !== null && branchData !== '') {
      this.branch = branchData;
  
    }
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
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
  
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
    this.fromDate = this.minDate ;
      
    this.formUser = this.formBuilder.group({
      pmtBranch     :   new FormControl(this.branch, [Validators.required]),
      pmtNo         :   new FormControl('', [Validators.required]),
      pmtDate       :   new FormControl(this.loginDate, [Validators.required]),
      pmtType       :   new FormControl('', [Validators.required]),
      creditAc      :   new FormControl('', [Validators.required]),
      pmtLedger     :   new FormControl('', [Validators.required]),
      subLedgerId   :    new FormControl('', [Validators.required]),
      pmtAmount     :   new FormControl('', [Validators.required]),
      pmtRemarks    :   new FormControl('', ),
      neftYN        :   new FormControl('', ),
      chequeNo      :   new FormControl('', ),
      paymentFor      :   new FormControl('',  [Validators.required]),
      chequeDate    :   new FormControl(this.loginDate ),
    });
  
    this.sharedService.loading=true;  
    this.getBranchList();
    this.getPmtLedgerList();
  
    this.selectedOnacpaymentsmodel = this.onacpaymentsService.getOnacpaymentsDetails();

    this.formUser.controls['pmtBranch'].disable();
    this.formUser.controls['pmtNo'].disable();
    this.formUser.controls['neftYN'].disable();

    setTimeout(() => {
      if(this.selectedOnacpaymentsmodel.onAcPmtId!='')
      {
        this.formUser.patchValue(this.selectedOnacpaymentsmodel);  
        var neftPmt = this.selectedOnacpaymentsmodel.neftYN=="Y"?"Y":"";
        this.formUser.patchValue({
         pmtDate: this.commonService.formatDate(this.selectedOnacpaymentsmodel.pmtDate),
         chequeDate: this.commonService.formatDate(this.selectedOnacpaymentsmodel.chequeDate),
         neftYN: neftPmt
        })   
        this.getCreditAcList(this.selectedOnacpaymentsmodel.pmtType)
        this.getSubLedgerList(this.selectedOnacpaymentsmodel.pmtLedger)
        if (this.selectedOnacpaymentsmodel.pmtType == 'B'){
          this.formUser.controls['neftYN'].enable();
          if (this.selectedOnacpaymentsmodel.neftYN=='Y'){
            this.formUser.controls['chequeNo'].clearValidators();      
            this.formUser.controls['chequeDate'].clearValidators(); 
            this.formUser.controls['chequeNo'].disable();      
            this.formUser.controls['chequeDate'].disable();            
          }
          else {
            this.formUser.controls['chequeNo'].setValidators([Validators.required]);
            this.formUser.controls['chequeDate'].setValidators([Validators.required]);             
          }
          this.formUser.controls['chequeNo'].updateValueAndValidity();
          this.formUser.controls['chequeDate'].updateValueAndValidity();  
        }
        else {
          this.formUser.controls['neftYN'].disable();
          this.formUser.controls['chequeNo'].disable();      
          this.formUser.controls['chequeDate'].disable(); 
        }
       if (this.selectedOnacpaymentsmodel.paymentFor == 'FE'){
          this.formUser.controls['subLedgerId'].disable();
       }
        this.editMode = true;
      }
      else{
        this. getPmtNo();
      } 
    }, 2000); 
    this.sharedService.loading=false; 
  }
  
  // convenience getter for easy access to contact form fields
  get f() { return this.formUser.controls; }
  
  //Get Branch List details //
  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }

  getCreditAcList(pmttp:string): void {
    this.requestmodel.strRequest= pmttp;
    this.commonService.getPaymentCreditAcList(this.requestmodel).subscribe((res) => {
    this.creditAcList = res;
    });
  }

  getPmtLedgerList(): void {
    this.requestmodel.strRequest= 'X';
    this.commonService.getPaymentCreditAcList(this.requestmodel).subscribe((res) => {
    this.ledgerAcList = res;
    });
  }

  getPmtNo(): void { 
    var selectedData =  this.formUser.getRawValue(); 
    this.requestmodel.strRequest = "OAP"
    this.requestmodel.strRequest1 = selectedData.pmtBranch;
    this.requestmodel.strRequest2 = this.year;
    this.requestmodel.strRequest3 = "";
    this.commonService.getDocAutoGenNo(this.requestmodel).subscribe((res: Responsemodel) => {
    if(res.status){
      this.formUser.patchValue({
        pmtNo: res.message
      });
    }
    });
  }

  changeSubLedgerType(e:any): void {
    var ledgerType=e.target.value.toString();
    this.getSubLedgerList(ledgerType);
  }

  getSubLedgerList(ledgerType:string)
  {    
    this.requestmodel.strRequest= ledgerType;
    this.onacpaymentsService.getSubLedgerList(this.requestmodel).subscribe((res) => {
      this.subLedgerList = res;
    });
  }

  changePmtType(e: any) {
    var selectedValue = e.target.value;
    if (selectedValue == 'B'){
      this.formUser.controls['neftYN'].enable();
      this.formUser.controls['chequeNo'].enable();
      this.formUser.controls['chequeDate'].enable();
      this.formUser.controls['chequeNo'].setValidators([Validators.required]);
      this.formUser.controls['chequeDate'].setValidators([Validators.required]);
    }
    else {
      this.formUser.controls['neftYN'].disable();
      this.formUser.controls['chequeNo'].disable();
      this.formUser.controls['chequeDate'].disable(); 
      this.formUser.controls['chequeNo'].clearValidators();      
      this.formUser.controls['chequeDate'].clearValidators();  
    }
    this.formUser.controls['chequeNo'].updateValueAndValidity();
    this.formUser.controls['chequeDate'].updateValueAndValidity(); 
    this.formUser.patchValue({
      neftPmt : "",
      chequeNo: "",
      chequeDate: this.loginDate,
    });
    this.getCreditAcList(selectedValue);
  }

  changePmtFor(e: any) {
    //var selectedValue = e.target.value;
    //if (selectedValue == 'FE'){
      this.formUser.controls['subLedgerId'].disable();
      this.formUser.controls['subLedgerId'].clearValidators();
      this.formUser.patchValue({
        subLedgerId : ""
      });
    // }
    // else {
    //   this.formUser.controls['subLedgerId'].enable();
    //   this.formUser.controls['subLedgerId'].setValidators([Validators.required]);
    // }
     this.formUser.controls['subLedgerId'].updateValueAndValidity(); 
  }



  onNeftChk(e: any) {    
    if (e.target.checked){
      this.formUser.controls['chequeNo'].clearValidators();      
      this.formUser.controls['chequeDate'].clearValidators();   
      this.formUser.controls['chequeNo'].disable();
      this.formUser.controls['chequeDate'].disable();
      this.formUser.patchValue({
        chequeNo:'',
      });   
    }
    else {
      this.formUser.controls['chequeNo'].setValidators([Validators.required]);
      this.formUser.controls['chequeDate'].setValidators([Validators.required]);
      this.formUser.controls['chequeNo'].enable();
      this.formUser.controls['chequeDate'].enable();
    }
    this.formUser.controls['chequeNo'].updateValueAndValidity();
    this.formUser.controls['chequeDate'].updateValueAndValidity();
  }

  exit(): void {
    this.route.navigate(['/OnAcPmt']);
  }

  onAcPaymentsDelete(): void {
    if(this.selectedOnacpaymentsmodel.onAcPmtId!= '' ){
      this.requestmodel.strRequest = this.selectedOnacpaymentsmodel.onAcPmtId;
      this.requestmodel.strRequest = this.loggedInUserID;
      if (confirm("Are you sure, you want to delete this?")) {
        this.onacpaymentsService.onAcPaymentsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if(this.responseDetails.status){
            this.toasterService.success(this.responseDetails.message); 
            this.formUser.reset();
            this.route.navigate(['/OnAcPmt']);
          }
          else{
            this.toasterService.warning(this.responseDetails.message);        
          }    
        });
      }
    }
  }
 
  onAcPaymentsSaveSubmitted(): void {   
     if (this.formUser.invalid) {
      this.toasterService.warning("Please enter mandatory fields");
      const controls = this.formUser.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          // Convert camelCase key to readable format
          const readableName = name.replace(/([A-Z])/g, ' $1');
          const titleCaseName = readableName.charAt(0).toUpperCase() + readableName.slice(1);

          this.toasterService.warning(titleCaseName + " field is invalid");
        }
      }
      return;
    }
    var selectedDataValue = this.formUser.getRawValue();
    var ledgerDesc = ""
    var ledLIst = this.subLedgerList.find(e=> e.dataId== selectedDataValue.subLedgerId)
    if(ledLIst){
      ledgerDesc = ledLIst.dataName;
    }
    this.onacpaymentsmodel.onAcPmtId     = this.selectedOnacpaymentsmodel.onAcPmtId;
    this.onacpaymentsmodel.pmtBranch     = selectedDataValue.pmtBranch;
    this.onacpaymentsmodel.pmtDate        = selectedDataValue.pmtDate;
    this.onacpaymentsmodel.pmtType       = selectedDataValue.pmtType;
    this.onacpaymentsmodel.pmtNo         = selectedDataValue.pmtNo;
    this.onacpaymentsmodel.creditAc      = selectedDataValue.creditAc;
    this.onacpaymentsmodel.pmtLedger     = selectedDataValue.pmtLedger;
    this.onacpaymentsmodel.subLedgerId   = selectedDataValue.subLedgerId;
    this.onacpaymentsmodel.subLedgerDesc = ledgerDesc.toString().toUpperCase(),
    this.onacpaymentsmodel.pmtAmount     = selectedDataValue.pmtAmount;
    this.onacpaymentsmodel.yearId        = this.year;
    this.onacpaymentsmodel.pmtRemarks    = selectedDataValue.pmtRemarks.toString().toUpperCase(),
    this.onacpaymentsmodel.neftYN        =  selectedDataValue.neftYN?"Y":"N";
    this.onacpaymentsmodel.chequeNo      = selectedDataValue.chequeNo;
    this.onacpaymentsmodel.chequeDate    = selectedDataValue.chequeDate;
    this.onacpaymentsmodel.paymentFor       = selectedDataValue.paymentFor;
    this.onacpaymentsmodel.loggedInUser  = this.loggedInUserID;
    this.formSubmitted = true;
    this.onacpaymentsService.onAcPaymentsSaveSubmitted(this.onacpaymentsmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if(this.responseDetails.status){
        this.toasterService.success(this.responseDetails.message); 
        this.formUser.reset();
        this.route.navigate(['/OnAcPmt']);
      }
      else{
        this.toasterService.warning(this.responseDetails.message);        
      }       
    });
  }
}
