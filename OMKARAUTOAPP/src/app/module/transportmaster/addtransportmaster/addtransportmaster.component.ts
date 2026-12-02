import { Component, ViewChild } from '@angular/core';
import { FormArray,FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { Transportmastermodel } from 'src/app/models/transportmastermodel';
import { CommonService } from 'src/app/services/common.service';
import { TransportMasterService } from 'src/app/services/transportmaster.service';
import { ChallanmasterService } from 'src/app/services/challanmaster.service';
import {Transportmasterinnergridmodel } from 'src/app/models/transportmasterinnergridmodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Constants } from 'src/app/common/constants';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from 'src/app/services/shared.service';

@Component({
  selector: 'app-addtransportmaster',
  templateUrl: './addtransportmaster.component.html',
  styleUrls: ['./addtransportmaster.component.css']
})

export class AddtransportmasterComponent {
  loggedInUserID: string = '';
  formUser!: FormGroup;
  formSubmitted = false;
  keywordLocation = 'dataName';
  branchname: string = '';
  year: string = '';
  branch: string = '';
  loginDate: string = '';
  responseDetails = new Responsemodel();
  stateList: Dropdownmodel[] = [];
  branchList: Dropdownmodel[] = [];
  locationList: Dropdownmodel[] = [];
  vehicleTypeList: Dropdownmodel[] = [];
  transportmasterinnergridmodel = new Transportmasterinnergridmodel();
  editMode = false;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";

  uploadedcancelChq: string = "";
  uploadedaddrProof: string = "";

  @ViewChild('cancelChqInput', {
    static: true
  }) cancelChqInput: any;

  @ViewChild('addrProofInput', {
    static: true
  }) 
  addrProofInput: any;

  selectedTransportMasterDetail = new Transportmastermodel();

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private transportMasterModel: Transportmastermodel, 
    private transportMasterService: TransportMasterService, 
    private challanmasterService :ChallanmasterService,
    private sharedService : SharedService,
    private commonService: CommonService,private toastrService: ToastrService,
    private requestmodel:Requestmodel) {
    this.transportMasterModel = new Transportmastermodel();
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Transport/Broker Master");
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
    var userData2 = sessionStorage.getItem('yearID')?.toString();
    if (typeof userData2 !== 'undefined' && userData2!== null && userData2 !== '') {
      this.year = userData2;
    }
    var userData3 = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData3 !== 'undefined' && userData3 !== null && userData3 !== '') {
      this.branch = userData3;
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

    this.getStateList();
    this.getBranchList();
    this.getLocationList();
    this.getVehicleTypeList();
    this.selectedTransportMasterDetail = this.transportMasterService.getTransportMasterDetails();

    this.formUser = this.formBuilder.group({
      tptName: new FormControl('',[Validators.required]),
      address1: new FormControl('',),
      address2: new FormControl('',),
      address3: new FormControl('',),
      address4: new FormControl('',),
      stateCode: new FormControl('',[Validators.required]),
      pinCode: new FormControl('',),
      phone: new FormControl('',),
      email: new FormControl('',),
      contactPerson1: new FormControl('',),
      mobile1: new FormControl('',),
      contactPerson2: new FormControl('',),
      mobile2: new FormControl('',),
      panNo: new FormControl('',[Validators.required]),
      gstNo: new FormControl('',),
      aadharNo: new FormControl('',),
      ContactPerson2: new FormControl('',),
      Mobile2: new FormControl('',),
      cancelChq: new FormControl('',),
      addrProof: new FormControl('',),
      eligibleForBid: new FormControl('',),
      PanNo: new FormControl('',),
      whatsappMblNo: new FormControl('',),
      branchCode: new FormControl('',[Validators.required]),
      remarks: new FormControl('',),
      panValid : new FormControl('',),
      aadharLinked : new FormControl('',),
      itFiled :new FormControl('',),
      isActive: new FormControl('Y',),
      inActiveDate: new FormControl('',),
      bankAcName : new FormControl('',),
      bankAcType  : new FormControl('',),
      bankName   : new FormControl('',),
      bankAdd   : new FormControl('',),
      bankAcNo   : new FormControl('',),
      bankIfsc    : new FormControl('',),
      
      transportDetailList: this.formBuilder.array([this.createLocationArray()]),
      stateDetailList: this.formBuilder.array([this.createStateArray()]),
      vehTypeDetailList: this.formBuilder.array([this.createVehArray()]) 
    });
    this.chkMandatoryRequired();

    this.formUser.controls["inActiveDate"].disable();
    this.formUser.controls["panValid"].disable();  
    this.formUser.controls["aadharLinked"].disable(); 
    this.formUser.controls["itFiled"].disable();   

    if (this.selectedTransportMasterDetail.tptCode != '') {
      setTimeout(() => {
        this.uploadedcancelChq = Constants.UploadFolderPath + 'transport/cancelChq/' + this.selectedTransportMasterDetail.cancelChq;
        this.uploadedaddrProof = Constants.UploadFolderPath + 'transport/addrProof/' + this.selectedTransportMasterDetail.addrProof;
        var panValid = this.selectedTransportMasterDetail.panValid=="Y"?"Y":"";
        var aadharLinked = this.selectedTransportMasterDetail.aadharLinked=="Y"?"Y":"";
        var itFiled = this.selectedTransportMasterDetail.itFiled=="Y"?"Y":"";
        this.formUser.patchValue(this.selectedTransportMasterDetail);
        this.formUser.patchValue({
          inActiveDate: this.commonService.formatDate(this.selectedTransportMasterDetail.inActiveDate),
          panValid : panValid,
          aadharLinked: aadharLinked,
          itFiled: itFiled,
        })
        if(this.selectedTransportMasterDetail.isActive=="N"){          
          this.formUser.controls["inActiveDate"].enable();
        }
        this.getTransportMasterInnerGridList();
        this.editMode=true;
      }, 2000);  
    }
  }
  
  addMiscItem(index: number): void {
    if (this.formLocationArray.value[index].locId != "" ) {
      this.formLocationArray.push(this.createLocationArray());
    } else {
      this.toastrService.warning("Please select one Location");
    }
  }
  addStateItem(index: number): void {
    if (this.formStateArray.value[index].stateCode != "" ) {
      this.formStateArray.push(this.createStateArray());
    } else {
      this.toastrService.warning("Please select one state");
    }
  }

  addVehItem(index: number): void { 
    if (this.formVehArray.value[index].vehTypeId != "" ) {
      this.formVehArray.push(this.createStateArray());
    } else {
      this.toastrService.warning("Please select one vehicle");
    }
  }
  removeMiscItem(index: number) {
    this.formLocationArray.removeAt(index);
  }
  removeStateItem(index: number) {
    this.formStateArray.removeAt(index);
  }
  removeVehItem(index: number) {
    this.formVehArray.removeAt(index);
  }

  
  chkMandatoryRequired(){
    this.requestmodel.strRequest = "addtransportmaster";
    this.requestmodel.strRequest1 = "panNo";
    this.commonService.chkMandatoryRequired(this.requestmodel).subscribe((res) => {
      if(res.status){
        if(res.message=="Y"){
          this.formUser.controls['panNo'].setValidators([Validators.required]);
        }
        else{
          this.formUser.controls['panNo'].clearValidators(); 
        }
        this.formUser.controls['panNo'].updateValueAndValidity(); 
        if(res.message=="H"){
          this.formUser.controls['panNo'].disable();
        }
      };
    });
  }

  onOwnerPanChange() {
    var selectedData = this.formUser.getRawValue();
    var pan = selectedData.panNo.toString().toUpperCase() ;
    var regexp = new RegExp('^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$')
    var test = regexp.test(pan);

    if(pan.length!=10){
      this.toastrService.warning("Please enter a valid PAN number (10 characters required)");
      return;
    }
    else if(!test){
      this.toastrService.warning("PAN number format is invalid. It should be 10 characters (e.g., ABCDE1234F)");
      return;         
    }
    else
    {
      this.requestmodel.strRequest = this.branch;      
      this.challanmasterService.getBranchPanApiUse(this.requestmodel).subscribe((res: Responsemodel) => {
        if(res.status){
          this.requestmodel.strRequest = pan;
          this.requestmodel.strRequest1 = this.loggedInUserID;
          this.requestmodel.strRequest2 = this.year;
            
          this.challanmasterService.getPanValidDetails(this.requestmodel).subscribe((res:any) => {
            var panValid = "N";
            if (res.result!= null) { 
              if(res.result.isValid){
                panValid= "Y";
                this.formUser.patchValue({
                  contactPerson2: res.result.name,        
                  panValid : panValid,
                  aadharLinked : res.result.aadhaarSeedingStatusCode,
                  itFiled : "Y",
                });                 
              }  
            }        
            if(panValid== "N"){          
              this.toastrService.warning("Invalid PAN No...!");
              this.formUser.patchValue({
                panNo: "",  
                contactPerson2:"" ,         
                panValid : "" ,   
                aadharLinked :"" ,   
                itFiled : "" ,     
              });  
              return;
            }        
          });  
        }        
      }); 
    }
  } 

  get f() { return this.formUser.controls; }

  get formLocationArray() {
    return this.formUser.get("transportDetailList") as FormArray;
  }

  get formStateArray() {
    return this.formUser.get("stateDetailList") as FormArray;
  }

  get formVehArray() {
    return this.formUser.get("vehTypeDetailList") as FormArray;
  }

  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
  }

  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }

  getVehicleTypeList(): void {
    this.commonService.getVehicleTypeList().subscribe((res) => {
      this.vehicleTypeList = res;
    });
  }

  getStateList(): void {
    this.commonService.getStateList().subscribe((res) => {
      this.stateList = res;
    });
  }

  createLocationArray() {
    return this.formBuilder.group({
      dtlid: [''],
      tptCode: [''],
      locId: ['']
    });
  }

  createStateArray() {
    return this.formBuilder.group({
      dtlid: [''],
      tptCode: [''],
      stateCode: ['']
    });
  }

  createVehArray() {
    return this.formBuilder.group({
      dtlid: [''],
      tptCode: [''],
      vehTypeId: ['']
    });
  }

  onactiveChange(e:any){
    var act = e.target.value;
    if(act=='Y'){
      this.formUser.controls["inActiveDate"].disable();
    }
    else{      
      this.formUser.controls["inActiveDate"].enable();
    }

  }

  getTransportMasterInnerGridList(): void {
    this.requestmodel.strRequest=this.selectedTransportMasterDetail.tptCode
    this.transportMasterService.getTransportMasterInnerGridList(this.requestmodel).subscribe((res) => {
      this.transportmasterinnergridmodel = res;
      this.formLocationArray.clear();
      this.formStateArray.clear();
      this.formVehArray.clear();

      for (let misc = 0; misc < this.transportmasterinnergridmodel.transportLocationList.length; misc++) {
        this.formLocationArray.push(this.createLocationArray());
        this.formLocationArray.controls[misc].get("locId")?.setValue(res.transportLocationList[misc].locId);
      }      
      for (let misc = 0; misc < this.transportmasterinnergridmodel.transportStatesList.length; misc++) {
        this.formStateArray.push(this.createStateArray());
        this.formStateArray.controls[misc].get("stateCode")?.setValue(res.transportStatesList[misc].stateCode);
      }
      for (let misc = 0; misc < this.transportmasterinnergridmodel.transportVehTypesList.length; misc++) {
        this.formVehArray.push(this.createVehArray());
        this.formVehArray.controls[misc].get("vehTypeId")?.setValue(res.transportVehTypesList[misc].vehTypeId);
      } 
    });
  }


  transportMasterDelete(): void {
    if(this.selectedTransportMasterDetail.tptCode != '' ){
    this.requestmodel.strRequest =this.selectedTransportMasterDetail.tptCode
      if (confirm("Are you sure, you want to delete this?")) {
          this.transportMasterService.transportMasterDelete(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if (this.responseDetails.status) {
            this.toastrService.success(this.responseDetails.message);
            this.formUser.reset();
            this.route.navigate(['/transportmstlist']);
          }
          else {
            this.toastrService.warning(this.responseDetails.message);
          }
        });
      }
    }
  }

  exit(): void {
    this.route.navigate(['/transportmstlist']);
  }

  submitTransportMasterForm(): void {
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
    var selectedData = this.formUser.getRawValue();
    this.formSubmitted = true;

    this.transportMasterModel.tptCode = this.selectedTransportMasterDetail.tptCode;
    this.transportMasterModel.tptName= selectedData.tptName.toString().toUpperCase();
    this.transportMasterModel.address1 = selectedData.address1.toString().toUpperCase();
    this.transportMasterModel.address2 = selectedData.address2.toString().toUpperCase();
    this.transportMasterModel.address3 = selectedData.address3.toString().toUpperCase();
    this.transportMasterModel.address4 = selectedData.address4.toString().toUpperCase();
    this.transportMasterModel.stateCode = selectedData.stateCode.toString().toUpperCase();
    this.transportMasterModel.pinCode = selectedData.pinCode;
    this.transportMasterModel.phone = selectedData.phone;
    this.transportMasterModel.email = selectedData.email;
    this.transportMasterModel.contactPerson1 = selectedData.contactPerson1.toString().toUpperCase();
    this.transportMasterModel.mobile1 = selectedData.mobile1;
    this.transportMasterModel.contactPerson2 = selectedData.contactPerson2.toString().toUpperCase();
    this.transportMasterModel.mobile2 = selectedData.mobile2;
    this.transportMasterModel.pinCode = selectedData.pinCode;
    this.transportMasterModel.panNo = selectedData.panNo.toString().toUpperCase();
    this.transportMasterModel.gstNo = selectedData.gstNo.toString().toUpperCase();
    this.transportMasterModel.aadharNo = selectedData.aadharNo.toString().toUpperCase();
    this.transportMasterModel.eligibleForBid = selectedData.eligibleForBid;
    this.transportMasterModel.whatsappMblNo = selectedData.whatsappMblNo;
    this.transportMasterModel.branchCode = selectedData.branchCode;
    this.transportMasterModel.remarks = selectedData.remarks.toString().toUpperCase();
    this.transportMasterModel.panValid = selectedData.panValid?"Y":"N";
    this.transportMasterModel.aadharLinked = selectedData.aadharLinked?"Y":"N";
    this.transportMasterModel.itFiled = selectedData.itFiled?"Y":"N";
    this.transportMasterModel.isActive = selectedData.isActive;
    this.transportMasterModel.inActiveDate = selectedData.inActiveDate;
    this.transportMasterModel.bankAcName  = selectedData.bankAcName.toString().toUpperCase();
    this.transportMasterModel.bankAcType   = selectedData.bankAcType;
    this.transportMasterModel.bankName    = selectedData.bankName.toString().toUpperCase();
    this.transportMasterModel.bankAdd     = selectedData.bankAdd.toString().toUpperCase();
    this.transportMasterModel.bankAcNo      = selectedData.bankAcNo;
    this.transportMasterModel.bankIfsc      = selectedData.bankIfsc;
    this.transportMasterModel.loggedInUser      = this.loggedInUserID;
    this.transportMasterModel.transportLocationList = [];
    this.transportMasterModel.transportStatesList = [];
    this.transportMasterModel.transportVehTypesList = [];

    if (this.formLocationArray.value != undefined) {
      for (let i = 0; i < this.formLocationArray.value.length; i++) {
        if(this.formLocationArray.value[i].locId!=''){
          this.transportMasterModel.transportLocationList.push({
            'dtlid': this.formLocationArray.value[i].dtlid,
            'tptCode': this.formLocationArray.value[i].tptCode,
            'locId': this.formLocationArray.value[i].locId,
          }) 
        }
      }
    }
    if (this.formStateArray.value != undefined) {
      for (let i = 0; i < this.formStateArray.value.length; i++) {
        if(this.formStateArray.value[i].stateCode!=''){
          this.transportMasterModel.transportStatesList.push({
            'dtlid': this.formStateArray.value[i].dtlid,
            'tptCode': this.formStateArray.value[i].tptCode,
            'stateCode': this.formStateArray.value[i].stateCode,
          }) 
        }  
      }
    }
    if (this.formVehArray.value != undefined) {
      for (let i = 0; i < this.formVehArray.value.length; i++) {      
        if(this.formVehArray.value[i].vehTypeId!=''){
          this.transportMasterModel.transportVehTypesList.push({
            'dtlid': this.formVehArray.value[i].dtlid,
            'tptCode': this.formVehArray.value[i].tptCode,
            'vehTypeId': this.formVehArray.value[i].vehTypeId,
          }) 
        }   
      }
    }
    
    let formData = new FormData();
    formData.append('cancelChq', this.cancelChqInput.nativeElement.files[0]);
    formData.append('addrProof', this.addrProofInput.nativeElement.files[0]);
    formData.append('datadetails', JSON.stringify(this.transportMasterModel));

    this.transportMasterService.transportmasterSubmitted(formData).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toastrService.success(this.responseDetails.message);
        this.formUser.reset();
        this.route.navigate(['/transportmstlist']);
      }
      else {
        this.toastrService.warning(this.responseDetails.message);
      }      
    });
  }
}




  
