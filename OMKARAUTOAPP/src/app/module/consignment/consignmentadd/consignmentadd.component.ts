import { Component, OnInit ,ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Consignmentmodel } from 'src/app/models/consignmentmodel';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { SharedService } from 'src/app/services/shared.service';
import { ConsignmentService } from 'src/app/services/consignment.service';
import { Ewaybillmodel } from 'src/app/models/ewaybillmodel';
import { ToastrService } from 'ngx-toastr';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Reportmodel } from 'src/app/models/reportmodel';
import { Constants } from 'src/app/common/constants';

@Component({
  selector: 'app-consignmentadd',
  templateUrl: './consignmentadd.component.html',
  styleUrls: ['./consignmentadd.component.css']
})
export class ConsignmentaddComponent implements OnInit {

  formUser!: FormGroup;
  loggedInUserID: string = '';
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  fromDate: string = '';
  toDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  newDate: string = '';
  noPackages:string = '';

  gstSearch = true;
  formSubmitted = false;
  editMode = false;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  branchList: Dropdownmodel[] = [];
  gstByList: Dropdownmodel[] = [];
  locationList: Dropdownmodel[] = [];
  rateList: Dropdownmodel[] = [];
  vehicleList: Dropdownmodel[] = [];
  partyList: Dropdownmodel[] = [];
  vehicalType: Dropdownmodel[] = [];
  contentList: Dropdownmodel[] = [];
  deliveryList: Dropdownmodel[] = [];
  classList: Dropdownmodel[] = [];
  businessByList: Dropdownmodel[] = [];
  cneeList: Dropdownmodel[] = [];
  cnorList: Dropdownmodel[] = [];

  reportmodel = new Reportmodel();
  responseDetails = new Responsemodel();
  eWayBillDetails = new Ewaybillmodel();
  selectedLrDetails = new Consignmentmodel();
  keywordLocation = 'dataName';
  createdBy : string = "";
  modifiedBy: string = "";
  rateMethod: string = "";

  step1Active = true;
  step2Active = false;
  step3Active = false;
  
  attach1: string = "";
  gstApi = true; 
  gstLr = false; 
  
  @ViewChild('attachInput', {
    static: true
  }) attachInput: any;

