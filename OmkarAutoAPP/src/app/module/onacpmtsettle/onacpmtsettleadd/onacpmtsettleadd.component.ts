import { Component, ViewChild } from '@angular/core';
import { FormArray,FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Onacpmtsettlemstmodel } from 'src/app/models/onacpmtsettlemstmodel';
import { Onacpaymentslist } from 'src/app/models/onacpaymentslist';
import { OnacpaymentsService } from 'src/app/services/onacpayments.service';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from 'src/app/services/shared.service';
import { LorryhirepmtService } from 'src/app/services/lorryhirepmt.service';

@Component({
  selector: 'app-onacpmtsettleadd',
  templateUrl: './onacpmtsettleadd.component.html',
  styleUrls: ['./onacpmtsettleadd.component.css']
})
export class OnacpmtsettleaddComponent {
  loggedInUserID: string = '';
  formUser!     : FormGroup;
  year          : string = '';
  branch        : string = '';
  loginDate     : string = '';
  fromDate      : string = '';
  maxDate       : string = '';
  minDate       : string = '';
  createStatus  = false;
  editStatus    = false;
  deleteStatus  = false;
  viewStatus    = false; 
  gridview      = false; 
  dashboard     : string ="";
    
  editMode        = false;
  formSubmitted   = false;
  keywordLocation = 'dataName';
  responseDetails = new Responsemodel();
  branchList      : Dropdownmodel[] = [];
  accountList     : Dropdownmodel[] = [];
  ledgerAcList    : Dropdownmodel[] = [];
  subLedgerList   : Dropdownmodel[] = [];
  yearList        : Dropdownmodel[] = [];
  showGrid=false;
  
