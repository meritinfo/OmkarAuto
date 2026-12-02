import { Component ,ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Constants } from 'src/app/common/constants';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from 'src/app/services/shared.service';
import { FleetLoadEntryService } from 'src/app/services/fleetloadentry.service';
import { Fleetloadentrymodel } from 'src/app/models/fleetloadentrymodel';


@Component({
  selector: 'app-fleetloadentryadd',
  templateUrl: './fleetloadentryadd.component.html',
  styleUrls: ['./fleetloadentryadd.component.css']
})
export class FleetloadentryaddComponent {
  loggedInUserID: string = '';
  formFleetLoad!: FormGroup;
  formSubmitted = false;
  editMode = false;
  createStatus = false;
  createdBy : string = "";
  modifiedBy: string = "";
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  loginDate: string = '';
  year: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  branch: string = '';
  uploadedAttach: string = "";
  responseDetails = new Responsemodel();
  classificationList: Dropdownmodel[] = [];
  locationList: Dropdownmodel[] = [];
  vehicleList : Dropdownmodel[] = [];
  branchList  : Dropdownmodel[] = [];
  cneeList : Dropdownmodel[] = [];
  cnorList : Dropdownmodel[] = [];
  productList : Dropdownmodel[] = [];
  creditAcList : Dropdownmodel[] = [];
  keywordLocation = 'dataName';

