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
import { Constants } from 'src/app/common/constants';

@Component({
  selector: 'app-consignmentparceladd',
  templateUrl: './consignmentparceladd.component.html',
  styleUrls: ['./consignmentparceladd.component.css']
})
export class ConsignmentparceladdComponent implements OnInit {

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
  cnorAdd1var: string = '';
  cnorAdd2var: string = '';
  cnorAdd3var: string = '';
  cnorPinvar: string = '';
  cnorGstvar: string = '';
  cneeAdd1var: string = '';
  cneeAdd2var: string = '';
  cneePinvar: string = '';
  cneeAdd3var: string = '';
  cneeGstvar: string = '';
  rcmfcmvar: string = '';
  apiSearch = true;
  gstApi= true; 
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
  classList: Dropdownmodel[] = [];
  businessByList: Dropdownmodel[] = [];
  cneeList: Dropdownmodel[] = [];
  cnorList: Dropdownmodel[] = [];

  responseDetails = new Responsemodel();
  resDetails = new Responsemodel();
  eWayBillDetails = new Ewaybillmodel();
  selectedLrDetails = new Consignmentmodel();
  keywordLocation = 'dataName';
  createdBy : string = "";
  modifiedBy: string = "";

  step1Active = true;
  step2Active = false;
  step3Active = false;
  
  attach1: string = "";
  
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
      .find((aa: { menuName: string; }) => aa.menuName === "Consignment (Lite)");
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

    this.sharedService.loading = false;
    
    this.selectedLrDetails = this.lrentryService.getConsignmentDetails();

    this.formUser = this.formBuilder.group({
      bookingPlace  :new FormControl(this.branch, [Validators.required]),
      gcNoteNo  : new FormControl('', [Validators.required]),
      bookingDate : new FormControl(this.loginDate, [Validators.required]),
      ewayBillEntryType : new FormControl('A', [Validators.required]),
      ewayBillNo : new FormControl('', [Validators.required]),
      ewayBillDate : new FormControl('', [Validators.required]),
      ewayBillExpDate: new FormControl(''),
      invoiceNo        : new FormControl('', [Validators.required]),
      invoiceDate : new FormControl('', [Validators.required]),
      invoiceValue : new FormControl('', [Validators.required]),
      fromPlace : new FormControl('', [Validators.required]),    
      toPlace : new FormControl('', [Validators.required]),    
      kms : new FormControl('0',), 
      truckNo : new FormControl('',),    
      billingParty : new FormControl('', [Validators.required]),
      billingBranch : new FormControl(this.branch, ),
      businessBranch : new FormControl(this.branch, [Validators.required]),
      cnorId : new FormControl('',),    
      cnorName : new FormControl('', [Validators.required]),
      cneeId : new FormControl('',),      
      cneeName : new FormControl('', [Validators.required]),
      classId : new FormControl('', [Validators.required]),
      productId : new FormControl('', [Validators.required]),
      productDesc : new FormControl('',),    
      hsnSac : new FormControl('',),    
      noPackages : new FormControl('',),    
      looseFlag : new FormControl('',),    
      weightType : new FormControl('MT',), 
      actualWt : new FormControl('',),     
      chargewt : new FormControl('',),    
      wtDesc :new FormControl('',),    
      privateMark : new FormControl('',),    
      bulkYN : new FormControl('',),    
      loadLength : new FormControl('',),    
      loadWidth : new FormControl('',),    
      loadHeight : new FormControl('',),    
      loadCFT : new FormControl('',),    
      rateType : new FormControl('1',),  
      generalRemarks : new FormControl('',), 
      businessBy : new FormControl('',),    
      arrayList: this.formBuilder.array([this.createInitialArray()])  , 
    });

