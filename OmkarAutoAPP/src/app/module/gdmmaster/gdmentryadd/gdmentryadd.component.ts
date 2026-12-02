import { Component, ViewChild } from '@angular/core';
import { FormArray,FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { Gdmmastermodel } from 'src/app/models/gdmmastermodel';
import { CommonService } from 'src/app/services/common.service';
import { GdmMasterService } from 'src/app/services/gdmmaster.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-gdmentryadd',
  templateUrl: './gdmentryadd.component.html',
  styleUrls: ['./gdmentryadd.component.css']
})
export class GdmentryaddComponent {
  loggedInUserID: string = '';
  formGdm!: FormGroup;
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  createdBy : string = "";
  modifiedBy: string = "";
  editMode= false;
  userSubmitted = false;
  keywordLocation = 'dataName';
  responseDetails = new Responsemodel();
  stateList: Dropdownmodel[] = [];
  branchList: Dropdownmodel[] = [];
  yearList: Dropdownmodel[] = [];
  locationList: Dropdownmodel[] = [];
  truckMasterMandatoryYN: string = "";
  vehicleApiDataYN: string = "";

  selectedGdmMasterDetail = new Gdmmastermodel();


  constructor(private route: Router, private formBuilder: FormBuilder, 
    private gdmmastermodel: Gdmmastermodel, 
    private gdmMasterService: GdmMasterService, 
    private commonService: CommonService,private toastrService: ToastrService,
    private requestmodel:Requestmodel) {
    this.gdmmastermodel = new Gdmmastermodel();
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Goods Despatch Memo");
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

    this.selectedGdmMasterDetail = this.gdmMasterService.getGdmMasterDetails();
    this.formGdm = this.formBuilder.group({
      gdmBranch : new FormControl(this.branch ,),  
      //gdmSlNo : new FormControl('',),
      gdmDate : new FormControl(this.loginDate,),
      gdmNo : new FormControl('',),
      alpha : new FormControl('',),
      gdmFromPlace : new FormControl('',[Validators.required]),
      gdmToPlace : new FormControl('',),
      gdmStatus : new FormControl('N',),
      truckNo : new FormControl('',),
      totalGdmPkgs : new FormControl('',),
      totalGdmWt : new FormControl('',[Validators.required]),
      remarks : new FormControl('',),
      deliveryRemarks: new FormControl('',),
      ownerName: new FormControl('',),
      ownerPan: new FormControl('',),
      engineNo: new FormControl('',),
      chasisNo: new FormControl('',),
      driverName: new FormControl('',),
      driverPhone: new FormControl('',),
      licenseNo: new FormControl('',),
      licValidUpto: new FormControl('',),
      arrayList: this.formBuilder.array([this.createGdmArray()]),
    }); 
    this.getYearList();
    this.getLocationList();
    this.getBranchList();  
    this.getTruckMasterMandatoryYN();
    this.getVehicleApiDataYN();

    this.formGdm.controls["gdmBranch"].disable(); 
    this.formGdm.controls["totalGdmPkgs"].disable(); 
    this.formGdm.controls["totalGdmWt"].disable(); 

    this.formTyreArray.controls[0].get("cnPkgs")?.disable();
    this.formTyreArray.controls[0].get("cnActWt")?.disable();
    this.formTyreArray.controls[0].get("gcYear")?.setValue(this.year);  
    this.onBranchChange();
    
    if (this.selectedGdmMasterDetail.gdmMasterID  != '') {
      setTimeout(() => {    
        this.formGdm.patchValue(this.selectedGdmMasterDetail);
        this.formGdm.patchValue({
          gdmDate: this.commonService.formatDate(this.selectedGdmMasterDetail.gdmDate),
          gdmFromPlace: this.locationList.find(e => e.dataId == this.selectedGdmMasterDetail.gdmFromPlace),
          gdmToPlace: this.locationList.find(e => e.dataId == this.selectedGdmMasterDetail.gdmToPlace),
        }) 
        
        this.formGdm.controls['gdmNo'].disable();   
        this.formGdm.controls['gdmDate'].disable();     
        this.formGdm.controls['gdmFromPlace'].disable();    
        this.formGdm.controls['gdmToPlace'].disable();  
        this.formGdm.controls['gdmStatus'].disable();  
        this.formGdm.controls['truckNo'].disable();  
        
        this.getGdmMasterInnerGridList();
        this.editMode =true;
       // this.createdBy = this.selectedSparesPurchaseMasterDetail.createdBy + " " + this.selectedSparesPurchaseMasterDetail.createdDate;
       // this.modifiedBy = this.selectedSparesPurchaseMasterDetail.modifiedBy + " " + this.selectedSparesPurchaseMasterDetail.modifiedDate;
      }, 2000);  
    }
  }