  constructor(private route: Router, private formBuilder: FormBuilder,
    private lrmodel: Consignmentmodel, private lrentryService: ConsignmentService,
    private commonService: CommonService,
    private sharedService: SharedService,
    private toastrService: ToastrService,
    private requestmodel: Requestmodel) {
    this.lrmodel = new Consignmentmodel();
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Consignment/LR Entry");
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
    //this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
   this.maxDate = this.commonService.getCurrentFiscalYear(this.loginDate).eDate.toLocaleDateString('en-CA').toString();
   this.fromDate = this.minDate; 

    var todt = new Date(this.loginDate);
    var maxdt = new Date(this.maxDate);    
    var dt = todt.getDate();
    todt.setDate(dt + 3);

    if(todt>maxdt){
      this.toDate =  this.maxDate ;
    }
    else{
      this.toDate = todt.toLocaleDateString('en-CA').toString();   
    }     

  


    this.sharedService.loading = true;
    
    this.getBranchList();
    this.getGstByList();
    this.getRateList();
    this.getContentList();
    this.getLocationList();
    this.getClassList();
    this.getBusiByList();
    this.getVehicleNoList();
    this.getBillingPartyList();
    this.getVehTypes();
    this.getGstConfig();
    this.getDeliveryTypeList();

    this.sharedService.loading = false;
    
    this.selectedLrDetails = this.lrentryService.getConsignmentDetails();

    this.formUser = this.formBuilder.group({
      bookingPlace  :new FormControl(this.branch, [Validators.required]),
      gcNoteNo  : new FormControl('', [Validators.required]),
      bookingDate : new FormControl(this.loginDate, [Validators.required]),
      bookingStatus : new FormControl('TBB', [Validators.required]),
      rcm_Fcm: new FormControl(''),
      ewayBillEntryType : new FormControl('A', [Validators.required]),
      ewayBillNo : new FormControl('', [Validators.required]),
      ewayBillDate : new FormControl('', [Validators.required]),
      ewayBillExpDate: new FormControl(''),
      invoiceNo        : new FormControl('', [Validators.required]),
      invoiceDate : new FormControl('', [Validators.required]),
      invoiceValue : new FormControl('', [Validators.required]),
      declaredValue : new FormControl('',),    
      fromPlace : new FormControl('', [Validators.required]),    
      toPlace : new FormControl('', [Validators.required]),    
      kms : new FormControl('0',),
      ownTruck : new FormControl('',),    
      truckNo : new FormControl('', [Validators.required, Validators.minLength(2)]),
      billingParty : new FormControl('', [Validators.required]),
      billingBranch : new FormControl(this.branch, [Validators.required]),
      businessBranch : new FormControl(this.branch, [Validators.required]),
      cnorId : new FormControl('',),    
      cnorName : new FormControl('', [Validators.required, Validators.minLength(3)]),
      cnorAdd1 : new FormControl('',),    
      cnorAdd2 : new FormControl('',),    
      cnorAdd3 : new FormControl('',),    
      cnorPin : new FormControl('',),    
      cnorGst : new FormControl('', ),
      cnorMobile : new FormControl('',),    
      cnorEmail : new FormControl('',),  
      cneeId : new FormControl('',),      
      cneeName : new FormControl('', [Validators.required, Validators.minLength(3)]),
      cneeAdd1 : new FormControl('',),    
      cneeAdd2 : new FormControl('',),    
      cneeAdd3 : new FormControl('',),    
      cneePin : new FormControl('',),    
      cneeGst : new FormControl('',),
      cneeMobile : new FormControl('', [Validators.required]),
      cneeEmail : new FormControl('',),    
      shipmentNo : new FormControl('',),    
      shipmentDt : new FormControl('',),  
      poNo : new FormControl('',),    
      poDt : new FormControl('',), 
      deliveryNo: new FormControl('',), 
      deliveryDt : new FormControl('',),   
      classId : new FormControl('', [Validators.required]),
      productId : new FormControl('', [Validators.required]),
      productDesc : new FormControl('',),    
      hsnSac : new FormControl('',),    
      noPackages : new FormControl('',[Validators.required]),    
      kot_Pkgs: new FormControl('',), 
      looseFlag : new FormControl('',),    
      weightType : new FormControl('MT',[Validators.required]), 
      actualWt : new FormControl('',[Validators.required]),    
      senderWt : new FormControl('',[Validators.required]),    
      chargewt : new FormControl('',[Validators.required]),    
      wtDesc :new FormControl('',),    
      vehicleTypeId :new FormControl('', [Validators.required]),
      privateMark : new FormControl('',),    
      bulkYN : new FormControl('',),    
      loadLength : new FormControl('',),    
      loadWidth : new FormControl('',),    
      loadHeight : new FormControl('',),    
      loadCFT : new FormControl('',),    
      rateType : new FormControl('1',),    
      rateDesc : new FormControl('',),    
      gstBy : new FormControl('N',[Validators.required]),
      rateRs : new FormControl('',),    
      freightRs : new FormControl('',),    
      statisticalRs : new FormControl('',),    
      fovRs : new FormControl('',),    
      doorCollRs : new FormControl('',),    
      handlingRs : new FormControl('',),    
      loadingDetnRs : new FormControl('',),    
      enrouteRs : new FormControl('',),    
      miscRs : new FormControl('',),    
      doorDelRs : new FormControl('',),    
      unLoadingRs : new FormControl('',),    
      unLoadingDetnRs : new FormControl('',),    
      extrasRS : new FormControl('',),    
      othersRs : new FormControl('',),    
      subTotalRs : new FormControl('',), 
      gstType: new FormControl('',), 
      sgstPct : new FormControl('0',), 
      sgstAmt  : new FormControl('0',), 
      cgstPct : new FormControl('0',), 
      cgstAmt : new FormControl('0',), 
      igstPct : new FormControl('0',), 
      igstAmt : new FormControl('0',), 
      nonGstAmt1 : new FormControl('',),  
      nonGstAmt1Desc : new FormControl('',),  
      nonGstAmt2 : new FormControl('',),  
      nonGstAmt2Desc : new FormControl('',), 
      gtotalRs : new FormControl('',), 
      vehicleInDt: new FormControl('',),
      vehicleInTime: new FormControl('',),
      vehicleOutDt: new FormControl('',),
      vehicleOutTime: new FormControl('',),
      generalRemarks : new FormControl('',), 
      businessBy : new FormControl('',),   
      workPeriod : new FormControl('',),  
      advanceRs : new FormControl('',),  
      unloadingAddress  : new FormControl('',), 
      delTypeId  : new FormControl('1',), 
      arrayList: this.formBuilder.array([this.createInitialArray()])  , 
    });

    this.formUser.controls["bookingPlace"].disable();
    this.formUser.controls['ewayBillExpDate'].disable();    
    this.formUser.controls["vehicleInDt"].disable();
    this.formUser.controls["vehicleInTime"].disable();
    this.formUser.controls["vehicleOutDt"].disable();
    this.formUser.controls["vehicleOutTime"].disable();
    this.formUser.controls['subTotalRs'].disable(); 
    this.formUser.controls['sgstAmt'].disable(); 
    this.formUser.controls['cgstAmt'].disable(); 
    this.formUser.controls['igstAmt'].disable(); 
    this.formUser.controls['gtotalRs'].disable(); 
    
    this.chkMandatoryRequired("delTypeId");
    this.chkMandatoryRequired("cneeMobile");
    this.chkMandatoryRequired("actualWt");
    this.chkMandatoryRequired("senderWt");
    this.chkMandatoryRequired("chargewt");
    this.chkMandatoryRequired("noPackages");
    this.chkMandatoryRequired("invoiceNo");
    this.chkMandatoryRequired("invoiceValue");
    this.chkMandatoryRequired("invoiceDate");
    this.chkMandatoryRequired("shipmentDt");
    this.chkMandatoryRequired("deliveryDt");
    this.chkMandatoryRequired("truckNo");
    this.chkMandatoryRequired("poDt");  
    this.getDefaultValues("gstBy");
    this.getDefaultValues("gstType");
    this.getDefaultValues("vehicleTypeId");    
    
    if (this.selectedLrDetails.consignmentID != '') {
      this.getCnorList(this.selectedLrDetails.fromPlace);
      this.getCneeList(this.selectedLrDetails.toPlace);
    }

    setTimeout(() => {
      if (this.selectedLrDetails.consignmentID != '') {
        this.attach1 = Constants.UploadFolderPath + 'Lr/attachedfile/' + this.selectedLrDetails.attachedfile;
        this.formUser.patchValue(this.selectedLrDetails);
        this.formUser.patchValue({
          bookingDate: this.commonService.formatDate(this.selectedLrDetails.bookingDate) ,
          ewayBillDate : this.commonService.formatDate(this.selectedLrDetails.ewayBillDate),
          ewayBillExpDate : this.commonService.formatDate(this.selectedLrDetails.ewayBillExpDate),
          invoiceDate : this.commonService.formatDate(this.selectedLrDetails.invoiceDate),   
          shipmentDt : this.commonService.formatDate(this.selectedLrDetails.shipmentDt),   
          fromPlace: this.locationList.find(e => e.dataId == this.selectedLrDetails.fromPlace),
          toPlace: this.locationList.find(e => e.dataId == this.selectedLrDetails.toPlace), 
          billingParty : this.partyList.find(e => e.dataId == this.selectedLrDetails.billingParty),   
          businessBy : this.businessByList.find(e => e.dataId == this.selectedLrDetails.businessBy),           
          cnorId: this.cnorList.find(e => e.dataId == this.selectedLrDetails.cnorId),
          cneeId: this.cneeList.find(e => e.dataId == this.selectedLrDetails.cneeId),         
          vehicleInDt:  this.commonService.formatDate(this.selectedLrDetails.vehicleInDt),           
          vehicleOutDt:  this.commonService.formatDate(this.selectedLrDetails.vehicleOutDt), 
          poDt: this.commonService.formatDate(this.selectedLrDetails.poDt),  
          deliveryDt : this.commonService.formatDate(this.selectedLrDetails.deliveryDt),         
        })      
        
        if(this.selectedLrDetails.ownTruck=='N'){
          this.formUser.patchValue({
            ownTruck: ''             
          })  
        }        
        this.getRateTypeMethod(this.selectedLrDetails.rateType);
        this.formUser.controls['gcNoteNo'].disable();     
        if (this.selectedLrDetails.consignmentID != '0') {
          this.getLrInnerGridList();   
          this.editMode = true;  
          this.createdBy = this.selectedLrDetails.createdBy + " " + this.selectedLrDetails.createdDate;
          this.modifiedBy = this.selectedLrDetails.modifiedBy + " " + this.selectedLrDetails.modifiedDate;           
          this.formUser.controls['ewayBillNo'].disable();                 
          this.formUser.controls['ewayBillEntryType'].disable();        
        }
        else{    
          this.formArray.clear();
          this.formArray.push(this.createInitialArray());
          this.formArray.controls[0].get("ewayBillNo")?.setValue(this.selectedLrDetails.ewayBillNo);
          this.formArray.controls[0].get("ewayBillDate")?.setValue(this.commonService.formatDate(this.selectedLrDetails.ewayBillDate));
          this.formArray.controls[0].get("ewayBillExpDate")?.setValue(this.commonService.formatDate(this.selectedLrDetails.ewayBillExpDate));
          this.formArray.controls[0].get("invNo")?.setValue(this.selectedLrDetails.invoiceNo);
          this.formArray.controls[0].get("invDate")?.setValue(this.commonService.formatDate(this.selectedLrDetails.invoiceDate));
          this.formArray.controls[0].get("invValue")?.setValue(this.selectedLrDetails.invoiceValue);
          this.formArray.controls[0].get("ewayBillNo")?.disable();
          this.formArray.controls[0].get("ewayBillDate")?.disable();
          this.formArray.controls[0].get("ewayBillExpDate")?.disable();
          this.formArray.controls[0].get("invNo")?.disable();
          this.formArray.controls[0].get("invDate")?.disable();
          this.formArray.controls[0].get("invValue")?.disable();     
        }
        
        this.changeEWay(this.selectedLrDetails.ewayBillEntryType);
      }
      else{
        this.changeEWay('A');
        this.onBranchChange();
        this.getFcmRcmConfig();
        this.getRateTypeMethod("1");
        this.formArray.controls[0].get("ewayBillNo")?.disable();
        this.formArray.controls[0].get("ewayBillDate")?.disable();
        this.formArray.controls[0].get("ewayBillExpDate")?.disable();
        this.formArray.controls[0].get("invNo")?.disable();
        this.formArray.controls[0].get("invDate")?.disable();
        this.formArray.controls[0].get("invValue")?.disable();     
      }
    }, 2000);
    
    this.sharedService.loading = false;
  }

  // convenience getter for easy access to contact form fields
  get f() { return this.formUser.controls; }

  get formArray() {
    return this.formUser.get("arrayList") as FormArray;
  }
  