    this.formUser.controls["bookingPlace"].disable();
    this.formUser.controls['ewayBillExpDate'].disable();   
    this.formUser.controls['cnorName'].disable();
    this.formUser.controls['cneeName'].disable();
   // this.formUser.controls['subTotalRs'].disable(); 
   // this.formUser.controls['gtotalRs'].disable(); 
    //this.getDefaultBookingType();
    this.getFcmRcmConfig(); 
    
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
        })      
        
        if(this.selectedLrDetails.ownTruck=='N'){
          this.formUser.patchValue({
            ownTruck: ''             
          })  
        }     
                
        this.editMode = true;  
        this.formUser.controls["gcNoteNo"].disable();
        this.formUser.controls['ewayBillEntryType'].disable();  
        this.createdBy = this.selectedLrDetails.createdBy + " " + this.selectedLrDetails.createdDate;
        this.modifiedBy = this.selectedLrDetails.modifiedBy + " " + this.selectedLrDetails.modifiedDate;    
        this.cnorAdd1var = this.selectedLrDetails.cnorAdd1;
        this.cnorAdd2var = this.selectedLrDetails.cnorAdd2;
        this.cnorAdd3var = this.selectedLrDetails.cnorAdd3;   
        this.cnorPinvar = this.selectedLrDetails.cnorPin;      
        this.cnorGstvar = this.selectedLrDetails.cnorGst; 
        this.cneeAdd1var = this.selectedLrDetails.cneeAdd1; 
        this.cneeAdd2var = this.selectedLrDetails.cneeAdd2; 
        this.cneeAdd3var = this.selectedLrDetails.cneeAdd3; 
        this.cneePinvar = this.selectedLrDetails.cneePin;               
        this.cneeGstvar = this.selectedLrDetails.cneeGst; 
        this.rcmfcmvar = this.selectedLrDetails.rcm_Fcm; 
        
        this.changeEWay(this.selectedLrDetails.ewayBillEntryType);
      }
      else{
        this.changeEWay('A');
        this.onBranchChange();
      }
          
      this.getFcmRcmConfig();
    }, 2000);
    
    this.sharedService.loading = false;
  }

  // convenience getter for easy access to contact form fields
  get f() { return this.formUser.controls; }