  get f() { return this.formGdm.controls; }
  get formTyreArray() {
  return this.formGdm.get("arrayList") as FormArray;    
  }
  
  createGdmArray() {
    return this.formBuilder.group({
      gdmMasterID: [''],
      gcYear: [''],
      gcBook: [this.branch ],
      gcNoteNo:[''],
      consignmentID: [''],
      cnPkgs: [''],
      cnActWt:[''],
      gdmPkgs:[''],
      gdmWt: ['',],
      remarks: [''],
    });
  }

  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }

  getStateList(): void {
    this.commonService.getStateList().subscribe((res) => {
      this.stateList = res;
    });
  }

  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
  }

  getYearList():void{
    this.commonService.getYearList().subscribe((res) => {
      this.yearList = res;
    });
  }    

  onBranchChange() {   
    this.requestmodel.strRequest = "GDM"
    this.requestmodel.strRequest1 = this.branch;
    this.requestmodel.strRequest2 = this.year;
    this.requestmodel.strRequest3 = "";
    this.commonService.getDocAutoGenNo(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.formGdm.patchValue({
          gdmNo: this.responseDetails.message
        });
      }
     else{
        this.toastrService.warning(this.responseDetails.message);
      }
    });
  }
  
  chkChallanDuplicate(){
    var selectedData = this.formGdm.getRawValue();
    if (selectedData.challanNo==""){
      this.toastrService.warning("Challan No should not be Blank");
      return;
    }
    else{      
      this.requestmodel.strRequest  = "GDM";
      this.requestmodel.strRequest1 = selectedData.gdmBranch;
      this.requestmodel.strRequest2 = this.year;
      this.requestmodel.strRequest3 = "";
      this.requestmodel.strRequest4 = selectedData.gdmNo;
      this.commonService.checkDuplicateDocNo(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (this.responseDetails.status) {
          //ignore
        }
        else{
          this.toastrService.warning(this.responseDetails.message);
          this.formGdm.patchValue({
            gdmNo: "",
          });
        }
      });
    }  
  } 
  
  getTruckMasterMandatoryYN(): void {
    this.commonService.getTruckMasterMandatoryYN().subscribe((res) => {
      this.truckMasterMandatoryYN = res.message;
    });
  }

  getVehicleApiDataYN(): void {
      this.commonService.getVehicleApiDataYN().subscribe((res) => {
      this.vehicleApiDataYN = res.message;
    });
  }

  chkTruckNo(e: any) {
    var selectedData = this.formGdm.getRawValue();
    if (selectedData.truckNo==""){
      this.toastrService.warning("Vehicle No should not be Blank");
      return;
    }
    if(this.truckMasterMandatoryYN=="Y")
    {
      this.requestmodel.strRequest = selectedData.truckNo.toString().toUpperCase();
      this.commonService.checkTruckNo(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (this.responseDetails.status) {
          this.commonService.getTruckMstDetails(this.requestmodel).subscribe((res) => {
            this.formGdm.patchValue({
              ownerName : res.ownerName,
              ownerPan: res.panNo,
              engineNo: res.engineNo,
              chasisNo : res.chasisNo,
            });            
          });
        }
         else{
          this.toastrService.warning(this.responseDetails.message);
          this.formGdm.patchValue({
            truckNo:"",
          });   
        }       
      });
    }
    else if(this.vehicleApiDataYN=="Y")
    {
      this.requestmodel.strRequest = selectedData.truckNo;
      this.requestmodel.strRequest1 = this.loggedInUserID;
      this.formGdm.controls["truckNo"].disable();  
      this.commonService.getVehicleDetails(this.requestmodel).subscribe((res) => {
        if(res.vehOwnerName && res.vehOwnerName !== "")
        {
          this.formGdm.patchValue({
            ownerName  : res.vehOwnerName,
            ownerPan: res.ownerPan,
            engineNo: res.engineNo,
            chasisNo : res.chasisNo,
          });  
        }
        else{
          this.toastrService.warning("Invalid Truck No");
          this.formGdm.patchValue({
            truckNo:"",
          });  
        }              
      });      
    }   
      
  }
  
  onPkgsChange(){
    var totalGdmPkgs = 0
    var selectedDataValue = this.formGdm.getRawValue();
    for (var i = 0; i < selectedDataValue.arrayList.length; i++) {
      if(selectedDataValue.arrayList[i].gdmPkgs!="") {
        totalGdmPkgs = totalGdmPkgs + parseFloat(selectedDataValue.arrayList[i].gdmPkgs);
      }         
    }
    this.formGdm.patchValue({
      totalGdmPkgs: totalGdmPkgs,
    });
  }

  onActWtChange(){
    var totalGdmWt = 0
    var selectedDataValue = this.formGdm.getRawValue();
    for (var i = 0; i < selectedDataValue.arrayList.length; i++) {
      if(selectedDataValue.arrayList[i].gdmWt!="") {
        totalGdmWt = totalGdmWt + parseFloat(selectedDataValue.arrayList[i].gdmWt);
      }         
    }
    this.formGdm.patchValue({
      totalGdmWt: totalGdmWt,     
    });
  }

  addItem(i: number): void {    
    var selectedDate = this.formGdm.getRawValue();
    if (this.formTyreArray.value[i].gcYear != "" && this.formTyreArray.value[i].gcBook!="" ) {
      this.formTyreArray.push(this.createGdmArray());   
      this.formTyreArray.controls[i + 1].get("gcYear")?.setValue(this.year);    
      //this.formTyreArray.controls[i + 1].get("gcBook")?.disable(); 
      this.formTyreArray.controls[i + 1].get("cnPkgs")?.disable();
      this.formTyreArray.controls[i + 1].get("cnActWt")?.disable();     
    } 
    else {
      this.toastrService.warning("Please Enter  Details");
    }
  }
   
  removeItem(index: number){ 
    if (confirm("Are you sure, you want to delete this row?")) {
      this.formTyreArray.removeAt(index); 
      this.onPkgsChange();
      this.onActWtChange();
    }
  }      

  onChangeSearch(search: string) {
    // fetch remote data from here
    // And reassign the 'data' which is binded to 'data' property.
  }

  onFocused(e: any) {
    // do something
  }

  startWithFilter = function (List: Dropdownmodel[], query: string): any[] {
    return List.filter(x => x.dataName.toLowerCase().startsWith(query.toLowerCase()));
  };   

  selectEvent(item: any) {
    this.formGdm.patchValue({
      vendorId:"",
      vendorName: ""
    })
    this.requestmodel.strRequest = item.dataId;
    this.commonService.getVendorDetails(this.requestmodel).subscribe((res) => {
      this.formGdm.patchValue({
        vendorAddress: res.strRequest,
        vendorGstNo: res.strRequest1,
        vendorId:item,
        vendorName: item.dataName
      })
    });  

  }   

  getGdmMasterInnerGridList(): void {
    this.requestmodel.strRequest = this.selectedGdmMasterDetail.gdmMasterID; 
    this.gdmMasterService.getGdmMasterInnerGridList(this.requestmodel).subscribe((res) => {
      this.formTyreArray.clear();
      this.gdmmastermodel = res;
      for (var i = 0; i < res.gdmMasterListData.length; i++) {
        this.formTyreArray.push(this.createGdmArray());
        this.formTyreArray.controls[i].get("gdmMasterID")?.setValue(res.gdmMasterListData[i].gdmMasterID);
        this.formTyreArray.controls[i].get("gcYear")?.setValue(res.gdmMasterListData[i].gcYear);  
        this.formTyreArray.controls[i].get("gcBook")?.setValue(res.gdmMasterListData[i].gcBook);  
        this.formTyreArray.controls[i].get("gcNoteNo")?.setValue(res.gdmMasterListData[i].gcNoteNo); 
        this.formTyreArray.controls[i].get("consignmentID")?.setValue(res.gdmMasterListData[i].consignmentID);  
        this.formTyreArray.controls[i].get("cnPkgs")?.setValue(res.gdmMasterListData[i].cnPkgs);   
        this.formTyreArray.controls[i].get("cnActWt")?.setValue(res.gdmMasterListData[i].cnActWt);  
        this.formTyreArray.controls[i].get("gdmPkgs")?.setValue(res.gdmMasterListData[i].gdmPkgs);    
        this.formTyreArray.controls[i].get("gdmWt")?.setValue(res.gdmMasterListData[i].gdmWt);  
        this.formTyreArray.controls[i].get("remarks")?.setValue(res.gdmMasterListData[i].remarks);  
        // this.formTyreArray.controls[i].get("sgstPct")?.setValue(res.sparesPurchaseDtlList[i].sgstPct);        
      
        this.formTyreArray.controls[i].get("gcYear")?.disable();   
        this.formTyreArray.controls[i].get("gcBook")?.disable();  
        this.formTyreArray.controls[i].get("gcNoteNo")?.disable(); 
        this.formTyreArray.controls[i].get("consignmentID")?.disable(); 
        this.formTyreArray.controls[i].get("cnPkgs")?.disable(); 
        this.formTyreArray.controls[i].get("cnActWt")?.disable(); 
        this.formTyreArray.controls[i].get("gdmPkgs")?.disable(); 
        this.formTyreArray.controls[i].get("gdmWt")?.disable(); 
        this.formTyreArray.controls[i].get("remarks")?.disable();   
      }     
    });
  }
  
  onGcNoteChange(i:number,e: any) {    
    var selectedData = this.formGdm.getRawValue();
    var gcNoteNo = selectedData.arrayList[i].gcNoteNo.toString().toUpperCase();          
    if(gcNoteNo==""){
      this.toastrService.warning("GC Note No should not be Blank");   
      return;
    }  
    for (var j=0; j<selectedData.arrayList.length;j++){
      if(i!=j && gcNoteNo==selectedData.arrayList[j].gcNoteNo.toString().toUpperCase()){
        this.toastrService.warning("GC Note No Already Entered in Grid");    
        this.formTyreArray.controls[i].get("gcNoteNo")?.setValue("");
        return;
      }
    }
          
    this.requestmodel.strRequest =  selectedData.arrayList[i].gcYear;
    this.requestmodel.strRequest1 = selectedData.arrayList[i].gcBook;
    this.requestmodel.strRequest2 =  selectedData.arrayList[i].gcNoteNo;

    this.gdmMasterService.CheckGdmPrepForLr(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {          
        this.gdmMasterService.getConsignmentId(this.requestmodel).subscribe((res: Gdmmastermodel) => {                    
          if (res) { 
            if (res.gdmMasterListData.length==0) {
              this.toastrService.warning("LR No Doesn't Exists ");
              this.formTyreArray.controls[i].get("gcNoteNo")?.setValue("");
              return;
            } 
            else{ 
              this.formTyreArray.controls[i].get("consignmentID")?.setValue(res.gdmMasterListData[0].consignmentID);  
              this.formTyreArray.controls[i].get("cnPkgs")?.setValue(res.gdmMasterListData[0].cnPkgs);   
              this.formTyreArray.controls[i].get("cnActWt")?.setValue(res.gdmMasterListData[0].cnActWt);
              this.formTyreArray.controls[i].get("gdmPkgs")?.setValue(res.gdmMasterListData[0].cnPkgs);   
              this.formTyreArray.controls[i].get("gdmWt")?.setValue(res.gdmMasterListData[0].cnActWt);                                   
              this.formTyreArray.controls[i].get("gcYear")?.disable();
              this.formTyreArray.controls[i].get("gcBook")?.disable();
              this.formTyreArray.controls[i].get("gcNoteNo")?.disable();
              this.formTyreArray.controls[i].get("consignmentId")?.disable();
              this.formTyreArray.controls[i].get("cnPkgs")?.disable();
              this.formTyreArray.controls[i].get("cnActWt")?.disable();
              setTimeout(() => {
                this.onPkgsChange();
                this.onActWtChange();                
              }, 1000);
            }        
          }
          else{
            this.formTyreArray.controls[i].get("gcNoteNo")?.setValue("");
            this.toastrService.warning("LR No Doesn't Exists ");
          }
        });
      }
      else{
        this.toastrService.warning(this.responseDetails.message);        
        this.formTyreArray.controls[i].get("gcNoteNo")?.setValue("");
        return;
      }
    });   
  }
    
  gdmMasterDelete(): void {
    if(this.selectedGdmMasterDetail.gdmMasterID  != '' ){
      this.requestmodel.strRequest =this.selectedGdmMasterDetail.gdmMasterID 
        if (confirm("Are you sure, you want to delete this?")) {
          this.gdmMasterService.GdmMasterDelete(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if (this.responseDetails.status) {
            this.toastrService.success(this.responseDetails.message);
            this.formGdm.reset();
            this.route.navigate(['/gdmentrylist']);
          }
          else {
            this.toastrService.warning(this.responseDetails.message);
          }
        });
      }
    }
  }
      
  exit(): void {
    this.route.navigate(['/gdmentrylist']);
  }     

  submitGdmMasterForm(): void {
    if (this.formGdm.invalid) {
      this.toastrService.warning("Please Enter Mandatory Fields ");   
      const controls = this.formGdm.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toastrService.warning(name + "Fields is Invalid");   
        }
      }
      return;
    }

    var selectedDataValue = this.formGdm.getRawValue();    
    if (selectedDataValue.gdmFromPlace.dataId) {
      //ignore
    }
    else{
      this.toastrService.warning(" From Place is Invalid");
      return;
    }

    if (selectedDataValue.gdmToPlace.dataId) {
      //ignore
    }
    else{
      this.toastrService.warning(" To Place is Invalid");
      return;
    }
    if (selectedDataValue.gdmStatus!="L" && selectedDataValue.gdmFromPlace.dataId == selectedDataValue.gdmToPlace.dataId) {
      this.toastrService.warning("From Place & To Place should not be same");   
      return;
    }

    this.gdmmastermodel.gdmMasterID = this.selectedGdmMasterDetail.gdmMasterID ;
    this.gdmmastermodel.gdmBranch= selectedDataValue.gdmBranch;
    this.gdmmastermodel.gdmSlNo= selectedDataValue.gdmNo;
    this.gdmmastermodel.alpha= "";
    this.gdmmastermodel.gdmNo= selectedDataValue.gdmNo,
    this.gdmmastermodel.gdmDate= selectedDataValue.gdmDate;
    this.gdmmastermodel.gdmFromPlace= selectedDataValue.gdmFromPlace.dataId;
    this.gdmmastermodel.gdmToPlace= selectedDataValue.gdmToPlace.dataId;
    this.gdmmastermodel.gdmStatus= selectedDataValue.gdmStatus;
    this.gdmmastermodel.truckNo= selectedDataValue.truckNo.toString().toUpperCase();
    this.gdmmastermodel.totalGdmPkgs= selectedDataValue.totalGdmPkgs.toString();
    this.gdmmastermodel.totalGdmWt= selectedDataValue.totalGdmWt.toString();
    this.gdmmastermodel.remarks= selectedDataValue.remarks.toString().toUpperCase();
    this.gdmmastermodel.deliveryRemarks= selectedDataValue.deliveryRemarks.toString().toUpperCase();
    this.gdmmastermodel.ownerName = selectedDataValue.ownerName.toString().toUpperCase();
    this.gdmmastermodel.ownerPan = selectedDataValue.ownerPan.toString().toUpperCase();
    this.gdmmastermodel.engineNo = selectedDataValue.engineNo.toString().toUpperCase();
    this.gdmmastermodel.chasisNo = selectedDataValue.chasisNo.toString().toUpperCase();
    this.gdmmastermodel.driverName = selectedDataValue.driverName.toString().toUpperCase();
    this.gdmmastermodel.driverPhone = selectedDataValue.driverPhone.toString().toUpperCase();
    this.gdmmastermodel.licenseNo = selectedDataValue.licenseNo.toString().toUpperCase();
    this.gdmmastermodel.licValidUpto = selectedDataValue.licValidUpto;
    this.gdmmastermodel.yearID= this.year;
    this.gdmmastermodel.loggedInUser=  this.loggedInUserID;
    this.gdmmastermodel.gdmMasterListData = [];
    
    for (var i = 0; i < selectedDataValue.arrayList.length; i++) {
      if ((selectedDataValue.arrayList[i].consignmentID? selectedDataValue.arrayList[i].consignmentID:"")!= "" ) {
        this.gdmmastermodel.gdmMasterListData.push({
          'gdmMasterID': "",    
          'gcYear': selectedDataValue.arrayList[i].gcYear,
          'gcBook': selectedDataValue.arrayList[i].gcBook,
          'gcNoteNo': selectedDataValue.arrayList[i].gcNoteNo,
          'consignmentID': selectedDataValue.arrayList[i].consignmentID,
          'cnPkgs': selectedDataValue.arrayList[i].cnPkgs,
          'cnActWt': selectedDataValue.arrayList[i].cnActWt,
          'gdmPkgs': selectedDataValue.arrayList[i].gdmPkgs,
          'gdmWt': selectedDataValue.arrayList[i].gdmWt,
          'remarks': selectedDataValue.arrayList[i].remarks.toString().toUpperCase(),        
        }) 
      }   
    }
    
    if(this.gdmmastermodel.gdmMasterListData.length==0){
      this.toastrService.warning("Please enter atleast one Record in Details");
      return;
    }

    this.userSubmitted = true;  

    this.gdmMasterService.gdmMasterSubmitted(this.gdmmastermodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formGdm.reset();
        this.route.navigate(['/gdmentrylist']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }      
    });
  }  




  

  
}
