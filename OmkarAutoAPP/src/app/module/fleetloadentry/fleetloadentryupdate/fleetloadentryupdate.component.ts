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
import { Constants } from 'src/app/common/constants';

@Component({
  selector: 'app-fleetloadentryupdate',
  templateUrl: './fleetloadentryupdate.component.html',
  styleUrls: ['./fleetloadentryupdate.component.css']
})
export class FleetloadentryupdateComponent {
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
  formFleetLoad!: FormGroup;
    
  constructor(private route: Router, private formBuilder: FormBuilder,  private flmodel:Fleetloadentrymodel,
    private fleetLoadEntryService: FleetLoadEntryService, private commonService: CommonService,
    private sharedService: SharedService, private toastrService: ToastrService,
    private requestmodel: Requestmodel) {
  }
  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Load Memo Update");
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

    this.formFleetLoad = this.formBuilder.group({
      loadBranch: new FormControl(this.branch,[Validators.required]),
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
      qtyPkgs: new FormControl('',[Validators.required]),
      qtyWt: new FormControl('',[Validators.required]),
      ratePerTon: new FormControl('',[Validators.required]),
      hireAmt: new FormControl('',[Validators.required]),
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
    });

    this.formFleetLoad.controls['loadDate'].disable();  
    this.formFleetLoad.controls['loadType'].disable();  
    this.formFleetLoad.controls['loadFor'].disable();  
    this.formFleetLoad.controls['loadingFrom'].disable();  
    this.formFleetLoad.controls['loadingTo'].disable();   
    this.formFleetLoad.controls['consignorName'].disable();   
    this.formFleetLoad.controls['consigneeName'].disable();   
    this.formFleetLoad.controls['productId'].disable();  
    this.formFleetLoad.controls['vehicleNo'].disable();  
    this.formFleetLoad.controls['gtotalRs'].disable();       
  }

  get f() { return this.formFleetLoad.controls; } 
  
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
    var selectedDataVal = this.formFleetLoad.getRawValue();
    this.requestmodel.strRequest = selectedDataVal.loadMemoNo;
    this.requestmodel.strRequest1 = selectedDataVal.loadBranch;
    this.requestmodel.strRequest2 = this.year;
    this.fleetLoadEntryService.getLoadMemoEnqDetails(this.requestmodel).subscribe((res) => {
      this.editMode = true;
      this.selectedLflDetails = res;
      this.formFleetLoad.patchValue(this.selectedLflDetails);
      this.formFleetLoad.patchValue({  
        loadBranch: this.requestmodel.strRequest1,  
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
    });  
  }
  
  onRateChange(){
    var ItemQty = 0;
    var Itemrate = 0;
    var ItemAmt = 0;

    var selectedVal = this.formFleetLoad.getRawValue();
    ItemQty = selectedVal.qtyWt?selectedVal.qtyWt:"0";
    Itemrate= selectedVal.ratePerTon?selectedVal.ratePerTon:"0";
    ItemAmt = ItemQty * Itemrate

    if(Itemrate>0){
      this.formFleetLoad.patchValue({
        hireAmt : ItemAmt.toFixed(2),
      });
    }
    else{      
      this.formFleetLoad.patchValue({
        hireAmt : "",
      });
    }
  }
  
  onChangeAdv(){
    var selectedVal = this.formFleetLoad.getRawValue();
    var hireAmt = selectedVal.hireAmt?parseFloat(selectedVal.hireAmt):0;
    var advAmt = selectedVal.advAmt?parseFloat(selectedVal.advAmt):0;

    if(hireAmt<advAmt){      
      this.toastrService.warning("Advance amount should not be more than the hire amount");    
      this.formFleetLoad.patchValue({
        advAmt : "0",
      });
      return;
    }
    this.calculateTotals();
  }

  calculateTotals() {
    var selectedVal = this.formFleetLoad.getRawValue();
    var hireAmt = selectedVal.hireAmt ? parseFloat(selectedVal.hireAmt) : 0;
    var handlingRs = selectedVal.handlingRs ? parseFloat(selectedVal.handlingRs) : 0;
    var unLoadingRs = selectedVal.unLoadingRs ? parseFloat(selectedVal.unLoadingRs) : 0;
    var loadingDetnRs = selectedVal.loadingDetnRs ? parseFloat(selectedVal.loadingDetnRs) : 0;
    var unLoadingDetnRs = selectedVal.unLoadingDetnRs ? parseFloat(selectedVal.unLoadingDetnRs) : 0;
    var extrasRS = selectedVal.extrasRS ? parseFloat(selectedVal.extrasRS) : 0;
    var miscRs = selectedVal.miscRs ? parseFloat(selectedVal.miscRs) : 0;
    var othersRs = selectedVal.othersRs ? parseFloat(selectedVal.othersRs) : 0;

    var subTotal = hireAmt + handlingRs + unLoadingRs + loadingDetnRs + unLoadingDetnRs + extrasRS + miscRs + othersRs;

    this.formFleetLoad.patchValue({
      gtotalRs:  subTotal.toFixed(2)
    },);
  }
  
  exit(): void {
    this.route.navigate([this.dashboard]);
  }

  updateLoadMemoDetailsForm():void{
    if (this.formFleetLoad.invalid) {
      this.toastrService.warning("Please enter mandatory fields");

      const controls = this.formFleetLoad.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          // Convert camelCase key to readable format
          const readableName = name.replace(/([A-Z])/g, ' $1');
          const titleCaseName = readableName.charAt(0).toUpperCase() + readableName.slice(1);

          this.toastrService.warning(titleCaseName + " field is invalid");
        }
      }

      return;
    }
      
    var selectedDataVal = this.formFleetLoad.getRawValue(); 
    this.flmodel.loadId = this.selectedLflDetails.loadId ;
    this.flmodel.loadType = selectedDataVal.loadType.toString();
    this.flmodel.qtyWt = selectedDataVal.qtyWt.toString();
    this.flmodel.qtyPkgs = selectedDataVal.qtyPkgs.toString();
    this.flmodel.ratePerTon = selectedDataVal.ratePerTon.toString();
    this.flmodel.hireAmt = selectedDataVal.hireAmt.toString();
    this.flmodel.advAmt = selectedDataVal.advAmt.toString();
    this.flmodel.handlingRs = selectedDataVal.handlingRs.toString();
    this.flmodel.loadingDetnRs = selectedDataVal.loadingDetnRs.toString();
    this.flmodel.unLoadingDetnRs = selectedDataVal.unLoadingDetnRs.toString();
    this.flmodel.unLoadingRs = selectedDataVal.unLoadingRs.toString();
    this.flmodel.extrasRS = selectedDataVal.extrasRS.toString();
    this.flmodel.miscRs = selectedDataVal.miscRs.toString();
    this.flmodel.othersRs = selectedDataVal.othersRs.toString();
    this.flmodel.subTotalRs = selectedDataVal.gtotalRs.toString();
    this.flmodel.gtotalRs = selectedDataVal.gtotalRs.toString();
    this.flmodel.handlingNarr = selectedDataVal.handlingNarr.toString().toUpperCase();
    this.flmodel.loadingDetnNarr = selectedDataVal.loadingDetnNarr.toString().toUpperCase();
    this.flmodel.unLoadingNarr = selectedDataVal.unLoadingNarr.toString().toUpperCase();
    this.flmodel.unloadingDetenNarr = selectedDataVal.unloadingDetenNarr.toString().toUpperCase();
    this.flmodel.extrasNarr = selectedDataVal.extrasNarr.toString().toUpperCase();
    this.flmodel.miscNarr = selectedDataVal.miscNarr.toString().toUpperCase();
    this.flmodel.othersNarr = selectedDataVal.othersNarr.toString().toUpperCase();
    this.flmodel.remarks = selectedDataVal.remarks.toString().toUpperCase();
    this.flmodel.yearID = this.year;
    this.flmodel.loggedInUser   = this.loggedInUserID;

    this.sharedService.loading = true;
    this.formSubmitted = true;
    this.fleetLoadEntryService.fleetLoadEntryUpdate(this.flmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formFleetLoad.reset();
        this.route.navigate(['/loadmemolist']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }      
    });
    this.sharedService.loading = false;
  }
  
}
