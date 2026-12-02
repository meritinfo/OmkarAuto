import { Component,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from 'src/app/services/shared.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DataTableDirective } from 'angular-datatables';
import { Reportmodel  } from 'src/app/models/reportmodel';
import { FreightreportsService } from 'src/app/services/freightreports.service';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { ToastrService } from 'ngx-toastr';
import { CommonService } from 'src/app/services/common.service';
import { Requestmodel } from 'src/app/models/requestmodel';

@Component({
  selector: 'app-periodicalbusirpt',
  templateUrl: './periodicalbusirpt.component.html',
  styleUrls: ['./periodicalbusirpt.component.css'],
})
export class PeriodicalbusirptComponent {
  dtOptions: DataTables.Settings = {};
  @ViewChild(DataTableDirective)
  dtElement!: DataTableDirective;

  branchList: Dropdownmodel[]=[];
  empList: Dropdownmodel[]=[];
  
  formSubmitted = false;
  loggedInUserID: string = '';
  loggedBranch: string = '';
  userscope: string = '';
  userlogindate:string="";
  formFilter!: FormGroup;
  year: string = '';
  loginDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  request = new Requestmodel();
  keywordLocation = 'dataName';

  filter: Reportmodel = {
    pageNumber: 0,
    pageSize: 0,
    sortColumn: "",
    sortOrder: "",
    search: "",
    fromDate: "",
    toDate: "",
    filterStr: "",
    filterStr1: "",
    filterStr2: "",
    filterStr3: "",
  }
  
  constructor(private formBuilder: FormBuilder,
    private freightreportsService: FreightreportsService, private route: Router,
    private toastrService: ToastrService,private commonService: CommonService,
    private sharedService: SharedService) {
  }

  ngOnInit(): void {     
      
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
    
    var userBranch = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userBranch !== 'undefined' && userBranch !== null && userBranch !== '') {
      this.loggedBranch = userBranch;
    }
    
    setTimeout(() => {     
      this.getBranchList();
      this.getEmpList();
    }, 2000);

    this.formFilter = this.formBuilder.group({
      fromDate: new FormControl(this.minDate,[Validators.required]),
      toDate: new FormControl(this.maxDate,[Validators.required]),
      branch: new FormControl(''),
      businessBy: new FormControl(''),
      frtType: new FormControl('F',[Validators.required]),
      rptType: new FormControl('B',[Validators.required]),
    }); 
  }

  get f() { return this.formFilter.controls; } 
  
  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }

  getEmpList(): void {
    this.commonService.getEmpList().subscribe((res) => {
      this.empList = res;
    });
  }

  
  selectEvent(item: any) {
    // do something with selected item
  }

  onChangeSearch(search: string) {
    // do something with selected item
  }

  onFocused(e: any) {
    // do something
  }

  startWithFilter = function (partyList: Dropdownmodel[], query: string): any[] {
    return partyList.filter(x => x.dataName.toLowerCase().startsWith(query.toLowerCase()));    
  };
     
  exportExcel(): void {  
    this.formSubmitted = true;
    if (this.formFilter.invalid) {
      this.toastrService.warning("Please Enter Mandatory Fields ");  
      const controls = this.formFilter.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toastrService.warning(name + " Fields is Invalid");   
        }
      }           
      return;
    }
    var selectedData = this.formFilter.getRawValue();
    var fromdt = new Date(selectedData.fromDate);
    var todt = new Date(selectedData.toDate);
    var startDate = new Date(this.minDate);
    if (fromdt >todt ) {
      this.toastrService.warning("From Date should not be greater than To Date.");
      return;    
    }
     if(todt<startDate){
     this.toastrService.warning("To Date should be within the financial year.");
      return; 
    }
  
    this.filter.fromDate        = selectedData.fromDate;
    this.filter.toDate          = selectedData.toDate;   
    this.filter.filterStr       = selectedData.branch;    
    this.filter.filterStr1      = selectedData.businessBy?selectedData.businessBy.dataId:"";   
    this.filter.filterStr2      = selectedData.frtType;   
    this.filter.filterStr3      = selectedData.rptType; 
    

    if(fromdt<startDate){
      this.filter.filterStr3 = this.filter.filterStr3 + "Y";
    }
      
    this.freightreportsService.getPeriodicalBusinessRptExcel(this.filter).subscribe(resp => {
      if(resp.status){
        //here code for Downloading Excel file          
        let link = document.createElement("a");
        link.download = "PeriodicBusiness_" + new Date().getTime() + '.xlsx';
        link.href = "assets\\reports\\Download\\" + resp.message;
        link.click();
      }
      else{        
        this.toastrService.warning(resp.message);   
      }
    });
  }
}
              