///////////new added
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
  ///////////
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

  getRateList(): void {
    this.commonService.getRateList().subscribe((res) => {
      this.rateList = res;
    });
  }
  
  getContentList(): void {
    this.commonService.getContentList().subscribe((res) => {
      this.contentList = res;
    });
  }

  getBillingPartyList(): void {
    this.commonService.getBillingPartyList().subscribe((res) => {
      this.partyList = res;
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


  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
  }
  
  getVehTypes(): void {
    this.commonService.getVehicleTypeList().subscribe((res) => {
      this.vehicalType = res;
    });
  }  
 
  onBranchChange() {
    var selectedData = this.formUser.getRawValue();
    if (selectedData.bookingPlace==""){
      this.requestmodel.strRequest = this.branch;
    }
    else{
      this.requestmodel.strRequest = selectedData.bookingPlace;
    }
    this.requestmodel.strRequest1 = this.year;
    this.requestmodel.strRequest2 = "";

    this.lrentryService.getLrNo(this.requestmodel).subscribe((res: Responsemodel) => {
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
      this.requestmodel.strRequest = selectedData.bookingPlace;
      this.requestmodel.strRequest1 = selectedData.gcNoteNo;
      this.requestmodel.strRequest2 = "";
      this.lrentryService.checkDuplicateLr(this.requestmodel).subscribe((res: Responsemodel) => {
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

  chkTruckNo(e: any) {
    var selectedData = this.formUser.getRawValue();
    if (selectedData.truckNo==""){
      this.toastrService.warning("Vehicle No should not be Blank");
      return;
    }
    if(selectedData.ownTruck)
    {
      this.requestmodel.strRequest = selectedData.truckNo;
      this.commonService.checkVehicleNo(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (this.responseDetails.status) {
          //ignore
        }
       else{
          this.toastrService.warning(this.responseDetails.message);
          this.formUser.patchValue({
            truckNo:"",
          });   
        }
      });
    }   
  }
 
  validations(busiType: string){
    // if(busiType=="P"){    
    //   this.formUser.controls['truckNo'].clearValidators();
    //   this.formUser.controls['actualWt'].clearValidators();
    //   this.formUser.controls['chargewt'].clearValidators();
    // }
    // else{
    //   this.formUser.controls['truckNo'].setValidators([Validators.required]);
    //   this.formUser.controls['actualWt'].setValidators([Validators.required]);
    //   this.formUser.controls['chargewt'].setValidators([Validators.required]);
    // }
    // this.formUser.controls['truckNo'].updateValueAndValidity();
    // this.formUser.controls['actualWt'].updateValueAndValidity();
    // this.formUser.controls['chargewt'].updateValueAndValidity();
  }
  
  // getRcmFcmDetails(): void {
  //   this.requestmodel.strRequest = this.branch;  
  //   this.commonService.getFcmRcmConfig().subscribe((res1: Responsemodel) => {
  //      this.resDetails = res1;
  //     this.rcmfcmvar=  this.resDetails.message;
  //   });
  // }
     getFcmRcmConfig(): void {
    this.commonService.getFcmRcmConfig().subscribe((res) => {
      if(res.message=="B") {
        this.gstApi=true;
      }
      else{
        this.gstApi=false;
        this.rcmfcmvar = res.message;
       
      }
    });
  }

  searchGSTDetails(): void {    
    this.formUser.controls['ewayBillEntryType'].disable();

    var selectedDataValue = this.formUser.getRawValue();
    var ewayBillNo = selectedDataValue.ewayBillNo;
    this.requestmodel.strRequest1 =   this.rcmfcmvar;
    this.requestmodel.strRequest2 = this.branch; 

    if(ewayBillNo != "" &&  this.rcmfcmvar!="") {
      this.requestmodel.strRequest = ewayBillNo;      
      this.commonService.checkEwaybillExits(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if(this.responseDetails.status){
          this.commonService.billDetails(this.requestmodel).subscribe((res: any) => {
            if (res.result.code === 200) {
              this.formUser.controls['ewayBillEntryType'].disable();
              var vehicle = res.result.message.vehiclListDetails[0];
              var vehicle_number = vehicle?vehicle.vehicle_number:"";
              this.formUser.patchValue({
                ewayBillDate: this.commonService.formatDate(res.result.message.eway_bill_date),
                ewayBillExpDate: this.commonService.formatDate(res.result.message.eway_bill_valid_date),
                invoiceDate: this.commonService.formatDate(res.result.message.document_date),
                invoiceNo: res.result.message.document_number,
                invoiceValue: res.result.message.total_invoice_value.toString(),
          
                cneeName: res.result.message.legal_name_of_consignee,
                cnorName: res.result.message.legal_name_of_consignor,
        
                truckNo: vehicle_number.toString().trim(),
              });
              this.cnorAdd1var= res.result.message.address1_of_consignor;
              this.cnorAdd2var= res.result.message.address2_of_consignor;
              this.cnorAdd3var= res.result.message.place_of_consignor;   
              this.cnorPinvar=res.result.message.pincode_of_consignor;     
              this.cnorGstvar= res.result.message.gstin_of_consignor.toString().trim();  
              this.cneeAdd1var= res.result.message.address1_of_consignee;
              this.cneeAdd2var=res.result.message.address2_of_consignee;
              this.cneeAdd3var= res.result.message.place_of_consignee; 
              this.cneePinvar=res.result.message.pincode_of_consignee;              
              this.cneeGstvar= res.result.message.gstin_of_consignee.toString().trim();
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
  
  selectCnorEvent(item: any) {
    this.formUser.controls['ewayBillEntryType'].disable();
    this.requestmodel.strRequest = item.dataId;        
    this.commonService.getCnorCneeDetails(this.requestmodel).subscribe((res: any) => {
      this.formUser.patchValue({       
        cnorName: item.dataName,
      });
    })
  }

  selectCneeEvent(item: any) {
    this.formUser.controls['ewayBillEntryType'].disable();
    this.requestmodel.strRequest = item.dataId;        
    this.commonService.getCnorCneeDetails(this.requestmodel).subscribe((res: any) => {
      this.formUser.patchValue({  
        cneeName: item.dataName,
      });
    })
  }
   
  onActwtChange(e:any){
    var actWt = e.target.value;
    this.formUser.patchValue({
      chargewt:actWt,
    });  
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


  changeEWay(selectedValue: string) {    
    this.apiSearch=false; 
    if (selectedValue === "E") {
      //Remove field validation
      this.formUser.controls['ewayBillNo'].clearValidators();
      this.formUser.controls['ewayBillDate'].clearValidators();
      this.formUser.controls['ewayBillExpDate'].clearValidators();
      this.formUser.controls['invoiceNo'].clearValidators();
      this.formUser.controls['invoiceDate'].clearValidators();
      this.formUser.controls['invoiceValue'].clearValidators();
      //this.formUser.controls['truckNo'].clearValidators();
      this.formUser.controls['productId'].clearValidators();
      this.formUser.controls['rateType'].clearValidators(); 
      this.formUser.controls['ewayBillNo'].disable();
      this.formUser.controls['ewayBillDate'].disable();
      this.formUser.controls['ewayBillExpDate'].disable(); 
      this.formUser.controls['cnorId'].enable();
      this.formUser.controls['cneeId'].enable();
    }
    else if (selectedValue === "M" || selectedValue === "A") {
      this.formUser.controls['ewayBillNo'].setValidators([Validators.required]);
      this.formUser.controls['ewayBillDate'].setValidators([Validators.required]);
      this.formUser.controls['ewayBillExpDate'].setValidators([Validators.required]);
      this.formUser.controls['invoiceNo'].setValidators([Validators.required]);
      this.formUser.controls['invoiceDate'].setValidators([Validators.required]);
      this.formUser.controls['invoiceValue'].setValidators([Validators.required]);
     // this.formUser.controls['truckNo'].setValidators([Validators.required]);
      this.formUser.controls['productId'].setValidators([Validators.required]);
      this.formUser.controls['rateType'].setValidators([Validators.required]); 
      this.formUser.controls['ewayBillNo'].enable();

      if (selectedValue === "A") {
        //Disable field
        this.apiSearch=true;
        this.formUser.controls['cnorName'].disable();
        this.formUser.controls['cneeName'].disable();
        this.formUser.controls['kms'].disable();
        this.formUser.controls['ewayBillDate'].disable();
        this.formUser.controls['ewayBillExpDate'].disable();
        this.formUser.controls['invoiceNo'].disable();
        this.formUser.controls['invoiceDate'].disable();
        this.formUser.controls['invoiceValue'].disable();
        this.formUser.controls['cnorId'].disable();
        this.formUser.controls['cneeId'].disable();
      }
      else{
        this.formUser.controls['kms'].enable();
        this.formUser.controls['ewayBillDate'].enable();
        this.formUser.controls['ewayBillExpDate'].enable();
        this.formUser.controls['invoiceNo'].enable();
        this.formUser.controls['invoiceDate'].enable();
        this.formUser.controls['invoiceValue'].enable();  
        this.formUser.controls['cnorId'].enable();
        this.formUser.controls['cneeId'].enable();
      }
    }
    this.formUser.controls['ewayBillNo'].updateValueAndValidity();
    this.formUser.controls['ewayBillDate'].updateValueAndValidity();
    this.formUser.controls['ewayBillExpDate'].updateValueAndValidity();
    this.formUser.controls['invoiceNo'].updateValueAndValidity();
    this.formUser.controls['invoiceDate'].updateValueAndValidity();
    this.formUser.controls['invoiceValue'].updateValueAndValidity();
    //this.formUser.controls['truckNo'].updateValueAndValidity();
    this.formUser.controls['productId'].updateValueAndValidity();
    this.formUser.controls['rateType'].updateValueAndValidity();
  }

  
  deleteLrForm(): void {
    if(this.selectedLrDetails.consignmentID != '' && this.selectedLrDetails.consignmentID!='0' ){      
      this.sharedService.loading = true;
      this.requestmodel.strRequest =this.selectedLrDetails.consignmentID;
      if (confirm("Are you sure, you want to delete this?")) {
            this.lrentryService.consignmentDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if (this.responseDetails.status) {
              this.toastrService.success(this.responseDetails.message);
              this.formUser.reset();
              this.route.navigate(['/cntablist']);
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
      this.route.navigate(['/cntablist']);
    }
  }

  submitLrDetailsForm(): void {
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
    
    var selectedDataValue = this.formUser.getRawValue();

    const d3 = this.minDate?Date.parse(this.minDate):0;
    const d2 = this.maxDate?Date.parse(this.maxDate):0;
    const d4 = selectedDataValue.bookingDate?Date.parse(selectedDataValue.bookingDate):0;
    if (d3>d4 || d2<d4 ) {
      this.formUser.patchValue({
        bookingDate: ''
      });
      this.toastrService.warning("Invalid booking date");
      return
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

    this.formSubmitted = true;
    this.lrmodel.consignmentID = this.selectedLrDetails.consignmentID=='0'? "":this.selectedLrDetails.consignmentID;
    this.lrmodel.bookingPlace = selectedDataValue.bookingPlace;
    this.lrmodel.gcNoteNo = selectedDataValue.gcNoteNo;
    this.lrmodel.bookingDate = selectedDataValue.bookingDate;
    this.lrmodel.ewayBillEntryType = selectedDataValue.ewayBillEntryType;
    this.lrmodel.ewayBillNo = selectedDataValue.ewayBillNo.toUpperCase().toString();
    this.lrmodel.ewayBillDate = selectedDataValue.ewayBillDate;
    this.lrmodel.ewayBillExpDate = selectedDataValue.ewayBillExpDate;
    this.lrmodel.invoiceNo   = selectedDataValue.invoiceNo;
    this.lrmodel.invoiceDate = selectedDataValue.invoiceDate;
    this.lrmodel.invoiceValue = selectedDataValue.invoiceValue;
    this.lrmodel.fromPlace = selectedDataValue.fromPlace.dataId;
    this.lrmodel.toPlace = selectedDataValue.toPlace.dataId;
    this.lrmodel.truckNo = selectedDataValue.truckNo.toUpperCase().toString();;
    this.lrmodel.billingParty = selectedDataValue.billingParty ? selectedDataValue.billingParty.dataId : "0";
    this.lrmodel.businessBy = selectedDataValue.businessBy?selectedDataValue.businessBy.dataId:"0";
    this.lrmodel.businessBranch = selectedDataValue.businessBranch;
    this.lrmodel.cnorId = selectedDataValue.cnorId? selectedDataValue.cnorId.dataId : "0";
    this.lrmodel.cnorName = selectedDataValue.cnorName;
    this.lrmodel.cneeId = selectedDataValue.cneeId? selectedDataValue.cneeId.dataId : "0";
    this.lrmodel.cneeName = selectedDataValue.cneeName;
    this.lrmodel.classId = selectedDataValue.classId;
    this.lrmodel.productId = selectedDataValue.productId;
    this.lrmodel.productDesc = selectedDataValue.productDesc.toUpperCase().toString();
    this.lrmodel.actualWt = selectedDataValue.actualWt?selectedDataValue.actualWt.toString():"";
    this.lrmodel.chargewt = selectedDataValue.chargewt?selectedDataValue.chargewt.toString():"";
    this.lrmodel.rateType = selectedDataValue.rateType;  
    this.lrmodel.noPackages = selectedDataValue.noPackages;  
    this.lrmodel.generalRemarks = selectedDataValue.generalRemarks?selectedDataValue.generalRemarks.toString().toUpperCase():"";
    this.lrmodel.cnorAdd1 = this.cnorAdd1var;
    this.lrmodel.cnorAdd2 = this.cnorAdd2var;
    this.lrmodel.cnorAdd3 = this.cnorAdd3var;
    this.lrmodel.cnorPin = this.cnorPinvar;
    this.lrmodel.cnorGst = this.cnorGstvar;
    this.lrmodel.cneeAdd1 = this.cneeAdd1var;
    this.lrmodel.cneeAdd2 = this.cneeAdd2var;
    this.lrmodel.cneeAdd3 = this.cneeAdd3var;
    this.lrmodel.cneePin = this.cneePinvar;
    this.lrmodel.cneeGst = this.cneeGstvar;
    this.lrmodel.yearId = this.year;
    this.lrmodel.rcm_Fcm = this.rcmfcmvar;//selectedDataValue.rcm_Fcm;
    this.lrmodel.loggedInUser = this.loggedInUserID;
     this.lrmodel.invList = [];
     let arrayData = this.formArray.getRawValue();
    //for (let i = 0; i < selectedDataValue.arrayList.length; i++) {
      // if (selectedDataValue.arrayList[i].invNo != "" && selectedDataValue.arrayList[i].invDate != "" 
      //   && selectedDataValue.arrayList[i].invValue != "") {
        this.lrmodel.invList.push({
          'consignmentID': '',
          'ewayBillNo':  selectedDataValue.ewayBillNo.toUpperCase().toString(),
          'ewayBillDate': selectedDataValue.ewayBillExpDate,
          'ewayBillExpDate':selectedDataValue.ewayBillExpDate,
          'invoiceNo': selectedDataValue.invoiceNo,
          'invoiceDate': selectedDataValue.invoiceDate,
          'invoiceValue':selectedDataValue.invoiceValue,
          'deliveryNo': '',
        });
     // }
  //  }


    let formData = new FormData();
    formData.append('attachedfile', this.attachInput.nativeElement.files[0]);
    formData.append('datadetails', JSON.stringify(this.lrmodel));
    this.sharedService.loading = true;
     
    this.lrentryService.consignmentDetailsSubmitted(formData).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (res.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        this.route.navigate(['/cntablist']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }
    });

    this.sharedService.loading = false;
  }

}