  onacpmtsettlemstmodel = new Onacpmtsettlemstmodel();
  selectedonOnacpmtsettlemstmodel = new Onacpmtsettlemstmodel();
  constructor(private route: Router, private formBuilder: FormBuilder, 
     private oacpmtsettlemstmodel: Onacpmtsettlemstmodel, 
     private onacpaymentslist: Onacpaymentslist, 
     private onacpaymentsService:OnacpaymentsService, 
     private lorryhirepmtService:LorryhirepmtService, 
     private sharedService : SharedService,
     private commonService: CommonService,private toastrService: ToastrService,
     private requestmodel:Requestmodel) {
     this.onacpmtsettlemstmodel = new Onacpmtsettlemstmodel();
     this.onacpaymentslist = new Onacpaymentslist();
   }
   ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "On A/c Pmt Settlement");
      if (privilegeStatus) {
        this.createStatus = privilegeStatus.createYN.toLowerCase() === "y" ? true : false;
        this.editStatus = privilegeStatus.editYN.toLowerCase() === "y" ? true : false;
        this.deleteStatus = privilegeStatus.deleteYN.toLowerCase() === "y" ? true : false;
        this.viewStatus = privilegeStatus.viewYN.toLowerCase() === "y" ? true : false;
      }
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
      settleBranch       : new FormControl(this.branch, [Validators.required]),
      settleNo           : new FormControl('',[Validators.required]),
      settleDate         :new FormControl(this.loginDate,[Validators.required]),
      pmtLedger          : new FormControl('', [Validators.required]),
      subLedgerId        : new FormControl('', [Validators.required]),
      totalAmount        : new FormControl('0',),
      remarks            : new FormControl('',),
      settleAmt          : new FormControl('0',),
      pmtarrayList       : this.formBuilder.array([this.createPmtArray()]),
      settlearrayList    : this.formBuilder.array([this.createSettleArray()]),
    }); 

    this.sharedService.loading=true;

    this.getBranchList();
    this.getPmtNo();
    this.getPmtLedgerList();
    this.getYearList();
    this.getAccountList("OS");

    this.selectedonOnacpmtsettlemstmodel = this.onacpaymentsService.getnacpmtsettlemstmodelDetails(); 

    this.formUser.controls['settleBranch'].disable();
    this.formUser.controls['settleNo'].disable();
    this.formUser.controls['settleAmt'].disable();
    this.formUser.controls['totalAmount'].disable();

    setTimeout(() => {   
      if (this.selectedonOnacpmtsettlemstmodel.masterId  != '') {  
        this.formUser.patchValue(this.selectedonOnacpmtsettlemstmodel);
        this.getSubLedgerList(this.selectedonOnacpmtsettlemstmodel.pmtLedger)  
        this.formUser.patchValue({
          settleDate: this.commonService.formatDate(this.selectedonOnacpmtsettlemstmodel.settleDate),
         })  
        this.getOnAcPmtSettleDtlInnerGrid();
        this.getOnAcPmtSettleInnerGrid();
        this.getAccountList('OS');
        this.editMode =true;
      }
    }, 2000);  
    this.sharedService.loading = false;
  }

  get f() { return this.formUser.controls; }

  get formpmtarray() {
    return this.formUser.get("pmtarrayList") as FormArray;    
  }

  get formsettlearray() {
    return this.formUser.get("settlearrayList") as FormArray;    
  }

  getAccountList(tp:string): void {    
    this.requestmodel.strRequest= tp;
    this.commonService.getAccountList(this.requestmodel).subscribe((res) => {
      this.accountList = res;
    });
  }    

  //Get Branch List details //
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

  getPmtNo(): void { 
    var selectedData =  this.formUser.getRawValue(); 
    this.requestmodel.strRequest = "OAS"
    this.requestmodel.strRequest1 = selectedData.settleBranch;
    this.requestmodel.strRequest2 = this.year;
    this.requestmodel.strRequest3 = "";
    this.commonService.getDocAutoGenNo(this.requestmodel).subscribe((res: Responsemodel) => {
      if(res.status){
        this.formUser.patchValue({
          settleNo: res.message
        });
      }
    });
  }

  getPmtLedgerList(): void {
    this.requestmodel.strRequest= 'X';
    this.commonService.getPaymentCreditAcList(this.requestmodel).subscribe((res) => {
      this.ledgerAcList = res;
    });
  }

  changeSubLedgerType(e:any): void {
    var ledgerType=e.target.value.toString();
    this.getSubLedgerList(ledgerType);
  }
  
  getSubLedgerList(ledgerType:string){
    this.requestmodel.strRequest= ledgerType;
    this.onacpaymentsService.getSubLedgerList(this.requestmodel).subscribe((res) => {
      this.subLedgerList = res;
    });
  }

  createPmtArray() {
    return this.formBuilder.group({
      onAcPmtId :  ['', []],
      pmtDate:  ['', []],
      pmtType :  ['', []],
      pmtAmount :  ['', []],
      amountToSettle:  ['', []],
    });
  }

  createSettleArray() {
    return this.formBuilder.group({
      settleAgainstDoc :  ['', []],
      docYear:  ['', []],
      docBranch :  ['', []],
      docNo :  ['', []],
      debitAc:  ['', []],
      amountPaid:  ['', []],
      dtlRemarks:  ['', []],
    });
  }

  getDetails(): void {
    var selectedDataVal = this.formUser.getRawValue();
    if( selectedDataVal.pmtLedger =="" || selectedDataVal.subLedgerId=="" ){
      this.toastrService.warning(" Please enter Subledger Desc and Payment Ledger. Both fields are required.")
      return;
    }
    this.requestmodel.strRequest= selectedDataVal.pmtLedger.toString();
    this.requestmodel.strRequest1= selectedDataVal.subLedgerId.toString()
    this.showGrid = true;
    this.onacpaymentsService.getOnAcPmtSettleSearchList(this.requestmodel).subscribe((res: Onacpaymentslist) => {
      this.onacpaymentslist.onAcPaymentsList = res.onAcPaymentsList;
      this.formpmtarray.clear();
      for (let i = 0; i < res.onAcPaymentsList.length; i++) {
        this.formpmtarray.push(this.createPmtArray());
        this.formpmtarray.controls[i].get("onAcPmtId")?.setValue(res.onAcPaymentsList[i].onAcPmtId);
        this.formpmtarray.controls[i].get("pmtDate")?.setValue(this.commonService.formatDate(res.onAcPaymentsList[i].pmtDate));          this.formpmtarray.controls[i].get("onAcPmtId")?.setValue(res.onAcPaymentsList[i].onAcPmtId);
        this.formpmtarray.controls[i].get("pmtType")?.setValue(res.onAcPaymentsList[i].pmtType);
        this.formpmtarray.controls[i].get("pmtAmount")?.setValue(res.onAcPaymentsList[i].pmtAmount);
        this.formpmtarray.controls[i].get("onAcPmtId")?.disable();
        this.formpmtarray.controls[i].get("pmtType")?.disable();
        this.formpmtarray.controls[i].get("pmtDate")?.disable();
        this.formpmtarray.controls[i].get("pmtAmount")?.disable();
      }
    });
  }

  getOnAcPmtSettleInnerGrid(): void {
    this.requestmodel.strRequest= this.selectedonOnacpmtsettlemstmodel.masterId.toString();
    this.showGrid = true;
    var totalSettleAmt = 0;
    this.onacpaymentsService.GetOnAcPmtSettleInnerGrid(this.requestmodel).subscribe((res: Onacpmtsettlemstmodel) => {
      this.onacpmtsettlemstmodel.onAcPmtDetailsForSettleList = res.onAcPmtDetailsForSettleList;
      this.formpmtarray.clear();
      for (let i = 0; i < res.onAcPmtDetailsForSettleList.length; i++) {
        this.formpmtarray.push(this.createPmtArray());
        this.formpmtarray.controls[i].get("dtlId")?.setValue(res.onAcPmtDetailsForSettleList[i].dtlId);
        this.formpmtarray.controls[i].get("masterId")?.setValue(res.onAcPmtDetailsForSettleList[i].masterId);
        this.formpmtarray.controls[i].get("amountToSettle")?.setValue(res.onAcPmtDetailsForSettleList[i].amountToSettle);
        this.formpmtarray.controls[i].get("pmtAmount")?.setValue(res.onAcPmtDetailsForSettleList[i].pmtAmount);
        this.formpmtarray.controls[i].get("pmtType")?.setValue(res.onAcPmtDetailsForSettleList[i].pmtType);
        this.formpmtarray.controls[i].get("pmtDate")?.setValue(res.onAcPmtDetailsForSettleList[i].pmtDate);
        this.formpmtarray.controls[i].get("onAcPmtId")?.setValue(res.onAcPmtDetailsForSettleList[i].onAcPmtId)
        totalSettleAmt = totalSettleAmt + parseFloat(res.onAcPmtDetailsForSettleList[i].amountToSettle);
        this.formpmtarray.controls[i].get("pmtAmount")?.disable();
        this.formpmtarray.controls[i].get("pmtType")?.disable();
        this.formpmtarray.controls[i].get("pmtDate")?.disable();
      }
      this.formUser.patchValue({
        settleAmt: totalSettleAmt.toFixed(2)
      });
    });
  }


  getOnAcPmtSettleDtlInnerGrid(): void {
    this.requestmodel.strRequest= this.selectedonOnacpmtsettlemstmodel.masterId.toString();
    this.showGrid = true;
    this.onacpaymentsService.getOnAcPmtSettleDtlInnerGrid(this.requestmodel).subscribe((res: Onacpmtsettlemstmodel) => {
      this.onacpmtsettlemstmodel.onAcPmtSettleDtlList = res.onAcPmtSettleDtlList;
      this.formsettlearray.clear();
      for (let i = 0; i < res.onAcPmtSettleDtlList.length; i++) {
        this.formsettlearray.push(this.createSettleArray());
        this.formsettlearray.controls[i].get("detailId")?.setValue(res.onAcPmtSettleDtlList[i].detailId);
        this.formsettlearray.controls[i].get("masterId")?.setValue(res.onAcPmtSettleDtlList[i].masterId);
        this.formsettlearray.controls[i].get("settleAgainstDoc")?.setValue(res.onAcPmtSettleDtlList[i].settleAgainstDoc);
        this.formsettlearray.controls[i].get("docYear")?.setValue(res.onAcPmtSettleDtlList[i].docYear);
        this.formsettlearray.controls[i].get("docBranch")?.setValue(res.onAcPmtSettleDtlList[i].docBranch);
        this.formsettlearray.controls[i].get("docNo")?.setValue(res.onAcPmtSettleDtlList[i].docNo);
        this.formsettlearray.controls[i].get("debitAc")?.setValue(this.accountList.find(e => e.dataId == res.onAcPmtSettleDtlList[i].debitAc));   
        this.formsettlearray.controls[i].get("dtlRemarks")?.setValue(res.onAcPmtSettleDtlList[i].dtlRemarks);
        this.formsettlearray.controls[i].get("amountPaid")?.setValue(res.onAcPmtSettleDtlList[i].amountPaid);
        this.formsettlearray.controls[i].get("settleAgainstDoc")?.disable();
        this.formsettlearray.controls[i].get("docYear")?.disable();
        this.formsettlearray.controls[i].get("docBranch")?.disable();
        this.formsettlearray.controls[i].get("docNo")?.disable();
        this.formsettlearray.controls[i].get("debitAc")?.disable();
      }
    });
  }

  selectEvent(item: any) {
  }

  onChangeSearch(search: string) {
    // fetch remote data from here
  }

  onFocused(e: any) {
    // do something
  }

  startWithFilter = function (List: Dropdownmodel[], query: string): any[] {
    return List.filter(x => x.dataName.toLowerCase().includes(query.toLowerCase()));
  };

  getDocNoDetails(e: any,i: number){
    var docNo = e.target.value;
    var selectedDataValue = this.formUser.getRawValue();
    var settleAgainstDoc = this.formsettlearray.value[i].settleAgainstDoc;
    if(settleAgainstDoc==""){
      this.toastrService.warning("Please Select Settle Against Doc is mandatory");
      this.formsettlearray.controls[i].get("docNo")?.setValue("");
      return;
    }
    for (let j = 0; j < selectedDataValue.settlearrayList.length; j++) {
      if (j != i && settleAgainstDoc == selectedDataValue.settlearrayList[j].settleAgainstDoc &&
          docNo == selectedDataValue.settlearrayList[j].docNo) {
        this.toastrService.warning("Doc No already exists in grid");
        this.formsettlearray.controls[i].get("docNo")?.setValue("");
        return;
      }
    }
    if(settleAgainstDoc=="CN"){
      this.requestmodel.strRequest = this.year;
      this.requestmodel.strRequest1 = this.branch;
      this.requestmodel.strRequest2 = docNo;
  
      this.commonService.checkLrExits(this.requestmodel).subscribe((res: Responsemodel) => {
        if(res.status){
          //ignore
        }
        else{
          this.toastrService.warning(res.message);
          this.formsettlearray.controls[i].get("docNo")?.setValue("");
        }
      });
    } 
    else if(settleAgainstDoc=="CH")
     {
       this.requestmodel.strRequest = docNo;
   
       this.lorryhirepmtService.checkChallanNoExists(this.requestmodel).subscribe((res: Responsemodel) => {
         this.responseDetails = res;
   
         if (this.responseDetails.status) {
           //ignore
         }
         else{
           this.toastrService.warning(this.responseDetails.message);
           this.formsettlearray.controls[i].get("docNo")?.setValue("");
            return;
          }
       });
     }
  }

  onChgSettleDoc(e: any,i: number){
    var settleAgainstDoc = e.target.value;
    if(settleAgainstDoc=="OT"){
      this.formsettlearray.controls[i].get("docYear")?.disable();
      this.formsettlearray.controls[i].get("docBranch")?.disable();
    }
    else{
      this.formsettlearray.controls[i].get("docYear")?.enable();
      this.formsettlearray.controls[i].get("docBranch")?.enable();
    }
  }

  addItem(i: number): void {
     var selectedDataValue = this.formUser.getRawValue();
    if (selectedDataValue.arrayList[i].settleAgainstDoc == "OT" && parseFloat(selectedDataValue.arrayList[i].amountPaid) > 0 &&
      selectedDataValue.arrayList[i].debitAc != "" ) {
      this.formsettlearray.push(this.createSettleArray());
    }
    else if (parseFloat(this.formsettlearray.value[i].amountPaid) > 0 && this.formsettlearray.value[i].settleAgainstDoc != "" &&
      this.formsettlearray.value[i].docYear != "" && this.formsettlearray.value[i].docBranch != "" &&
      this.formsettlearray.value[i].docNo != "" && this.formsettlearray.value[i].debitAc != "" ) {
      this.formsettlearray.push(this.createSettleArray());
    } 
    else {
      this.toastrService.warning("Please select Required Fields");
    }
  }

  removeItem(index: number){ 
    if (confirm("Are you sure, you want to delete this?")) {
      this.formsettlearray.removeAt(index);
      this.calculateAmount();
    }
  }


  calculateAmount() {
    var selectedData = this.formUser.getRawValue();
    var totalAmt = 0;
    for (let i = 0; i < selectedData.settlearrayList.length; i++) {
      var amountPaid = selectedData.settlearrayList[i].amountPaid?parseFloat(selectedData.settlearrayList[i].amountPaid):0;      
      totalAmt = totalAmt + amountPaid;
    }
    this.formUser.patchValue({
      totalAmount: totalAmt.toFixed(2)
    });
  }


  getAmtSettle(e: any,i: number){
    var selectedData = this.formUser.getRawValue();
    var pmtAmount =  selectedData.pmtarrayList[i].pmtAmount?parseFloat(selectedData.pmtarrayList[i].pmtAmount):0;
    var amountToSettle = parseFloat(e.target.value);
    if(amountToSettle==0){
      this.toastrService.warning("Settle Amt should be Zero");
      return;
    }
    if(amountToSettle>pmtAmount)
    {
      this.toastrService.warning("Settle Amt should not be greater than Payment Amt");
      this.formpmtarray.controls[i].get("amountToSettle")?.setValue("");
    }
    this.calculateAmtSettle();
  }


  calculateAmtSettle() {
    var selectedData = this.formUser.getRawValue();
    var totAmount = 0;
    for (let i = 0; i < selectedData.pmtarrayList.length; i++) {
      var amountToSettle = selectedData.pmtarrayList[i].amountToSettle?parseFloat(selectedData.pmtarrayList[i].amountToSettle):0;
      totAmount = totAmount + amountToSettle;
    }
    this.formUser.patchValue({
      settleAmt: totAmount.toFixed(2)
    });
  }
  
  exit(){
    this.route.navigate(['/OnAcSettle']);
  }
  
  onAcPmtSettleMstDelete(): void {
    if(this.selectedonOnacpmtsettlemstmodel.masterId!= '' ){
      this.requestmodel.strRequest =this.selectedonOnacpmtsettlemstmodel.masterId
      if (confirm("Are you sure, you want to delete this?")) {
        this.onacpaymentsService.onAcPmtSettleMstDelete(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if(this.responseDetails.status){
            this.toastrService.success(this.responseDetails.message); 
            this.formUser.reset();
            this.route.navigate(['/OnAcSettle']);
          }
          else{
            this.toastrService.warning(this.responseDetails.message);        
          }    
        });
      }
    }
  }

  onAcPmtSettleMstSave(): void {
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
    
    var selectedDataValue =this.formUser.getRawValue();
   
    var ledgerDesc = "";
    var totalAmount = selectedDataValue.totalAmount?parseFloat(selectedDataValue.totalAmount):0;
    var settleAmt = selectedDataValue.settleAmt?parseFloat(selectedDataValue.settleAmt):0;
   
    if(totalAmount !== settleAmt) {
      this.toastrService.warning("Enter the details properly, Total amount should be equal to Settle amount");
      return;
    }
    var ledList = this.subLedgerList.find(e=> e.dataId == selectedDataValue.subLedgerId);
    if(ledList){
      ledgerDesc = ledList.dataName;
    }
    this.sharedService.loading=true;
    this.onacpmtsettlemstmodel.masterId      = this.selectedonOnacpmtsettlemstmodel.masterId;
    this.onacpmtsettlemstmodel.settleBranch  = selectedDataValue.settleBranch.toString();
    this.onacpmtsettlemstmodel.settleNo      = selectedDataValue.settleNo.toString();
    this.onacpmtsettlemstmodel.settleDate    = selectedDataValue.settleDate.toString();
    this.onacpmtsettlemstmodel.pmtLedger     = selectedDataValue.pmtLedger.toString();
    this.onacpmtsettlemstmodel.subLedgerId   = selectedDataValue.subLedgerId;
    this.onacpmtsettlemstmodel.subLedgerDesc = ledgerDesc.toString().toUpperCase();
    this.onacpmtsettlemstmodel.totalAmount   = selectedDataValue.totalAmount.toString();
    this.onacpmtsettlemstmodel.remarks       = selectedDataValue.remarks.toString().toUpperCase();
    this.onacpmtsettlemstmodel.yearId        = this.year;
    this.onacpmtsettlemstmodel.loggedInUser  = this.loggedInUserID;
    this.onacpmtsettlemstmodel.onAcPmtDetailsForSettleList = [];
    this.onacpmtsettlemstmodel.onAcPmtSettleDtlList = [];
  
    for (let i = 0; i < selectedDataValue.pmtarrayList.length; i++) {
      if(parseFloat(selectedDataValue.pmtarrayList[i].amountToSettle)==0){
        this.toastrService.warning("Amount To Settle should not be Zero");
        return;
      }
      else{
        this.onacpmtsettlemstmodel.onAcPmtDetailsForSettleList.push({
          'dtlId'         :'',
          'masterId'      : '',
          'onAcPmtId'     : selectedDataValue.pmtarrayList[i].onAcPmtId,
          'amountToSettle': selectedDataValue.pmtarrayList[i].amountToSettle.toString(),
          'pmtAmount'     : "",
          'pmtType'       : "",
          'pmtDate'       : "",
        });
      }
    }
    for (let i = 0; i < selectedDataValue.settlearrayList.length; i++) {
      if(parseFloat(selectedDataValue.settlearrayList[i].amountPaid)==0){       
        this.toastrService.warning("Amount Paid should not be Zero");
        return;
      }
      else{
        this.onacpmtsettlemstmodel.onAcPmtSettleDtlList.push({
          'detailId'        :'',
          'masterId'        : '',
          'settleAgainstDoc': selectedDataValue.settlearrayList[i].settleAgainstDoc,
          'docYear'         : selectedDataValue.settlearrayList[i].docYear.toString(),
          'docBranch'       : selectedDataValue.settlearrayList[i].docBranch.toString(),
          'docNo'           : selectedDataValue.settlearrayList[i].docNo.toString(),
          'debitAc'         : selectedDataValue.settlearrayList[i].debitAc.dataId.toString(),
          'dtlRemarks'      : selectedDataValue.settlearrayList[i].dtlRemarks.toString().toUpperCase(),
          'amountPaid'      : selectedDataValue.settlearrayList[i].amountPaid.toString(),
        });
      }
    }
    this.formSubmitted = true;
    this.onacpaymentsService.onAcPmtSettleMstSave(this.onacpmtsettlemstmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if(this.responseDetails.status){
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        this.route.navigate(['/OnAcSettle']);
      }
      else{
        this.toastrService.warning(this.responseDetails.message);        
      }   
    });
    this.sharedService.loading=false;
  }
}