  List: Dropdownmodel[] = [];
  selectedFleetLoadEntryDetails = new Fleetloadentrymodel();
  @ViewChild('attachmentInput', {
    static: true
  }) attachmentInput: any;

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private fleetLoadEntryModel: Fleetloadentrymodel, 
    private fleetLoadEntryService: FleetLoadEntryService, 
    private commonService: CommonService,private requestmodel:Requestmodel,
    private sharedService: SharedService,
    private toasterService: ToastrService) {
    this.fleetLoadEntryModel = new Fleetloadentrymodel();
  }

  ngOnInit(): void {
     
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Load Memo Entry");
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
    
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }

    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
    this.fromDate = this.minDate ;
    
    this.sharedService.loading = true;  
    this.getLocationList();
    this.getBranchList();
    this.getVehicleNoList();
    this.getProductList();
    this.getCreditAcList();

    this.selectedFleetLoadEntryDetails = this.fleetLoadEntryService.getFleetLoadEntryDetails();
    this.formFleetLoad = this.formBuilder.group({   
      loadBranch: new FormControl(this.branch,[Validators.required]),
      loadDate: new FormControl(this.loginDate,[Validators.required]),
      loadType: new FormControl('',[Validators.required]),
      vehicleMasterId: new FormControl('',[Validators.required]),
      loadFor: new FormControl('',[Validators.required]),
      loadMemoNo: new FormControl('',),
      loadingFrom: new FormControl('',[Validators.required]),
      cnorID: new FormControl('',),
      consignorName: new FormControl('',[Validators.required]),
      consignorAdd: new FormControl('',),
      loadingTo: new FormControl('',[Validators.required]),
      cneeID: new FormControl('',),
      consigneeName: new FormControl('',[Validators.required]),
      consigneeAdd: new FormControl('',),
      productId: new FormControl('',[Validators.required]),
      qtyWt: new FormControl('',[Validators.required]),
      qtyPkgs: new FormControl('',[Validators.required]),
      ratePerTon: new FormControl('',),
      hireAmt: new FormControl('',[Validators.required]),
      advAmt: new FormControl('',),
      remarks: new FormControl('',),
      attachMemocopy: new FormControl('',),
      handlingRs: new FormControl('',),
      loadingDetnRs: new FormControl('',),
      unLoadingDetnRs: new FormControl('',),
      unLoadingRs: new FormControl('',),
      extrasRS: new FormControl('',),
      miscRs: new FormControl('',),
      othersRs: new FormControl('',),
      subTotalRs: new FormControl('',),
      gtotalRs: new FormControl('',),
      handlingNarr: new FormControl('',),
      loadingDetnNarr: new FormControl('',),
      unLoadingNarr: new FormControl('',),
      unloadingDetenNarr: new FormControl('',),
      extrasNarr: new FormControl('',),
      miscNarr: new FormControl('',),
      othersNarr: new FormControl('',),
      loadingReportDate : new FormControl(this.loginDate,),
      despatchDate : new FormControl(this.loginDate,),
      unLoadingReportDate : new FormControl('',),
      deliveryDate : new FormControl('',),
    });

    this.chkMandatoryRequired("loadMemoNo"); 
    this.chkMandatoryRequired("productId"); 
    this.chkMandatoryRequired("qtyWt");
    this.chkMandatoryRequired("qtyPkgs");     
    this.chkMandatoryRequired("consignorName");
    this.chkMandatoryRequired("consigneeName");
    this.chkMandatoryRequired("hireAmt");
    this.chkMandatoryRequired("loadingReportDate");
    this.chkMandatoryRequired("despatchDate");
    this.chkMandatoryRequired("unLoadingReportDate");
    this.chkMandatoryRequired("deliveryDate");

    this.getLoadMemoNo();
    if (this.selectedFleetLoadEntryDetails.loadId != '') {
      this.getCnorList(this.selectedFleetLoadEntryDetails.fromPlace);
      this.getCneeList(this.selectedFleetLoadEntryDetails.toPlace);
    }
    setTimeout(() => {
      this.formFleetLoad.controls['loadBranch'].disable();  
      this.formFleetLoad.controls['gtotalRs'].disable();  
      this.formFleetLoad.controls['subTotalRs'].disable();  

      if (this.selectedFleetLoadEntryDetails.loadId != '') {
        this.formFleetLoad.controls['loadMemoNo'].disable();     
        this.formFleetLoad.patchValue(this.selectedFleetLoadEntryDetails); 
        this.uploadedAttach = Constants.UploadFolderPath + 'loadmemo/' + this.selectedFleetLoadEntryDetails.attachMemocopy;
        this.formFleetLoad.patchValue({        
          loadDate: this.commonService.formatDate(this.selectedFleetLoadEntryDetails.loadDate),
          loadingFrom: this.locationList.find(e => e.dataId == this.selectedFleetLoadEntryDetails.loadingFrom),
          loadingTo: this.locationList.find(e => e.dataId == this.selectedFleetLoadEntryDetails.loadingTo),
          vehicleMasterId: this.vehicleList.find(e => e.dataId == this.selectedFleetLoadEntryDetails.vehicleMasterId),
          loadFor: this.creditAcList.find(e => e.dataId == this.selectedFleetLoadEntryDetails.loadFor),
          loadingReportDate : this.commonService.formatDate(this.selectedFleetLoadEntryDetails.loadingReportDate ),
          despatchDate  : this.commonService.formatDate(this.selectedFleetLoadEntryDetails.despatchDate),
          unLoadingReportDate   : this.commonService.formatDate(this.selectedFleetLoadEntryDetails.unLoadingReportDate),
          deliveryDate    : this.commonService.formatDate(this.selectedFleetLoadEntryDetails.deliveryDate ),
        });
        this.editMode = true;
        this.createdBy = this.selectedFleetLoadEntryDetails.createdBy + " " + this.selectedFleetLoadEntryDetails.createdDate;
        this.modifiedBy = this.selectedFleetLoadEntryDetails.modifiedBy + " " + this.selectedFleetLoadEntryDetails.modifiedDate; 
        this.formFleetLoad.controls['loadType'].disable();  
        //if(this.selectedFleetLoadEntryDetails.loadType == "E"||this.selectedFleetLoadEntryDetails.loadType == "M"){
        if(this.selectedFleetLoadEntryDetails.loadType == "E"){ 
          this.formFleetLoad.controls['consignorName'].clearValidators();   
          this.formFleetLoad.controls['consigneeName'].clearValidators();
          this.formFleetLoad.controls['productId'].clearValidators();     
          this.formFleetLoad.controls['consignorName'].updateValueAndValidity();   
          this.formFleetLoad.controls['consigneeName'].updateValueAndValidity();    
          this.formFleetLoad.controls['productId'].updateValueAndValidity();   
          this.formFleetLoad.controls['qtyWt'].clearValidators();
          this.formFleetLoad.controls['qtyPkgs'].clearValidators(); 
          this.formFleetLoad.controls['hireAmt'].clearValidators();  
          this.formFleetLoad.controls['loadFor'].clearValidators();   
          this.formFleetLoad.controls['loadMemoNo'].clearValidators();   
    
          this.formFleetLoad.patchValue({
            qtyWt : 0,
            qtyPkgs : 0,
            hireAmt : 0,
          });
        }
        else{      
          this.chkMandatoryRequired("consignorName");
          this.chkMandatoryRequired("consigneeName");
          this.chkMandatoryRequired("productId");
          this.formFleetLoad.controls['qtyWt'].setValidators([Validators.required]);
          this.formFleetLoad.controls['qtyPkgs'].setValidators([Validators.required]);
          this.formFleetLoad.controls['hireAmt'].setValidators([Validators.required]);
          this.formFleetLoad.controls['loadFor'].setValidators([Validators.required]);
          this.formFleetLoad.controls['loadMemoNo'].setValidators([Validators.required]);
        }
        this.formFleetLoad.controls['qtyWt'].updateValueAndValidity();    
        this.formFleetLoad.controls['qtyPkgs'].updateValueAndValidity();    
        this.formFleetLoad.controls['hireAmt'].updateValueAndValidity();   
        this.formFleetLoad.controls['loadFor'].updateValueAndValidity();   
        this.formFleetLoad.controls['loadMemoNo'].updateValueAndValidity(); 
      }    
    }, 2000);
    this.sharedService.loading = false;
  }

  get f() { return this.formFleetLoad.controls; }

  
  getLoadMemoNo() {
    var selectedData = this.formFleetLoad.getRawValue();
    this.requestmodel.strRequest = "FLM"
    if (selectedData.loadBranch == ""){
      this.requestmodel.strRequest1 = this.branch;
    }
    else{
      this.requestmodel.strRequest1 = selectedData.loadBranch;
    }
    this.requestmodel.strRequest2 = this.year;
    this.requestmodel.strRequest3 = "";

    this.commonService.getDocAutoGenNo(this.requestmodel).subscribe((res: Responsemodel) => {
    //this.lrentryService.getLrNo(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.formFleetLoad.patchValue({
          loadMemoNo: this.responseDetails.message
        });
      }
     else{
        this.toasterService.warning(this.responseDetails.message);
      }
    });
  }

  

  chkLoadMemoDuplicate(){
    var selectedData = this.formFleetLoad.getRawValue();
    if (selectedData.loadMemoNo==""){
      this.toasterService.warning("Load Memo No should not be Blank");
      return;
    }
    else{      
      this.requestmodel.strRequest  = "FLM";
      this.requestmodel.strRequest1 = selectedData.loadBranch;
      this.requestmodel.strRequest2 = this.year;
      this.requestmodel.strRequest3 = "";
      this.requestmodel.strRequest4 = selectedData.loadMemoNo;
      this.commonService.checkDuplicateDocNo(this.requestmodel).subscribe((res: Responsemodel) => {
      // this.requestmodel.strRequest = selectedData.bookingPlace;
      // this.requestmodel.strRequest1 = selectedData.gcNoteNo;
      // this.requestmodel.strRequest2 = "";
      //this.lrentryService.checkDuplicateLr(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (this.responseDetails.status) {
          //ignore
        }
        else{
          this.toasterService.warning(this.responseDetails.message);
          this.formFleetLoad.patchValue({
            loadMemoNo:"",
          }); 
        }
      });
    }   
  }

  getCreditAcList(): void {
    //this.requestmodel.strRequest= 'B';
    this.commonService.getCreditAcList().subscribe((res) => {
      this.creditAcList = res;
    });  
  }

  getVehicleNoList(): void {
    this.commonService.getVehicleIdList().subscribe((res) => {
      this.vehicleList = res;
    });
  }

  chkMandatoryRequired(clm: string){
    this.requestmodel.strRequest = "fleetloadentryadd";
    this.requestmodel.strRequest1 = clm;
    this.commonService.chkMandatoryRequired(this.requestmodel).subscribe((res) => {
      if(res.status){
        if(res.message=="Y"){
          this.formFleetLoad.controls[clm].setValidators([Validators.required]);
        }
        else{
          this.formFleetLoad.controls[clm].clearValidators(); 
        }
        this.formFleetLoad.controls[clm].updateValueAndValidity(); 
        if(res.message=="H"){
          this.formFleetLoad.controls[clm].disable();
        }
      };
    });
  }

  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }
  
  selectFromEvent(item: any) {
    this.getCnorList(item.dataId);
  }
  selectToEvent(item: any) {
    this.getCneeList(item.dataId);
  }

  getCnorList(br:string): void {
    this.requestmodel.strRequest='R';
    this.requestmodel.strRequest1 = br;
    this.commonService.GetCnorCneeList(this.requestmodel).subscribe((res) => {
      this.cnorList = res;
    });
  }

  getCneeList(br:string): void {
    this.requestmodel.strRequest = 'E';
    this.requestmodel.strRequest1 = br;
    this.commonService.GetCnorCneeList(this.requestmodel).subscribe((res) => {
      this.cneeList = res;
    });
  }  


  getProductList(): void {
    this.commonService.getProductList().subscribe((res) => {
      this.productList = res;
    });
  }
  
  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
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
  

  endWithFilter = function (List: Dropdownmodel[], query: string): any[] {
    return List.filter(x => x.dataName.toLowerCase().includes(query.toLowerCase()));
  };

  selectCnorEvent(item: any) {
    // do something with selected item
    this.requestmodel.strRequest = item.dataId;        
    this.commonService.getCnorCneeDetails(this.requestmodel).subscribe((res: any) => {
      this.formFleetLoad.patchValue({       
        consignorName: item.dataName,
        consignorAdd: res.cneeAdd1 + " "+ res.cneeAdd2,
      });
    })
  }
  

  selectCneeEvent(item: any) {
    // do something with selected item  
    this.requestmodel.strRequest = item.dataId;        
    this.commonService.getCnorCneeDetails(this.requestmodel).subscribe((res: any) => {
      this.formFleetLoad.patchValue({     
        consigneeName: item.dataName,
        consigneeAdd: res.cneeAdd1 + " "+ res.cneeAdd2,
      });
    })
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
      this.toasterService.warning("Advance amount should not be more than the hire amount");    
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
      subTotalRs: subTotal.toFixed(2),
      gtotalRs:  subTotal.toFixed(2)
    },);
  }

  onLoadTypeChange(e:any){
    var ldtp = e.target.value;

    if(ldtp == "E"||ldtp == "M"){  
      this.formFleetLoad.controls['consignorName'].clearValidators();   
      this.formFleetLoad.controls['consigneeName'].clearValidators();   
      this.formFleetLoad.controls['loadFor'].clearValidators();  
      this.formFleetLoad.controls['productId'].clearValidators();  
      this.formFleetLoad.controls['hireAmt'].clearValidators();
      this.formFleetLoad.controls['qtyWt'].clearValidators();
      this.formFleetLoad.controls['qtyPkgs'].clearValidators(); 
      this.formFleetLoad.controls['loadMemoNo'].clearValidators(); 
      
      this.formFleetLoad.patchValue({
        qtyWt : 0,
        qtyPkgs : 0,
        hireAmt : 0,
      }); 
      this.formFleetLoad.controls['consignorName'].updateValueAndValidity();   
      this.formFleetLoad.controls['consigneeName'].updateValueAndValidity();  
      this.formFleetLoad.controls['productId'].updateValueAndValidity();      
      this.formFleetLoad.controls['hireAmt'].updateValueAndValidity(); 
      this.formFleetLoad.controls['qtyWt'].updateValueAndValidity();    
      this.formFleetLoad.controls['qtyPkgs'].updateValueAndValidity(); 
    }
    else{    
      this.formFleetLoad.controls['loadFor'].setValidators([Validators.required]);  
      this.formFleetLoad.controls['loadMemoNo'].setValidators([Validators.required]);  
    }
    this.formFleetLoad.controls['loadFor'].updateValueAndValidity();  
    this.formFleetLoad.controls['loadMemoNo'].updateValueAndValidity();  
  }

  exit(): void {
    this.route.navigate(['/loadmemolist']);
  }

  deleteFleetLoadEntryForm(): void {
    if(this.selectedFleetLoadEntryDetails.loadId != '' ){
      this.requestmodel.strRequest = this.selectedFleetLoadEntryDetails.loadId;
      this.requestmodel.strRequest1 = this.loggedInUserID;
      if (confirm("Are you sure, you want to delete this?")) {
            this.fleetLoadEntryService.fleetLoadEntryDetailsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if (this.responseDetails.status) {
              this.toasterService.success(this.responseDetails.message);
              this.formFleetLoad.reset();
              this.route.navigate(['/loadmemolist']);
            }
            else {
              this.toasterService.warning(this.responseDetails.message);
            }
        });
      }
    }
  }

  //Submit user form details //
  submitFleetLoadEntryForm(): void {  
    if (this.formFleetLoad.invalid) {
      this.toasterService.warning("Please enter mandatory fields");

      const controls = this.formFleetLoad.controls;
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
      
    var selectedDataVal = this.formFleetLoad.getRawValue();
    if (selectedDataVal.vehicleMasterId.dataId) {
      //ignore
    }
    else{
      this.toasterService.warning("Invalid Vehicle");
      return;
    }
    if (selectedDataVal.loadingTo.dataId) {
      //ignore
    }
    else{
      this.toasterService.warning(" To Place is Invalid");
      return;
    }
    if (selectedDataVal.loadingFrom.dataId) {
      //ignore
    }
    else{
      this.toasterService.warning(" From Place is Invalid");
      return;
    }
    if(selectedDataVal.loadType !="E"){
      if (selectedDataVal.loadFor.dataId) {
        //ignore
      }
      else{
        this.toasterService.warning(" Load For is Invalid");
        return;
      }
    }
   
    var hireAmt = selectedDataVal.hireAmt?parseFloat(selectedDataVal.hireAmt):0
    var advAmt = selectedDataVal.advAmt?parseFloat(selectedDataVal.advAmt):0

    if(hireAmt==0 && selectedDataVal.loadType !="E"){      
      this.toasterService.warning("Hire Amount sholud not be Zero"); 
      return;
    }

    if(hireAmt<advAmt){      
      this.toasterService.warning("Advance Amount sholud not be more than Hire Amount"); 
      return;
    }

    this.formSubmitted = true;
    this.fleetLoadEntryModel.loadId = this.selectedFleetLoadEntryDetails.loadId ;
    this.fleetLoadEntryModel.loadBranch = selectedDataVal.loadBranch;
    this.fleetLoadEntryModel.loadDate = selectedDataVal.loadDate;
    this.fleetLoadEntryModel.loadType = selectedDataVal.loadType;
    this.fleetLoadEntryModel.vehicleMasterId = selectedDataVal.vehicleMasterId.dataId;
    this.fleetLoadEntryModel.loadFor = selectedDataVal.loadFor?selectedDataVal.loadFor.dataId:"0";
    this.fleetLoadEntryModel.loadMemoNo = selectedDataVal.loadMemoNo;
    this.fleetLoadEntryModel.loadingFrom = selectedDataVal.loadingFrom.dataId;
    this.fleetLoadEntryModel.consignorName = selectedDataVal.consignorName.toString().toUpperCase();
    this.fleetLoadEntryModel.consignorAdd = selectedDataVal.consignorAdd.toString().toUpperCase();
    this.fleetLoadEntryModel.loadingTo = selectedDataVal.loadingTo.dataId;
    this.fleetLoadEntryModel.consigneeName = selectedDataVal.consigneeName.toString().toUpperCase();
    this.fleetLoadEntryModel.consigneeAdd = selectedDataVal.consigneeAdd.toString().toUpperCase();
    this.fleetLoadEntryModel.productId = selectedDataVal.productId;
    this.fleetLoadEntryModel.qtyWt = selectedDataVal.qtyWt.toString();
    this.fleetLoadEntryModel.qtyPkgs = selectedDataVal.qtyPkgs.toString();
    this.fleetLoadEntryModel.ratePerTon = selectedDataVal.ratePerTon.toString();
    this.fleetLoadEntryModel.hireAmt = selectedDataVal.hireAmt.toString();
    this.fleetLoadEntryModel.advAmt = selectedDataVal.advAmt.toString();
    this.fleetLoadEntryModel.remarks = selectedDataVal.remarks.toString().toUpperCase();
    this.fleetLoadEntryModel.yearID = this.year;
    this.fleetLoadEntryModel.loggedInUser   = this.loggedInUserID;
    this.fleetLoadEntryModel.handlingRs = selectedDataVal.handlingRs.toString().toUpperCase();
    this.fleetLoadEntryModel.loadingDetnRs = selectedDataVal.loadingDetnRs.toString().toUpperCase();
    this.fleetLoadEntryModel.unLoadingDetnRs = selectedDataVal.unLoadingDetnRs.toString().toUpperCase();
    this.fleetLoadEntryModel.unLoadingRs = selectedDataVal.unLoadingRs.toString().toUpperCase();
    this.fleetLoadEntryModel.extrasRS = selectedDataVal.extrasRS.toString().toUpperCase();
    this.fleetLoadEntryModel.miscRs = selectedDataVal.miscRs.toString().toUpperCase();
    this.fleetLoadEntryModel.othersRs = selectedDataVal.othersRs.toString().toUpperCase();
    this.fleetLoadEntryModel.subTotalRs = selectedDataVal.subTotalRs.toString().toUpperCase();
    this.fleetLoadEntryModel.gtotalRs = selectedDataVal.gtotalRs.toString().toUpperCase();
    this.fleetLoadEntryModel.handlingNarr = selectedDataVal.handlingNarr.toString().toUpperCase();
    this.fleetLoadEntryModel.loadingDetnNarr = selectedDataVal.loadingDetnNarr.toString().toUpperCase();
    this.fleetLoadEntryModel.unLoadingNarr = selectedDataVal.unLoadingNarr.toString().toUpperCase();
    this.fleetLoadEntryModel.unloadingDetenNarr = selectedDataVal.unloadingDetenNarr.toString().toUpperCase();
    this.fleetLoadEntryModel.extrasNarr = selectedDataVal.extrasNarr.toString().toUpperCase();
    this.fleetLoadEntryModel.miscNarr = selectedDataVal.miscNarr.toString().toUpperCase();
    this.fleetLoadEntryModel.othersNarr = selectedDataVal.othersNarr.toString().toUpperCase();
    this.fleetLoadEntryModel.loadingReportDate  = selectedDataVal.loadingReportDate ;
    this.fleetLoadEntryModel.unLoadingReportDate    = selectedDataVal.unLoadingReportDate   ;
    this.fleetLoadEntryModel.despatchDate   = selectedDataVal.despatchDate  ;
    this.fleetLoadEntryModel.deliveryDate    = selectedDataVal.deliveryDate   ;
    let formData = new FormData();
    formData.append('attach', this.attachmentInput.nativeElement.files[0]);
    formData.append('datadetails', JSON.stringify(this.fleetLoadEntryModel));

    this.sharedService.loading = true;

    this.fleetLoadEntryService.fleetLoadEntrySubmitted(formData).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toasterService.success(this.responseDetails.message);
        this.formFleetLoad.reset();
        this.route.navigate(['/loadmemolist']);
      }
      else {
        this.toasterService.warning(this.responseDetails.message);
      }      
    });
    this.sharedService.loading = false;
  }
}
