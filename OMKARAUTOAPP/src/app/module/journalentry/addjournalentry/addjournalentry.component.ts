import { Component } from '@angular/core';
import { FormBuilder, FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { bankreceiptentrymodel } from 'src/app/models/bankreceiptentrymodel';
import { Bankdocnofiltermodel } from 'src/app/models/bankdocnofiltermodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { CommonService } from 'src/app/services/common.service';
import { CashReceiptEntryService } from 'src/app/services/cashreceiptentry.service';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from 'src/app/services/shared.service';

@Component({
  selector: 'app-addjournalentry',
  templateUrl: './addjournalentry.component.html',
  styleUrls: ['./addjournalentry.component.css']
})
export class AddjournalentryComponent{
  loggedInUserID: string = '';
  formJournalEntry!: FormGroup;
  formSubmitted = false;
  editMode = false;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  branchname: string = '';
  ldgaccountID: string = '';
  cbaccountID : string = '';
  bbaccountID : string = '';
  loginDate: string = '';
  year: string = '';
  createdBy:string = "";
  modifiedBy:string = "";
  minDate:string = "";
  maxDate:string = "";

  locationList: Dropdownmodel[] = [];
  finRefTypes: Dropdownmodel[] = [];
  responseDetails = new Responsemodel();
  requestmodel = new Requestmodel();
  gridAccountList: Dropdownmodel[] = [];
  keywordLocation = 'dataName';


  selectedJournalEntryDetails = new bankreceiptentrymodel();
  docNoFilter= new Bankdocnofiltermodel();

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private bankrecEntrymodel: bankreceiptentrymodel, 
    private sharedService: SharedService,
    private cashreceiptentryService: CashReceiptEntryService, private toasterService: ToastrService, 
    private commonService: CommonService) {
    this.bankrecEntrymodel = new bankreceiptentrymodel();  
  }

  ngOnInit(): void {
      
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Journal Entry");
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
    var userData2 = sessionStorage.getItem('yearID')?.toString();
    if (typeof userData2 !== 'undefined' && userData2!== null && userData2 !== '') {
      this.year = userData2;
    }
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }
    var userData5 = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData5 !== 'undefined' && userData5 !== null && userData5 !== '') {
      this.branchname = userData5;
    }
    else {
      this.route.navigate(['/']);
    }
    var ldgaccountID = sessionStorage.getItem('ldgaccountID')?.toString();
    if (typeof ldgaccountID !== 'undefined' && ldgaccountID !== null && ldgaccountID !== '') {
      this.ldgaccountID = ldgaccountID;
    }
    var cbaccountID = sessionStorage.getItem('cbaccountID')?.toString();
    if (typeof cbaccountID !== 'undefined' && cbaccountID !== null && cbaccountID !== '') {
      this.cbaccountID = cbaccountID;
    }
    var bbaccountID = sessionStorage.getItem('bbaccountID')?.toString();
    if (typeof bbaccountID !== 'undefined' && bbaccountID !== null && bbaccountID !== '') {
      this.bbaccountID = bbaccountID;
    }
    
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
      
    this.sharedService.loading = true;
    this.getGridAcList();
    this.getFinRefTypes();
    this.selectedJournalEntryDetails = this.cashreceiptentryService.getCashReceiptEntryDetails();
  
    this.formJournalEntry = this.formBuilder.group({
      ftmDate: new FormControl(this.loginDate,[Validators.required]),
      docType: new FormControl('JV',),
      docSeries: new FormControl('JV',),
      docNo: new FormControl('',[Validators.required]),
      remarks: new FormControl('',),     
      refType: new FormControl('OTHERS',[Validators.required]),
      refNo: new FormControl('',),
      credit: new FormControl('',[Validators.required]),
      debit: new FormControl('',[Validators.required]),
      utrNo: new FormControl('',), 
      linkedYN: new FormControl('',),
      modifyRemarks: new FormControl('',),
      yearID: new FormControl('',),
      arrayList: this.formBuilder.array([this.createInitialArray()]),   
    });  
      
    this.formJournalEntry.controls['docSeries'].disable(); 
    this.formJournalEntry.controls['docNo'].disable(); 
    this.formJournalEntry.controls['credit'].disable(); 
    this.formJournalEntry.controls['debit'].disable(); 
    this.formJournalEntry.controls['modifyRemarks'].disable();    
    this.formJournalEntry.controls['refType'].disable();
    
    setTimeout(() => {
      if (this.selectedJournalEntryDetails.ftmID != '') {        
        this.formJournalEntry.patchValue(this.selectedJournalEntryDetails); 
        this.formJournalEntry.patchValue({
          ftmDate: this.commonService.formatDate(this.selectedJournalEntryDetails.ftmDate),
          credit: this.selectedJournalEntryDetails.docAmount,
          debit: this.selectedJournalEntryDetails.docAmount,
        }); 
        if(this.selectedJournalEntryDetails.linkedYN=='Y'){     
          this.formJournalEntry.controls['refNo'].disable();
        } 
        this.createdBy = this.selectedJournalEntryDetails.createdBy + " " + this.selectedJournalEntryDetails.createdDate;
        this.modifiedBy = this.selectedJournalEntryDetails.modifiedBy + " " + this.selectedJournalEntryDetails.modifiedDate;   
        
        this.editMode=true;
        this.formJournalEntry.controls['modifyRemarks'].enable();
        this.getCashReceiptPaymentInnerGridList();
      }
      else{
        this.getdocno("JV");
      }
    },2000);
    this.sharedService.loading = false;
  }
  
  
  getFinRefTypes(): void {    
    this.cashreceiptentryService.getFinRefTypes().subscribe((res) => {
      this.finRefTypes = res;
    });
  }

  getCashReceiptPaymentInnerGridList(): void {
    this.requestmodel.strRequest = this.selectedJournalEntryDetails.ftmID;
    this.cashreceiptentryService.getCashReceiptInnerGridList(this.requestmodel).subscribe((res) => {
     this.bankrecEntrymodel = res;
      if (this.formArray.controls.length>0){
        this.formArray.removeAt(0);
      }      
      var totalAmount = 0;
      
      for (let i = 0; i < res.detailList.length; i++) {
        this.formArray.push(this.createInitialArray());
        this.formArray.controls[i].get("typeSign")?.setValue(res.detailList[i].typeSign);
        this.formArray.controls[i].get("amount")?.setValue(res.detailList[i].amount);
        this.formArray.controls[i].get("accountID")?.setValue(this.gridAccountList.find(e => e.dataId == res.detailList[i].accountID));
        this.formArray.controls[i].get("narration")?.setValue(res.detailList[i].narration);
        this.formArray.controls[i].get("reference")?.setValue(res.detailList[i].reference);
        this.checkSubLedgerExists(res.detailList[i].accountID,i-1);
        this.checkCnLedgerExists(res.detailList[i].accountID,i-1);
        totalAmount = totalAmount + parseFloat(res.detailList[i].amount);
      }
      totalAmount = (totalAmount/2)

      this.formJournalEntry.patchValue({
        credit: totalAmount.toFixed(2),
        debit: totalAmount.toFixed(2),
      });  
    });
  }
  
  createInitialArray() {
    return this.formBuilder.group({
      typeSign:[''],
      amount: [''],
      reference: [''],
      accountID: [''],
      narration: [''],
      subLedger: [''],
      cnRefNo: [''],
      cnLedger: [''],
    });
  }
  

  
  checkSubLedgerExists(ac:string,i:number){
    this.requestmodel.strRequest = ac;
    this.requestmodel.strRequest1 = "S";
    this.cashreceiptentryService.checkSubLedgerExists(this.requestmodel).subscribe((res) => {
      if(res.status)
      {
        this.formArray.controls[i].get("subLedger")?.setValue(res.message);
      }
      else{
        this.formArray.controls[i].get("subLedger")?.setValue("N");
      }
    });
  }
  
  checkCnLedgerExists(ac:string,i:number){
    this.requestmodel.strRequest = ac;
    this.requestmodel.strRequest1 = "C";
    this.cashreceiptentryService.checkSubLedgerExists(this.requestmodel).subscribe((res) => {
      if(res.status)
      {
        this.formArray.controls[i].get("cnLedger")?.setValue(res.message);
      }
      else{
        this.formArray.controls[i].get("cnLedger")?.setValue("N");
      }
    });
  }
  
  checkLrExists(e: any,i: number){
    this.requestmodel.strRequest = this.year;
    this.requestmodel.strRequest1 = "0";
    this.requestmodel.strRequest2 = e.target.value;

    this.commonService.checkLrExits(this.requestmodel).subscribe((res: Responsemodel) => {
      if(res.status){
        //ignore
      }
      else{
        this.toasterService.warning(res.message);
        this.formArray.controls[i].get("cnRefNo")?.setValue("");
      }
    });
  }


  selectEvent(item: any,i:number) {
    this.checkSubLedgerExists(item.dataId,i);
    this.checkCnLedgerExists(item.dataId,i);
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
  
  get formArray() {
    return this.formJournalEntry.get("arrayList") as FormArray;
  }
  
  // convenience getter for easy access to contact form fields
  get f() { return this.formJournalEntry.controls; }

  addItem(i: number): void { 
    var selectedDataValue = this.formJournalEntry.getRawValue();
    if (selectedDataValue.arrayList[i].accountID.dataId != "" && selectedDataValue.arrayList[i].typeSign != "" && 
      selectedDataValue.arrayList[i].amount != "" && selectedDataValue.arrayList[i].narration != "" ) {
      this.formArray.push(this.createInitialArray());
    } 
    else {
      this.toasterService.warning("Please select Required Fields");
    }
  }
  
  removeItem(i: number) {
    this.formArray.removeAt(i);    
    this.updateAmount();
  }

  getdocno(doctp: string){
    this.docNoFilter.branchCode = this.branchname;
    this.docNoFilter.yearID     = this.year;
    this.docNoFilter.docSeries  = doctp;
    this.docNoFilter.docType    = doctp;
     this.cashreceiptentryService.getDocNo(this.docNoFilter).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      this.formJournalEntry.patchValue({
        docNo:this.responseDetails.message
      }); 
    });
  }
  
  updateAmount() {
    var selectedDataValue = this.formJournalEntry.getRawValue();
    
    var totalCreditAmount = 0;
    var totalDebitAmount = 0;
    var i=0;
    for (i=0;i<selectedDataValue.arrayList.length;i++){
      if (selectedDataValue.arrayList[i].typeSign == 'C') {
        totalCreditAmount = totalCreditAmount + (selectedDataValue.arrayList[i].amount == "" ? 0 : parseFloat(selectedDataValue.arrayList[i].amount));
      }
      if (selectedDataValue.arrayList[i].typeSign == 'D') {
        totalDebitAmount = totalDebitAmount + (selectedDataValue.arrayList[i].amount == "" ? 0 : parseFloat(selectedDataValue.arrayList[i].amount));
      }
    }

    this.formJournalEntry.patchValue({
      credit: totalCreditAmount.toFixed(2),
      debit: totalDebitAmount.toFixed(2),
    });    
  }
  
  getGridAcList(): void {
    this.requestmodel.strRequest="G"
    this.cashreceiptentryService.getAccountList(this.requestmodel).subscribe((res) => {
      this.gridAccountList = res;
    });
  }
  
  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
  }
  
    
  deleteJournalEntryForm(): void {
    if(this.selectedJournalEntryDetails.ftmID != '' ){
      this.sharedService.loading = true;
     this.requestmodel.strRequest =this.selectedJournalEntryDetails.ftmID;
      this.requestmodel.strRequest1 = this.loggedInUserID;
      if (confirm("Are you sure, you want to delete this?")) {
            this.cashreceiptentryService.cashReceiptPaymentsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if(this.responseDetails.status){
              this.toasterService.success(this.responseDetails.message); 
              this.formJournalEntry.reset();
              if(this.ldgaccountID!=""){     
                this.route.navigate(['/acledgersum']);
              }
              else if(this.cbaccountID!=""){    
                this.route.navigate(['/cashbooksum']);   
              }
              else if(this.bbaccountID!=""){    
                this.route.navigate(['/bankbooksum']);   
              }
              else{
                this.route.navigate(['/journalentrylist']);
              }
            }
            else{
              this.toasterService.warning(this.responseDetails.message);        
            }     
        });
      }
      this.sharedService.loading = false;
    }
  }

  exit(): void {
    if(this.ldgaccountID!=""){     
      this.route.navigate(['/acledgersum']);
    }
    else if(this.cbaccountID!=""){    
      this.route.navigate(['/cashbooksum']);   
    }
    else if(this.bbaccountID!=""){    
      this.route.navigate(['/bankbooksum']);   
    }
    else{
      this.route.navigate(['/journalentrylist']);
    }
  }
    
    //Submit user form details //
  submitJournalEntryForm(): void {
    if (this.formJournalEntry.invalid) {
      this.toasterService.warning("Please Enter Mandatory Fields ");   
      const controls = this.formJournalEntry.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toasterService.warning(name + " Fields is Invalid");   
        }
      } 
      return;
    }
    if (this.formArray.value.length == 0){
      this.toasterService.warning("Grid Should Not be Empty");
      return;
    }
    var selectedDataValue = this.formJournalEntry.getRawValue();
    
    if (selectedDataValue.credit != selectedDataValue.debit){
      this.toasterService.warning("Credit Amount and Debit Amount should match");
      return;
    }

    if (parseFloat(selectedDataValue.credit)>0){
      //ignore
    }
    else{
      this.toasterService.warning("Credit Amount and Debit Amount should not be Zero");
      return;
    }


    // const d3 = this.minDate?Date.parse(this.minDate):0;
    // const d2 = this.maxDate?Date.parse(this.maxDate):0;
    // const d4 = selectedDataValue.ftmDate?Date.parse(selectedDataValue.ftmDate):0;
    
    // if (d3>d4 || d2<d4 ) {
    //   this.toasterService.warning("Trans Date should be with in Fin Year");
    //   return;
    // }  
    
    let d3 = new Date(this.minDate);
    let d2 = new Date(this.maxDate);
    let d4 = new Date(selectedDataValue.ftmDate);
    
    if (d3>d4 || d2<d4 ) {
      this.toasterService.warning("Trans Date should be with in Fin Year");
      return;
    }  


    this.sharedService.loading = true;

    this.bankrecEntrymodel.ftmID          = this.selectedJournalEntryDetails.ftmID;
    this.bankrecEntrymodel.ftmDate        = selectedDataValue.ftmDate;
    this.bankrecEntrymodel.docType        = selectedDataValue.docType;
    this.bankrecEntrymodel.docSeries      = selectedDataValue.docSeries;
    this.bankrecEntrymodel.docNo          = selectedDataValue.docNo;
    this.bankrecEntrymodel.seriesDoc      = selectedDataValue.docSeries + selectedDataValue.docNo;
    this.bankrecEntrymodel.remarks        = selectedDataValue.remarks;
    this.bankrecEntrymodel.refType        = selectedDataValue.refType;
    this.bankrecEntrymodel.refNo          = selectedDataValue.refNo;
    this.bankrecEntrymodel.docAmount      = selectedDataValue.credit;
    this.bankrecEntrymodel.linkedYN       = this.selectedJournalEntryDetails.ftmID != '' ?this.selectedJournalEntryDetails.linkedYN:"N";
    this.bankrecEntrymodel.neftPmt        = "";
    this.bankrecEntrymodel.uTRNo          = "";
    this.bankrecEntrymodel.yearID         = this.year;
    this.bankrecEntrymodel.branchCode     = this.branchname;
    this.bankrecEntrymodel.loggedInUser   = this.loggedInUserID;
    this.bankrecEntrymodel.modifyRemarks  = selectedDataValue.modifyRemarks;
    
    this.bankrecEntrymodel.detailList = [];
    
    if (this.formArray.value != undefined) {
      for (let i = 0; i < this.formArray.value.length; i++) {        
        if(this.formArray.value[i].subLedger=="Y" && this.formArray.value[i].reference =="") {
          this.toasterService.warning("SubLedger cannot be Empty for " + this.formArray.value[i].accountID.dataName);
          return;
        }
        if(this.formArray.value[i].cnLedger=="Y" && this.formArray.value[i].cnRefNo =="") {
          this.toasterService.warning("CN/LR Ref No cannot be Empty for " + this.formArray.value[i].accountID.dataName);
          return;
        }
        if (this.formArray.value[i].accountID.dataId!="" && parseFloat(this.formArray.value[i].amount)>0 ){
          this.bankrecEntrymodel.detailList.push({
            'slNo': (i+1).toString() ,
            'typeSign': this.formArray.value[i].typeSign,
            'amount': this.formArray.value[i].amount,
            'chequeDate': this.formArray.value[i].chequeDate,
            'chequeNo': this.formArray.value[i].chequeNo,
            'narration': this.formArray.value[i].narration.toString().toUpperCase(),
            'accountID': this.formArray.value[i].accountID.dataId ,
            'reference': this.formArray.value[i].reference.toString().toUpperCase(),
            'cnRefNo': this.formArray.value[i].cnRefNo.toString().toUpperCase(),
          })
        }
      }
    }
    const found = this.bankrecEntrymodel.detailList.some(el => el.accountID === '');
    if (found) {
      this.toasterService.warning("Account cannot be Empty in details grid");
      this.sharedService.loading=false;
      return;
    }
    const found1 = this.bankrecEntrymodel.detailList.some(el => parseFloat(el.amount)  === 0);
    if (found1) {
      this.toasterService.warning("Amount cannot be Zero in details grid");
      this.sharedService.loading=false;
      return;
    }

    this.formSubmitted = true;
    this.cashreceiptentryService.cashReceiptEntryDetailsSubmitted(this.bankrecEntrymodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if(this.responseDetails.status){
        this.toasterService.success("Saved Successfully"); 
        this.formJournalEntry.reset();
        if(this.ldgaccountID!=""){     
          this.route.navigate(['/acledgersum']);
        }
        else if(this.cbaccountID!=""){    
          this.route.navigate(['/cashbooksum']);   
        }
        else if(this.bbaccountID!=""){    
          this.route.navigate(['/bankbooksum']);   
        }
        else{
          this.route.navigate(['/journalentrylist']);
        }
      }
      else{
        this.toasterService.warning(this.responseDetails.message);        
      }        
    });
    this.sharedService.loading = false;
  }
}