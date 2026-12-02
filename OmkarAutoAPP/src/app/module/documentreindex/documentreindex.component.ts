import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { bankreceiptentrymodel } from 'src/app/models/bankreceiptentrymodel';
import { CommonService } from 'src/app/services/common.service';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from 'src/app/services/shared.service';
import { CashReceiptEntryService } from 'src/app/services/cashreceiptentry.service';

@Component({
  selector: 'app-documentreindex',
  templateUrl: './documentreindex.component.html',
  styleUrls: ['./documentreindex.component.css']
})
export class DocumentreindexComponent {
  loggedInUserID    : string = '';
  userlogindate     :string="";
  formFilter!       : FormGroup;
  formSubmitted     = false;
  editMode          = false;
  createStatus      = false;
  editStatus        = false;
  deleteStatus      = false;
  viewStatus        = false;
  dashboard         : string ="";
  branch            : string = '';
  year              : string = '';
  loginDate         : string = '';
  fromDate          : string = '';
  maxDate           : string = '';
  minDate           : string = '';
  responseDetails   = new Responsemodel();
  branchList        : Dropdownmodel[] = [];
  documentSeriesList: Dropdownmodel[] = []; 
  documentTypeList  : Dropdownmodel[] = []; 

  constructor(private route: Router, private formBuilder: FormBuilder,
    private sharedService: SharedService, private bankrecEntrymodel: bankreceiptentrymodel,
    private toasterService: ToastrService, private commonService: CommonService,
    private cashreceiptentryService: CashReceiptEntryService,) {
    this.bankrecEntrymodel=new bankreceiptentrymodel();
  }

  ngOnInit(): void {      
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
        .find(((aa: { menuName: string; }) => aa.menuName === "Document Re-Index"));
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
       
    setTimeout(() => {     
      this.getBranchList();
      this.getFinDocType();
      this.getFinDocSeries();
    }, 2000);

    this.formFilter = this.formBuilder.group({
      docType    :   new FormControl('',[Validators.required]),
      docSeries  :   new FormControl('',[Validators.required]),
      branchCode :   new FormControl('',[Validators.required]),
    }); 

  }

  get f() { return this.formFilter.controls; } 
  
  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }


  getFinDocType(): void {    
    this.cashreceiptentryService.getFinDocType().subscribe((res) => {
      this.documentTypeList = res;
    });
  }
  
  getFinDocSeries(): void {    
    this.cashreceiptentryService.getFinDocSeries().subscribe((res) => {
      this.documentSeriesList = res;
    });
  }
  
   //Submit user form details //
  submitDocumentReIndexForm(): void {
    this.formSubmitted = true;
    if (this.formFilter.invalid) {
      this.toasterService.warning("Please Enter Mandatory Fields ");   
      const controls = this.formFilter.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toasterService.warning(name + " Fields is Invalid");   
        }
      }     
      return;
    }
    this.sharedService.loading=true;
    var selectedDataVal =this.formFilter.getRawValue();
    this.bankrecEntrymodel.docType = selectedDataVal.docType.toString().toUpperCase();
    this.bankrecEntrymodel.docSeries = selectedDataVal.docSeries.toString().toUpperCase();
    this.bankrecEntrymodel.branchCode = selectedDataVal.branchCode.toString();
    this.bankrecEntrymodel.yearID = this.year;  
    this.cashreceiptentryService.finDocReIndexUpdate(this.bankrecEntrymodel).subscribe((res: Responsemodel) => {
    this.responseDetails = res;
      if(this.responseDetails.status){
        this.toasterService.success(this.responseDetails.message);
        this.formFilter.reset();
        this.route.navigate(['/reindex']);
      }
      else{
        this.toasterService.warning(this.responseDetails.message);        
      }   
    });
    this.sharedService.loading=false;
  }
}