  createInitialArray() {
    return this.formBuilder.group({
      ewayBillNo: ['', []],
      ewayBillDate: ['', []],
      ewayBillExpDate: ['', []],
      invNo: ['', []],
      invDate: ['', []],
      invValue: ['', []],
    });
  }

  chkMandatoryRequired(clm: string){
    this.requestmodel.strRequest = "consignmentadd";
    this.requestmodel.strRequest1 = clm;
    this.commonService.chkMandatoryRequired(this.requestmodel).subscribe((res) => {
      if(res.status){
        if(res.message=="Y"){
          this.formUser.controls[clm].setValidators([Validators.required]);
        }
        else{
          this.formUser.controls[clm].clearValidators(); 
        }
        this.formUser.controls[clm].updateValueAndValidity(); 
        if(res.message=="H"){
          this.formUser.controls[clm].disable();
        }
      };
    });
  }

  getDefaultValues(clm: string){
    this.requestmodel.strRequest = "consignmentadd";
    this.requestmodel.strRequest1 = clm;
    this.commonService.getDefaultValues(this.requestmodel).subscribe((res) => {
      if(res.status){
        this.formUser.patchValue({
          [clm]: res.message
        });
      };
    });
  }
  
  getLrInnerGridList(): void {
    this.requestmodel.strRequest = this.selectedLrDetails.consignmentID;
    this.lrentryService.getLrInnerGridList(this.requestmodel).subscribe((res) => {
      this.lrmodel = res;
      this.formArray.controls[0].get("ewayBillNo")?.disable();
      this.formArray.controls[0].get("ewayBillDate")?.disable();
      this.formArray.controls[0].get("ewayBillExpDate")?.disable();
      this.formArray.controls[0].get("invNo")?.disable();
      this.formArray.controls[0].get("invDate")?.disable();
      this.formArray.controls[0].get("invValue")?.disable();     
      if(res.invList.length>0){
        this.formArray.clear();
      }
      for (let i = 0; i < res.invList.length; i++) {
        this.formArray.push(this.createInitialArray());
        this.formArray.controls[i].get("ewayBillNo")?.setValue(res.invList[i].ewayBillNo);
        this.formArray.controls[i].get("ewayBillDate")?.setValue(this.commonService.formatDate(res.invList[i].ewayBillDate));
        this.formArray.controls[i].get("ewayBillExpDate")?.setValue(this.commonService.formatDate(res.invList[i].ewayBillExpDate));
        this.formArray.controls[i].get("invNo")?.setValue(res.invList[i].invoiceNo);
        this.formArray.controls[i].get("invDate")?.setValue(this.commonService.formatDate(res.invList[i].invoiceDate));
        this.formArray.controls[i].get("invValue")?.setValue(res.invList[i].invoiceValue);
        this.formArray.controls[i].get("ewayBillNo")?.disable();
        this.formArray.controls[i].get("ewayBillDate")?.disable();
        this.formArray.controls[i].get("ewayBillExpDate")?.disable();
        this.formArray.controls[i].get("invNo")?.disable();
        this.formArray.controls[i].get("invDate")?.disable();
        this.formArray.controls[i].get("invValue")?.disable();     
      }        
    });
  }

  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }

  getGstByList(): void {
    this.commonService.getGstByList().subscribe((res) => {
      this.gstByList = res;
    });
  }

  getFcmRcmConfig(): void {
    this.commonService.getFcmRcmConfig().subscribe((res) => {
      if(res.message=="B") {
        this.gstApi=true;
      }
      else{
        this.gstApi=false;
        this.formUser.patchValue({
          rcm_Fcm: res.message,         
        })  
      }
    });
  }

  getGstConfig(): void {
    this.commonService.getGstLrConfig().subscribe((res) => {
      if(res.message=="L") {
        this.gstLr=true;
      }
      else{
        this.gstLr=false;
      }
    });
  }

  getRateList(): void {
    this.commonService.getRateList().subscribe((res) => {
      this.rateList = res;
    });
  }

  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
  }


  getClassList(): void {
    this.commonService.getClassList().subscribe((res) => {
      this.classList = res;
    });
  }

  getBusiByList(): void {
    this.commonService.getEmpList().subscribe((res) => {
      this.businessByList = res;
    });
  }

  getVehicleNoList(): void {
    this.commonService.getVehicleIdList().subscribe((res) => {
      this.vehicleList = res;
    });
  }

  getContentList(): void {
    this.commonService.getContentList().subscribe((res) => {
      this.contentList = res;
    });
  }
  getDeliveryTypeList(): void {
    this.commonService.getDeliveryTypeList().subscribe((res) => {
      this.deliveryList = res;
    });
  }

  getBillingPartyList(): void {
    this.commonService.getBillingPartyList().subscribe((res) => {
      this.partyList = res;
    });
  }

  getVehTypes(): void {
    this.commonService.getVehicleTypeList().subscribe((res) => {
      this.vehicalType = res;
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

  onBranchChange() {
    var selectedData = this.formUser.getRawValue();
    this.requestmodel.strRequest = "CN"
    if (selectedData.bookingPlace == ""){
      this.requestmodel.strRequest1 = this.branch;
    }
    else{
      this.requestmodel.strRequest1 = selectedData.bookingPlace;
    }
    this.requestmodel.strRequest2 = this.year;
    this.requestmodel.strRequest3 = "";

    this.commonService.getDocAutoGenNo(this.requestmodel).subscribe((res: Responsemodel) => {
    //this.lrentryService.getLrNo(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.formUser.patchValue({
          gcNoteNo: this.responseDetails.message
        });
      }
     else{
        this.toastrService.warning(this.responseDetails.message);
      }
    });
  }

  chkLrDuplicate(){
    var selectedData = this.formUser.getRawValue();
    if (selectedData.gcNoteNo==""){
      this.toastrService.warning("GC Note No should not be Blank");
      return;
    }
    else{      
      this.requestmodel.strRequest  = "CN";
      this.requestmodel.strRequest1 = selectedData.bookingPlace;
      this.requestmodel.strRequest2 = this.year;
      this.requestmodel.strRequest3 = "";
      this.requestmodel.strRequest4 = selectedData.gcNoteNo;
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
          this.toastrService.warning(this.responseDetails.message);
          this.formUser.patchValue({
            gcNoteNo:"",
          }); 
        }
      });
    }   
  }

  chkTruck(e: any) {
    if(e.target.checked){
      var selectedData = this.formUser.getRawValue();
      if (selectedData.truckNo==""){
        this.toastrService.warning("Vehicle No should not be Blank");
        return;
      }
      else{
        this.requestmodel.strRequest = selectedData.truckNo.toString().trim();
        this.commonService.checkVehicleNo(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if (this.responseDetails.status) {
            //ignore
          }
          else{
            this.toastrService.warning(this.responseDetails.message);
            this.formUser.patchValue({
              ownTruck:"",
            });   
          }
        });
      }   
    }
  }

  chkTruckNo(e: any) {
    var selectedData = this.formUser.getRawValue();
    if (selectedData.truckNo==""){
      this.toastrService.warning("Vehicle No should not be Blank");
      return;
    }
    
    this.requestmodel.strRequest = selectedData.truckNo.toString().trim();
    this.commonService.checkVehicleNo(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.formUser.patchValue({
          ownTruck:"Y",
          truckNo:selectedData.truckNo.toString().trim()
        });   
      }
      else{
        this.formUser.patchValue({
          ownTruck:"",
          truckNo:selectedData.truckNo.toString().trim()
        });  
      }
    });
  }
      
  changeGstType(e: any) {
    console.log(e.target.value);
    var gsttype = e.target.value; 
    
    this.formUser.patchValue({
      sgstPct:"0",
      cgstPct:"0",
      igstPct:"0",
      sgstAmt:"0",
      cgstAmt:"0",
      igstAmt:"0",
    });    

    if (gsttype == "IG") {   
      this.formUser.controls['sgstPct'].disable();
      this.formUser.controls['cgstPct'].disable();  
      this.formUser.controls['igstPct'].enable(); 
    }    
    else if (gsttype == "SC")  {      
      this.formUser.controls['sgstPct'].enable();
      this.formUser.controls['cgstPct'].enable();  
      this.formUser.controls['igstPct'].disable();  
    }
    else{
      this.formUser.controls['sgstPct'].disable();
      this.formUser.controls['cgstPct'].disable();  
      this.formUser.controls['igstPct'].disable();   
    }    
    this.calculateTotalAmount()
  }

  getRateMethod(e:any){
    this.getRateTypeMethod(e.target.value);
    this.getDefineRate(e.target.value);
    setTimeout(() => {
      this.calcFrt();      
    }, 1500);
  }

  getRateTypeMethod(rate:string){
    this.requestmodel.strRequest = rate;
    this.commonService.getRateTypeMethod(this.requestmodel).subscribe((res: Responsemodel) => {
      if(res.status){
        this.rateMethod = res.message;
      }      
    });
  }

  getDefineRate(rate:string){
    var selectedData = this.formUser.getRawValue();
    this.reportmodel.filterStr = selectedData.billingParty.dataId;
    this.reportmodel.filterStr1 = rate;
    this.reportmodel.filterStr2 = selectedData.bookingDate;
    this.reportmodel.filterStr3 = selectedData.fromPlace.dataId;
    this.reportmodel.search = selectedData.toPlace.dataId;
    this.reportmodel.sortColumn = selectedData.productId;
    this.reportmodel.sortOrder = "";
    this.reportmodel.fromDate = "";
    this.reportmodel.toDate = "";
    this.reportmodel.pageNumber = 0;
    this.reportmodel.pageSize = 0;
    this.formUser.patchValue({
      rateRs: "0",
    }); 

    this.commonService.getDefineRate(this.reportmodel).subscribe((res: Responsemodel) => {
      if(res.status){
        this.formUser.patchValue({
          rateRs: res.message,
        }); 
      }      
    });
  }

  calcFrt(){
    var selectedDataVal= this.formUser.getRawValue();
    var rateRs = 0;
    var freightRs = 0;

     if(selectedDataVal.rateRs!=""){
      rateRs = parseFloat(selectedDataVal.rateRs);
    }
    if(this.rateMethod == "RTF"){
      freightRs = rateRs;
    }
    else if(this.rateMethod == "CRF"){
      var chargewt = 0;
      if(selectedDataVal.chargewt!=""){
        chargewt = parseFloat(selectedDataVal.chargewt);
      }
      freightRs = chargewt * rateRs;
    }
    else if(this.rateMethod == "PRF"){
      var noPackages = 0;
      if(selectedDataVal.noPackages!=""){
        noPackages = parseFloat(selectedDataVal.noPackages);
      }
      freightRs = noPackages * rateRs;
    }   
    else if(this.rateMethod == "KRF"){
      var kms = 0;
      if(selectedDataVal.kms!=""){
        kms = parseFloat(selectedDataVal.kms);
      }
      freightRs = kms * rateRs;
    } 
    else if(this.rateMethod == "KCRF"){
      var kms = 0; var chargewt = 0;
      if(selectedDataVal.kms!=""){
        kms = parseFloat(selectedDataVal.kms);
      }
      if(selectedDataVal.chargewt!=""){
        chargewt = parseFloat(selectedDataVal.chargewt);
      }
      freightRs = chargewt * kms * rateRs;
    } 
    else if(this.rateMethod == "KPRF"){
      var kms = 0; var noPackages = 0;
      if(selectedDataVal.kms!=""){
        kms = parseFloat(selectedDataVal.kms);
      }
      if(selectedDataVal.noPackages!=""){
        noPackages = parseFloat(selectedDataVal.noPackages);
      }
      freightRs = noPackages * kms * rateRs;
    } 

    this.formUser.patchValue({
      freightRs: freightRs.toFixed(2),
    });  
    
    this.calculateTotalAmount();
  }

  calcRate(){
    var selectedDataVal= this.formUser.getRawValue();
    var chargewt = 0;
    var rateRs = 0;
    var freightRs = 0;
    if(selectedDataVal.chargeWt!=""){
      chargewt = parseFloat(selectedDataVal.chargewt);
    }
    if(selectedDataVal.freightRs!=""){
      freightRs = parseFloat(selectedDataVal.freightRs);
    }
    if (chargewt>0){
      rateRs = freightRs / chargewt;
    }    

    this.formUser.patchValue({
      rateRs: rateRs.toFixed(2),
    });   
    
    this.calculateTotalAmount();
  }

  calculateTotalAmount(){
    var subTotalRs = 0;
    var gtotalRs = 0;
    var selectedData = this.formUser.getRawValue();

    var freightRs = selectedData.freightRs != ""? parseFloat(selectedData.freightRs) : 0;
    var statisticalRs = selectedData.statisticalRs != ""? parseFloat(selectedData.statisticalRs) : 0;
    var fovRs = selectedData.fovRs != ""? parseFloat(selectedData.fovRs) : 0;
    var doorCollRs = selectedData.doorCollRs != ""? parseFloat(selectedData.doorCollRs) : 0;
    var handlingRs = selectedData.handlingRs != ""? parseFloat(selectedData.handlingRs) : 0;
    var loadingDetnRs = selectedData.loadingDetnRs != ""? parseFloat(selectedData.loadingDetnRs) : 0;
    var enrouteRs= selectedData.enrouteRs != ""? parseFloat(selectedData.enrouteRs) : 0;
    var miscRs = selectedData.miscRs != ""? parseFloat(selectedData.miscRs) : 0;
    var doorDelRs = selectedData.doorDelRs != ""? parseFloat(selectedData.doorDelRs) : 0;
    var unLoadingRs = selectedData.unLoadingRs != ""? parseFloat(selectedData.unLoadingRs) : 0;
    var unLoadingDetnRs= selectedData.unLoadingDetnRs != ""? parseFloat(selectedData.unLoadingDetnRs) : 0;
    var extrasRS = selectedData.extrasRS != ""? parseFloat(selectedData.extrasRS) : 0;
    var othersRs = selectedData.othersRs != ""? parseFloat(selectedData.othersRs) : 0;
    var nonGstAmt1 = selectedData.nonGstAmt1?selectedData.nonGstAmt1 != ""? parseFloat(selectedData.nonGstAmt1) : 0: 0;
    var nonGstAmt2 = selectedData.nonGstAmt2?selectedData.nonGstAmt2 != ""? parseFloat(selectedData.nonGstAmt2) : 0: 0;
   
    subTotalRs = freightRs + statisticalRs + fovRs + doorCollRs + handlingRs +
                    loadingDetnRs + enrouteRs + miscRs + doorDelRs + unLoadingRs +
                    unLoadingDetnRs + extrasRS + othersRs

    
    var sgstAmt = 0;
    var cgstAmt = 0;
    var igstAmt = 0;

    if (selectedData.gstType == "IG" && selectedData.igstPct!="") {    
      igstAmt = subTotalRs * parseFloat(selectedData.igstPct)/100;
    }    
    else if (selectedData.gstType == "SC")  {  
      if(selectedData.sgstPct!="")  {
        sgstAmt = subTotalRs * parseFloat(selectedData.sgstPct)/100; 
      } 
      if(selectedData.cgstPct!="")  {
        cgstAmt = subTotalRs * parseFloat(selectedData.cgstPct)/100; 
      }   
    }  
      
    gtotalRs = subTotalRs + sgstAmt + cgstAmt + igstAmt + nonGstAmt1 + nonGstAmt2

    this.formUser.patchValue({
      subTotalRs: subTotalRs.toFixed(2),
      sgstAmt:sgstAmt.toFixed(2),
      cgstAmt:cgstAmt.toFixed(2),
      igstAmt:igstAmt.toFixed(2),
      gtotalRs: gtotalRs.toFixed(2),
    });
  }  

  searchGSTDetails(): void {
    var selectedDataValue = this.formUser.getRawValue();
    var ewayBillNo = selectedDataValue.ewayBillNo;
    this.requestmodel.strRequest1 = selectedDataValue.rcm_Fcm;  
    this.requestmodel.strRequest2 = this.branch;  

    if(ewayBillNo != "") {
      this.requestmodel.strRequest = ewayBillNo;        
      this.commonService.checkEwaybillExits(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if(this.responseDetails.status){
          this.commonService.billDetails(this.requestmodel).subscribe((res: any) => {
          var result = res.result;
            if (result.code === 200) {
              this.formUser.controls['ewayBillEntryType'].disable();
              this.eWayBillDetails.result = result;
              var vehicle = this.eWayBillDetails.result.message.vehiclListDetails[0];
              var vehicle_number = vehicle?vehicle.vehicle_number:"";

              this.formUser.patchValue({
                ewayBillDate: this.commonService.formatDate(this.eWayBillDetails.result.message.eway_bill_date),
                ewayBillExpDate: this.commonService.formatDate(this.eWayBillDetails.result.message.eway_bill_valid_date),
                invoiceDate: this.commonService.formatDate(this.eWayBillDetails.result.message.document_date),
                invoiceNo: this.eWayBillDetails.result.message.document_number,
                goodsValue: this.eWayBillDetails.result.message.total_invoice_value.toString(),
                invoiceValue: this.eWayBillDetails.result.message.total_invoice_value.toString(),
               
                cnorName: this.eWayBillDetails.result.message.legal_name_of_consignor,
                cnorAdd1: this.eWayBillDetails.result.message.address1_of_consignor,
                cnorAdd2: this.eWayBillDetails.result.message.address2_of_consignor,
                cnorAdd3: this.eWayBillDetails.result.message.place_of_consignor,    
                cnorPin: this.eWayBillDetails.result.message.pincode_of_consignor,     
                cnorGst: this.eWayBillDetails.result.message.gstin_of_consignor,   
                cneeName: this.eWayBillDetails.result.message.legal_name_of_consignee,
                cneeAdd1: this.eWayBillDetails.result.message.address1_of_consignee,
                cneeAdd2: this.eWayBillDetails.result.message.address2_of_consignee,
                cneeAdd3: this.eWayBillDetails.result.message.place_of_consignee,  
                cneePin: this.eWayBillDetails.result.message.pincode_of_consignee,               
                cneeGst: this.eWayBillDetails.result.message.gstin_of_consignee,
                truckNo: vehicle_number.toString().trim(),
              });
              this.formArray.controls[0].get("ewayBillNo")?.setValue(this.eWayBillDetails.result.message.eway_bill_number);
              this.formArray.controls[0].get("ewayBillDate")?.setValue(this.commonService.formatDate((this.eWayBillDetails.result.message.eway_bill_date)));
              this.formArray.controls[0].get("ewayBillExpDate")?.setValue(this.commonService.formatDate((this.eWayBillDetails.result.message.eway_bill_valid_date)));
              this.formArray.controls[0].get("invNo")?.setValue(this.eWayBillDetails.result.message.document_number);
              this.formArray.controls[0].get("invDate")?.setValue(this.commonService.formatDate((this.eWayBillDetails.result.message.document_date)));
              this.formArray.controls[0].get("invValue")?.setValue(this.eWayBillDetails.result.message.total_invoice_value.toString());
              this.formArray.push(this.createInitialArray());
            }
            else{              
              this.toastrService.warning("Please Enter Valid Eway bill no");  
              this.formUser.patchValue({
                ewayBillDate: "",
                ewayBillExpDate:  "",
                invoiceDate: "",
                invoiceNo:  "",
                goodsValue:  "",               
                cnorName:  "",
                cneeName:  "",
                cneeAdd1:  "",
                cneeAdd2:  "",
                cneeAdd3:  "",
                cnorGst:  "",     
                cneeGst:  "",
                vehicleNo:  "",
              });
            }
          });
        }
        else{
          this.formUser.patchValue({
            ewayBillNo:"",
          });
          this.toastrService.warning("Eway bill no already exists in database");
          return
        }
      });
    }    
  }

  fillgrid(){    
    var selectedDataValue = this.formUser.getRawValue();
    if(selectedDataValue.arrayList.length==0){
      this.formArray.push(this.createInitialArray());
    }
    this.formArray.controls[0].get("ewayBillNo")?.setValue(selectedDataValue.ewayBillNo);
    this.formArray.controls[0].get("ewayBillDate")?.setValue(selectedDataValue.ewayBillDate);
    this.formArray.controls[0].get("ewayBillExpDate")?.setValue(selectedDataValue.ewayBillExpDate);
    this.formArray.controls[0].get("invNo")?.setValue(selectedDataValue.invoiceNo);
    this.formArray.controls[0].get("invDate")?.setValue(selectedDataValue.invoiceDate);
    this.formArray.controls[0].get("invValue")?.setValue(selectedDataValue.invoiceValue);
  }

  searchGSTDetailsForGrid(e:any,i: number): void {
    
    var selectedDataValue = this.formUser.getRawValue();
 if(selectedDataValue.ewayBillEntryType=="A"){
    var ewayBillNo = e.target.value;
    this.requestmodel.strRequest1 = selectedDataValue.rcm_Fcm;  
    this.requestmodel.strRequest2 = this.branch;  

    if(ewayBillNo != "") {
      this.requestmodel.strRequest = ewayBillNo;        
      this.commonService.checkEwaybillExits(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if(this.responseDetails.status){
          this.commonService.billDetails(this.requestmodel).subscribe((res: any) => {
          var result = res.result;
            if (result.code === 200) {
              this.formUser.controls['ewayBillEntryType'].disable();
              this.eWayBillDetails.result = result;

             
              this.formArray.controls[i].get("ewayBillNo")?.setValue(this.eWayBillDetails.result.message.eway_bill_number);
              this.formArray.controls[i].get("ewayBillDate")?.setValue(this.commonService.formatDate((this.eWayBillDetails.result.message.eway_bill_date)));
              this.formArray.controls[i].get("ewayBillExpDate")?.setValue(this.commonService.formatDate((this.eWayBillDetails.result.message.eway_bill_valid_date)));
              this.formArray.controls[i].get("invNo")?.setValue(this.eWayBillDetails.result.message.document_number);
              this.formArray.controls[i].get("invDate")?.setValue(this.commonService.formatDate((this.eWayBillDetails.result.message.document_date)));
              this.formArray.controls[i].get("invValue")?.setValue(this.eWayBillDetails.result.message.total_invoice_value.toString());
              this.formArray.push(this.createInitialArray());
            }
            else{  
              this.formArray.controls[i].get("ewayBillNo")?.setValue('');            
              this.toastrService.warning("Please Enter Valid Eway bill no");  
             
            }
          });
        }
        else{
           this.formArray.controls[i].get("ewayBillNo")?.setValue('');
          this.toastrService.warning("Eway bill no already exists in database");
          return
        }
      });
    } 
   }
     
  }


  selectCnorEvent(item: any) {
    // do something with selected item
    this.requestmodel.strRequest = item.dataId;        
    this.commonService.getCnorCneeDetails(this.requestmodel).subscribe((res: any) => {
      this.formUser.patchValue({       
        cnorName: item.dataName,
        cnorAdd1: res.cneeAdd1,
        cnorAdd2: res.cneeAdd2,
        cnorAdd3: res.cneeAdd3,   
        cnorPin: res.cneePin,   
        cnorGst:  res.cneeGst,  
        cnorMobile:  res.cneeMobile,
        cnorEmail:  res.cneeEmail, 
      });
    })
  }

  selectCneeEvent(item: any) {
    // do something with selected item
    this.requestmodel.strRequest = item.dataId;        
    this.commonService.getCnorCneeDetails(this.requestmodel).subscribe((res: any) => {
      this.formUser.patchValue({  
        cneeName: item.dataName,
        cneeAdd1: res.cneeAdd1,
        cneeAdd2: res.cneeAdd2,
        cneeAdd3: res.cneeAdd3,    
        cneePin: res.cneePin,   
        cneeGst: res.cneeGst,   
        cneeMobile: res.cneeMobile,
        cneeEmail: res.cneeEmail,
      });
    })
  }
   

  onChangeSearch(search: string) {
    // do something with selected item
  }

  onFocused(e: any) {
    // do something
  }
  
  startWithFilter = function (partyList: Dropdownmodel[], query: string): any[] {
    return partyList.filter(x => x.dataName.toLowerCase().includes(query.toLowerCase()));    
  };


  addItem(index: number): void {
    var selectedDataVal= this.formUser.getRawValue();

    if (selectedDataVal.arrayList[index].invNo != "" && selectedDataVal.arrayList[index].invDate != "" 
    && selectedDataVal.arrayList[index].invValue != "") {
      this.formArray.push(this.createInitialArray()); 
    }
    else {
      this.toastrService.warning("Please select Required Fields ");
      return;
    } 
  }

  removeItem(index: number){ 
    if (confirm("Are you sure, you want to delete this row?")) {
    this.formArray.removeAt(index);   }
  }
 

  changeEWay(selectedValue: string) {
    this.gstSearch = false;
    
    this.formUser.controls['ewayBillNo'].disable();
    this.formUser.controls['ewayBillDate'].disable();
    this.formUser.controls['ewayBillExpDate'].disable();
    this.formUser.controls['cnorName'].disable();
    this.formUser.controls['cnorAdd1'].disable();
    this.formUser.controls['cnorAdd2'].disable();
    this.formUser.controls['cnorAdd3'].disable();
    this.formUser.controls['cnorPin'].disable();
    this.formUser.controls['cnorGst'].disable();
    this.formUser.controls['cneeName'].disable();
    this.formUser.controls['cneeAdd1'].disable();
    this.formUser.controls['cneeAdd2'].disable();
    this.formUser.controls['cneeAdd3'].disable();
    this.formUser.controls['cneePin'].disable();
    this.formUser.controls['cneeGst'].disable();
    this.formUser.controls['kms'].disable();
    this.formUser.controls['ewayBillDate'].disable();
    this.formUser.controls['ewayBillExpDate'].disable();
    this.formUser.controls['invoiceNo'].disable();
    this.formUser.controls['invoiceDate'].disable();
    this.formUser.controls['invoiceValue'].disable();
    if (selectedValue === "E") {
      //Remove field validation
      this.formUser.controls['ewayBillNo'].clearValidators();
      this.formUser.controls['ewayBillDate'].clearValidators();
      this.formUser.controls['ewayBillExpDate'].clearValidators();
      this.formUser.controls['invoiceNo'].clearValidators();
      this.formUser.controls['invoiceDate'].clearValidators();
      this.formUser.controls['invoiceValue'].clearValidators();
      this.formUser.controls['truckNo'].clearValidators();
     // this.formUser.controls['productId'].clearValidators();
      this.formUser.controls['productId'].setValidators([Validators.required]);
      this.formUser.controls['rateType'].clearValidators();
    }
    if (selectedValue === "M" || selectedValue === "A") {
      this.formUser.controls['ewayBillNo'].setValidators([Validators.required]);
      this.formUser.controls['ewayBillDate'].setValidators([Validators.required]);
      this.formUser.controls['ewayBillExpDate'].setValidators([Validators.required]);
      this.formUser.controls['invoiceNo'].setValidators([Validators.required]);
      this.formUser.controls['invoiceDate'].setValidators([Validators.required]);
      this.formUser.controls['invoiceValue'].setValidators([Validators.required]);
      this.formUser.controls['truckNo'].setValidators([Validators.required]);
      this.formUser.controls['productId'].setValidators([Validators.required]);
      this.formUser.controls['rateType'].setValidators([Validators.required]);       
    }
    this.formUser.controls['ewayBillNo'].updateValueAndValidity();
    this.formUser.controls['ewayBillDate'].updateValueAndValidity();
    this.formUser.controls['ewayBillExpDate'].updateValueAndValidity();
    this.formUser.controls['invoiceNo'].updateValueAndValidity();
    this.formUser.controls['invoiceDate'].updateValueAndValidity();
    this.formUser.controls['invoiceValue'].updateValueAndValidity();
    this.formUser.controls['truckNo'].updateValueAndValidity();
    this.formUser.controls['productId'].updateValueAndValidity();
    this.formUser.controls['rateType'].updateValueAndValidity();
    this.chkMandatoryRequired("truckNo");

    if (selectedValue === "A") {
      this.gstSearch = true;
      this.formUser.controls['ewayBillNo'].enable();
    }
    else{
      this.formUser.controls['cnorName'].enable();
      this.formUser.controls['cnorAdd1'].enable();
      this.formUser.controls['cnorAdd2'].enable();
      this.formUser.controls['cnorAdd3'].enable();
      this.formUser.controls['cnorPin'].enable();
      this.formUser.controls['cnorGst'].enable();
      this.formUser.controls['cneeName'].enable();
      this.formUser.controls['cneeAdd1'].enable();
      this.formUser.controls['cneeAdd2'].enable();
      this.formUser.controls['cneeAdd3'].enable();
      this.formUser.controls['cneePin'].enable();
      this.formUser.controls['cneeGst'].enable();
      this.formUser.controls['kms'].enable();
      this.formUser.controls['invoiceNo'].enable();
      this.formUser.controls['invoiceDate'].enable();
      this.formUser.controls['invoiceValue'].enable();  
    }
    if(selectedValue === "M"){      
      this.formUser.controls['ewayBillNo'].enable();
      this.formUser.controls['ewayBillDate'].enable();
      this.formUser.controls['ewayBillExpDate'].enable();
    }
  }

  
  deleteLrForm(): void {
    if(this.selectedLrDetails.consignmentID != '' && this.selectedLrDetails.consignmentID!='0' ){      
      this.sharedService.loading = true;
      this.requestmodel.strRequest = this.selectedLrDetails.consignmentID;
      this.requestmodel.strRequest1 = this.loggedInUserID;
      if (confirm("Are you sure, you want to delete this?")) {
            this.lrentryService.consignmentDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if (this.responseDetails.status) {
              this.toastrService.success(this.responseDetails.message);
              this.formUser.reset();
              this.route.navigate(['/consignmentlist']);
            }
            else {
              this.toastrService.warning(this.responseDetails.message);
            }    
        });
      }      
      this.sharedService.loading = false;
    }
  }

  exit(): void {
    if(this.selectedLrDetails.consignmentID=='0') {
      this.route.navigate(['/dprtempgclist']);
    }else{
      this.route.navigate(['/consignmentlist']);
    }
  }

  submitLrDetailsForm(): void {
    if (this.formUser.invalid) {
      this.toastrService.warning("Please enter mandatory fields");

      const controls = this.formUser.controls;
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
    
    var selectedDataValue = this.formUser.getRawValue();

    let bookingDate = new Date(selectedDataValue.bookingDate);
    let maxdt = new Date(this.toDate);
    let mindt = new Date(this.minDate);

    if (maxdt<bookingDate || bookingDate<mindt) {
      this.toastrService.warning("Booking date must be with in the Fin Year");
      return;
    }


    if (selectedDataValue.fromPlace.dataId) {
      //ignore
    }
    else{
      this.toastrService.warning(" From Place is Invalid");
      return;
    }

    if (selectedDataValue.toPlace.dataId) {
      //ignore
    }
    else{
      this.toastrService.warning(" To Place is Invalid");
      return;
    }

    if (selectedDataValue.billingParty.dataId) {
      //ignore
    }
    else{
      this.toastrService.warning(" Billing Party is Invalid");
      return;
    }
    if(selectedDataValue.invoiceNo!="" || selectedDataValue.invoiceDate!="" || selectedDataValue.invoiceValue!=""){
      if(selectedDataValue.invoiceNo==""){
        this.toastrService.warning(" Invoice No is Invalid");
        return;
      }
      if(selectedDataValue.invoiceDate==""){
        this.toastrService.warning(" Invoice Date is Invalid");
        return;
      }
      if(selectedDataValue.invoiceValue==""){
        this.toastrService.warning(" Invoice Value is Invalid");
        return;
      }
    }
    //new added for advance rs check
    const advance = parseFloat(selectedDataValue.advanceRs) || 0;
    const netTotal = parseFloat(selectedDataValue.gtotalRs) || 0;

    if ( advance>netTotal) 
    {
      this.toastrService.warning("Advance amount cannot be greater than Net Total");
      return;
    }
    if(this.gstLr && selectedDataValue.gstBy == "F"){
      if(selectedDataValue.gstType=="" ||  selectedDataValue.gstType=="NA") {
        this.toastrService.warning("Please select GST Type");
        return;
      }
      if(selectedDataValue.gstType=="SC" && (parseFloat(selectedDataValue.sgstAmt)==0 || parseFloat(selectedDataValue.cgstAmt)==0)) {
        this.toastrService.warning("Please enter SGST and CGST Amt");
        return;
      } 
      if(selectedDataValue.gstType=="IG" && parseFloat(selectedDataValue.igstAmt)==0) {
        this.toastrService.warning("Please enter IGST Amt");
        return;
      }     
    }
    
    var indt = "", outdt ="";
    indt = selectedDataValue.vehicleInDt?selectedDataValue.vehicleInDt :"";  
    indt = indt + " " + (selectedDataValue.vehicleInTime?selectedDataValue.vehicleInTime:"");  
    outdt = selectedDataValue.vehicleOutDt?selectedDataValue.vehicleOutDt :"";  
    outdt = outdt + " " + (selectedDataValue.vehicleOutTime?selectedDataValue.vehicleOutTime:"");  
    

    this.sharedService.loading = true;
    this.formSubmitted = true;
    this.lrmodel.consignmentID = this.selectedLrDetails.consignmentID=='0'? "":this.selectedLrDetails.consignmentID;
    this.lrmodel.bookingPlace = selectedDataValue.bookingPlace;
    this.lrmodel.gcNoteNo = selectedDataValue.gcNoteNo;
    this.lrmodel.bookingDate = selectedDataValue.bookingDate;
    this.lrmodel.bookingStatus = selectedDataValue.bookingStatus;
    this.lrmodel.rcm_Fcm = selectedDataValue.rcm_Fcm;
    this.lrmodel.ewayBillEntryType = selectedDataValue.ewayBillEntryType;
    this.lrmodel.ewayBillNo = selectedDataValue.ewayBillNo;
    this.lrmodel.ewayBillDate = selectedDataValue.ewayBillDate;
    this.lrmodel.ewayBillExpDate = selectedDataValue.ewayBillExpDate;
    this.lrmodel.invoiceNo   = selectedDataValue.invoiceNo;
    this.lrmodel.invoiceDate = selectedDataValue.invoiceDate;
    this.lrmodel.invoiceValue = selectedDataValue.invoiceValue;
    this.lrmodel.declaredValue = selectedDataValue.declaredValue;    
    this.lrmodel.fromPlace = selectedDataValue.fromPlace.dataId;
    this.lrmodel.toPlace = selectedDataValue.toPlace.dataId;
    this.lrmodel.kms = selectedDataValue.kms;
    this.lrmodel.ownTruck = selectedDataValue.ownTruck?'Y':'N';
    this.lrmodel.truckNo = selectedDataValue.truckNo;
    this.lrmodel.billingParty = selectedDataValue.billingParty ? selectedDataValue.billingParty.dataId : "0";
    this.lrmodel.billingBranch = selectedDataValue.billingBranch;
    this.lrmodel.businessBy = selectedDataValue.businessBy?selectedDataValue.businessBy.dataId:"0";
    this.lrmodel.businessBranch = selectedDataValue.businessBranch;
    this.lrmodel.cnorId = selectedDataValue.cnorId? selectedDataValue.cnorId.dataId : "0";
    this.lrmodel.cnorName = selectedDataValue.cnorName;
    this.lrmodel.cnorAdd1 = selectedDataValue.cnorAdd1;
    this.lrmodel.cnorAdd2 = selectedDataValue.cnorAdd2;
    this.lrmodel.cnorAdd3 = selectedDataValue.cnorAdd3;
    this.lrmodel.cnorPin = selectedDataValue.cnorPin?selectedDataValue.cnorPin.toString():"";
    this.lrmodel.cnorEmail = selectedDataValue.cnorEmail;
    this.lrmodel.cnorMobile = selectedDataValue.cnorMobile;
    this.lrmodel.cnorGst = selectedDataValue.cnorGst;
    this.lrmodel.cneeId = selectedDataValue.cneeId? selectedDataValue.cneeId.dataId : "0";
    this.lrmodel.cneeName = selectedDataValue.cneeName;
    this.lrmodel.cneeAdd1 = selectedDataValue.cneeAdd1;
    this.lrmodel.cneeAdd2 = selectedDataValue.cneeAdd2;
    this.lrmodel.cneeAdd3 = selectedDataValue.cneeAdd3;
    this.lrmodel.cneePin = selectedDataValue.cneePin?selectedDataValue.cneePin.toString():"";
    this.lrmodel.cneeEmail = selectedDataValue.cneeEmail;
    this.lrmodel.cneeMobile = selectedDataValue.cneeMobile;
    this.lrmodel.cneeGst = selectedDataValue.cneeGst;
    this.lrmodel.classId = selectedDataValue.classId;
    this.lrmodel.productId = selectedDataValue.productId;
    this.lrmodel.productDesc = selectedDataValue.productDesc;
    this.lrmodel.hsnSac = "";
    this.lrmodel.noPackages = selectedDataValue.noPackages.toString();
    this.lrmodel.kot_Pkgs = selectedDataValue.kot_Pkgs.toString();
    this.lrmodel.looseFlag = "N";
    this.lrmodel.weightType = selectedDataValue.weightType;
    this.lrmodel.actualWt = selectedDataValue.actualWt?selectedDataValue.actualWt.toString():"";
    this.lrmodel.senderWt = selectedDataValue.senderWt?selectedDataValue.senderWt.toString():"";
    this.lrmodel.chargewt = selectedDataValue.chargewt?selectedDataValue.chargewt.toString():"";
    this.lrmodel.wtDesc = "";  
    this.lrmodel.vehicleTypeId = selectedDataValue.vehicleTypeId; 
    this.lrmodel.shipmentNo = selectedDataValue.shipmentNo;
    this.lrmodel.shipmentDt = selectedDataValue.shipmentDt;        
    this.lrmodel.poNo = selectedDataValue.poNo; 
    this.lrmodel.poDt = selectedDataValue.poDt; 
    this.lrmodel.deliveryNo = selectedDataValue.deliveryNo;
    this.lrmodel.deliveryDt = selectedDataValue.deliveryDt;
    this.lrmodel.privateMark = selectedDataValue.privateMark ;  
    this.lrmodel.bulkYN = selectedDataValue.bulkYN?'Y':'N';
    this.lrmodel.loadLength = selectedDataValue.loadLength?selectedDataValue.loadLength.toString():"";
    this.lrmodel.loadWidth = selectedDataValue.loadWidth?selectedDataValue.loadWidth.toString():"";
    this.lrmodel.loadHeight = selectedDataValue.loadHeight?selectedDataValue.loadHeight.toString():"";
    this.lrmodel.loadCFT = selectedDataValue.loadCFT?selectedDataValue.loadCFT.toString():"";
    this.lrmodel.rateType = selectedDataValue.rateType;  
    this.lrmodel.rateDesc = "";  
    this.lrmodel.gstBy = selectedDataValue.gstBy;    
    this.lrmodel.rateRs = selectedDataValue.rateRs ? selectedDataValue.rateRs.toString() : "0";
    this.lrmodel.freightRs = selectedDataValue.freightRs ? selectedDataValue.freightRs.toString() : "0";
    this.lrmodel.statisticalRs = selectedDataValue.statisticalRs ? selectedDataValue.statisticalRs.toString() : "0";
    this.lrmodel.fovRs= selectedDataValue.fovRs ? selectedDataValue.fovRs.toString() : "0";
    this.lrmodel.doorCollRs = selectedDataValue.doorCollRs ? selectedDataValue.doorCollRs.toString() : "0";
    this.lrmodel.handlingRs = selectedDataValue.handlingRs ? selectedDataValue.handlingRs.toString() : "0";    
    this.lrmodel.loadingDetnRs= selectedDataValue.loadingDetnRs ? selectedDataValue.loadingDetnRs.toString() : "0";
    this.lrmodel.enrouteRs = selectedDataValue.enrouteRs ? selectedDataValue.enrouteRs : "0";
    this.lrmodel.miscRs = selectedDataValue.miscRs ? selectedDataValue.miscRs.toString() : "0";
    this.lrmodel.doorDelRs = selectedDataValue.doorDelRs ? selectedDataValue.doorDelRs.toString() : "0";
    this.lrmodel.unLoadingRs = selectedDataValue.unLoadingRs ? selectedDataValue.unLoadingRs.toString() : "0";
    this.lrmodel.unLoadingDetnRs = selectedDataValue.unLoadingDetnRs ? selectedDataValue.unLoadingDetnRs.toString() : "0";
    this.lrmodel.extrasRS = selectedDataValue.extrasRS ? selectedDataValue.extrasRS.toString() : "0";
    this.lrmodel.othersRs = selectedDataValue.othersRs ? selectedDataValue.othersRs.toString() : "0";
    this.lrmodel.subTotalRs = selectedDataValue.subTotalRs ? selectedDataValue.subTotalRs.toString() : "0"; 
    this.lrmodel.gstType   = selectedDataValue.gstType =="" ? "NA":selectedDataValue.gstType.toString();         
    this.lrmodel.sgstPct   = selectedDataValue.sgstPct ? selectedDataValue.sgstPct.toString() : "0";       
    this.lrmodel.sgstAmt   = selectedDataValue.sgstAmt ? selectedDataValue.sgstAmt.toString() : "0";         
    this.lrmodel.cgstPct   = selectedDataValue.cgstPct ? selectedDataValue.cgstPct.toString() : "0";         
    this.lrmodel.cgstAmt   = selectedDataValue.cgstAmt ? selectedDataValue.cgstAmt.toString() : "0";         
    this.lrmodel.igstPct   = selectedDataValue.igstPct ? selectedDataValue.igstPct.toString() : "0";         
    this.lrmodel.igstAmt   = selectedDataValue.igstAmt ? selectedDataValue.igstAmt.toString() : "0";  
    this.lrmodel.nonGstAmt1  = selectedDataValue.nonGstAmt1 ? selectedDataValue.nonGstAmt1.toString() : "0"; 
    this.lrmodel.nonGstAmt1Desc  = selectedDataValue.nonGstAmt1Desc?selectedDataValue.nonGstAmt1Desc.toString().toUpperCase():"";
    this.lrmodel.nonGstAmt2  = selectedDataValue.nonGstAmt2 ? selectedDataValue.nonGstAmt2.toString() : "0"; 
    this.lrmodel.nonGstAmt2Desc  = selectedDataValue.nonGstAmt2Desc?selectedDataValue.nonGstAmt2Desc.toString().toUpperCase():"";
    this.lrmodel.generalRemarks = selectedDataValue.generalRemarks?selectedDataValue.generalRemarks.toString().toUpperCase():"";
    this.lrmodel.workPeriod = selectedDataValue.workPeriod?selectedDataValue.workPeriod.toString().toUpperCase():"";
    this.lrmodel.unloadingAddress  = selectedDataValue.unloadingAddress?selectedDataValue.unloadingAddress.toString().toUpperCase():"";
    this.lrmodel.ldReportingDateTime = indt;
    this.lrmodel.despatchDateTime = outdt;
    this.lrmodel.gtotalRs = selectedDataValue.gtotalRs?selectedDataValue.gtotalRs.toString():"";
    this.lrmodel.advanceRs= selectedDataValue.advanceRs ? selectedDataValue.advanceRs.toString() : "0";     
    this.lrmodel.yearId = this.year;
    this.lrmodel.loggedInUser = this.loggedInUserID;
    this.lrmodel.delTypeId = selectedDataValue.delTypeId; 
    this.lrmodel.invList = [];
    for (let i = 0; i < selectedDataValue.arrayList.length; i++) {
      if (selectedDataValue.arrayList[i].invNo != "" && selectedDataValue.arrayList[i].invDate != "" 
        && selectedDataValue.arrayList[i].invValue != "") {
        this.lrmodel.invList.push({
          'consignmentID': '',
          'ewayBillNo': selectedDataValue.arrayList[i].ewayBillNo,
          'ewayBillDate': selectedDataValue.arrayList[i].ewayBillDate,
          'ewayBillExpDate': selectedDataValue.arrayList[i].ewayBillExpDate,
          'invoiceNo': selectedDataValue.arrayList[i].invNo,
          'invoiceDate': selectedDataValue.arrayList[i].invDate,
          'invoiceValue': selectedDataValue.arrayList[i].invValue,
          'deliveryNo': '',
        });
      }
    }

    let formData = new FormData();
    formData.append('attachedfile', this.attachInput.nativeElement.files[0]);
    formData.append('datadetails', JSON.stringify(this.lrmodel));
     
    this.lrentryService.consignmentDetailsSubmitted(formData).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (res.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        if(this.selectedLrDetails.consignmentID=='0') {
          this.route.navigate(['/dprtempgclist']);
        }else{
          this.route.navigate(['/consignmentlist']);
        }
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }
    });

    this.sharedService.loading = false;
  }

  nextStep(index: number): void {
    if (index === 1) {
      this.step1Active = true;
      this.step2Active = false;
      this.step3Active = false;
    }
    if (index === 2) {
      this.step1Active = false;
      this.step2Active = true;
      this.step3Active = false;
    }
    if (index === 3) {
      this.step1Active = false;
      this.step2Active = false;
      this.step3Active = true;
    }
  }

}