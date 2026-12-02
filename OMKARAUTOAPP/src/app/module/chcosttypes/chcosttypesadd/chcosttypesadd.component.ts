import { Component } from '@angular/core';

import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ChcosttypesModel } from 'src/app/models/chcosttypesmodel';
import { Chcosttypeslistmodel   } from 'src/app/models/chcosttypeslistmodel';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { CashReceiptEntryService } from 'src/app/services/cashreceiptentry.service';
import { ChCostTypesService } from 'src/app/services/chcosttypes.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { SharedService } from 'src/app/services/shared.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-chcosttypesadd',
  templateUrl: './chcosttypesadd.component.html',
  styleUrls: ['./chcosttypesadd.component.css']
})
export class ChcosttypesaddComponent {
   loggedInUserID: string = '';
    amount: string = '';
    maxDate: string = '';
    minDate: string = '';
    loginDate: string = '';
    branch: string = '';
    year: string = '';
    ptype: string = '';
    trip: string = '';
    formChCost!: FormGroup;
    formSubmitted = false;
    keywordLocation = 'dataName';
    editMode = false;
    createStatus = false;
    editStatus = false;
    deleteStatus = false;
    viewStatus = false; 
dashboard: string ="";
    createmode = false;
    seriesDoc: string = "";
  
    responseDetails = new Responsemodel();
    branchList: Dropdownmodel[] = [];
    ledgerAcList: Dropdownmodel[] = [];
    creditacList: Dropdownmodel[] = [];
    creditAcList: Dropdownmodel[] = [];
    vehicleList: Dropdownmodel[] = [];
    newList: Dropdownmodel[] = [];
    locationList: Dropdownmodel[] = [];
  
  
    selectedChCostTypeDetails = new ChcosttypesModel();
  
    constructor(private route: Router, private formBuilder: FormBuilder, 
      private chcosttypesModel: ChcosttypesModel, private ChCostTypesService: ChCostTypesService, 
      private commonService: CommonService, private toasterService: ToastrService,
      private cashReceiptEntryService: CashReceiptEntryService,
      private sharedService: SharedService,private requestmodel:Requestmodel) {
      this.chcosttypesModel = new ChcosttypesModel();

}
ngOnInit(): void {
  this.sharedService.loading = true;
  var menuData = sessionStorage.getItem('menulist')?.toString();
  if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
    var privilegeData = JSON.parse(menuData);
    var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
    var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
    .find((( aa: { menuName: string; }) => aa.menuName === "Challan Cost Types"));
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
  var yearIDData = sessionStorage.getItem('yearID')?.toString();
  if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
    this.year = yearIDData;
  }
  else {
    this.route.navigate(['/']);
  }
  var loginDate = sessionStorage.getItem('loginDate')?.toString();
  if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
    this.loginDate = loginDate;
  }
  var userData3 = sessionStorage.getItem('userBranch')?.toString();
  if (typeof userData3 !== 'undefined' && userData3 !== null && userData3 !== '') {
    this.branch = userData3;

  }
  var yearIDData = sessionStorage.getItem('yearID')?.toString();
  if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
    this.year = yearIDData;
  }
  
 // this.getBranchList();   
 // this.getVehicleNoList();
  this.getBankAcList();
  this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
  this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
  console.log(this.maxDate);

  this.selectedChCostTypeDetails = this.ChCostTypesService.getCostTypesDetails();

  this.formChCost = this.formBuilder.group({
    chCostDesc: new FormControl('' ,[Validators.required, Validators.minLength(2)]),
    sacCode: new FormControl('' , [Validators.required, Validators.minLength(2)]),
    gstPct: new FormControl('',[Validators.required] ),
    ledgerAc: new FormControl('',[Validators.required] ),
  });
    setTimeout(() => {
      this.createmode = true;
    
       if (this.selectedChCostTypeDetails.chCostId != '') {
        this.formChCost.patchValue(this.selectedChCostTypeDetails); 
        this.formChCost.patchValue({
          ledgerAc :this.ledgerAcList.find(e => e.dataId == this.selectedChCostTypeDetails.ledgerAc),
       } ) 
       
        this.editMode = true;        
              
      }   
      
    }, 2000);   
     this.sharedService.loading = false;    
  }
     
   get f() { return this.formChCost.controls; }

   chCostTypeDelete(): void {    
    if(this.selectedChCostTypeDetails.chCostId != '' ){
    this.requestmodel.strRequest =this.selectedChCostTypeDetails.chCostId
      if (confirm("Are you sure, you want to delete this?")) {
            this.ChCostTypesService.chCostTypesDetailsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if (this.responseDetails.status) {
              this.toasterService.success(this.responseDetails.message);
              this.formChCost.reset();
              this.route.navigate(['/chcosttypes']);
            }
            else {
              this.toasterService.warning(this.responseDetails.message);
            }
        });
      }
    }
  }

    startWithFilter = function (List: Dropdownmodel[], query: string): any[] {
    return List.filter(x => x.dataName.toLowerCase().includes(query.toLowerCase()));
  };

   getBankAcList(): void {
    this.requestmodel.strRequest = "E";
    this.commonService.getAccountList(this.requestmodel).subscribe((res) => {
      this.ledgerAcList = res;
    });
  }




  exit(): void {
    this.route.navigate(['/chcosttypes']);
  }
  
  checkDuplicateDesc(){
    var selectedData = this.formChCost.getRawValue();  
      this.requestmodel.strRequest = selectedData.chCostDesc;
    //  this.requestmodel.strRequest1 = selectedData.gcNoteNo;
      this.ChCostTypesService.checkDuplicateDesc(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (this.responseDetails.status) {
          //ignore
        }
        else{
          this.toasterService.warning(this.responseDetails.message);
          this.formChCost.patchValue({
            chCostDesc: ''  
          });
          
        }
      });
      
  }
   
  submitChCostTypesForm(): void {  
   if (this.formChCost.invalid) {
  this.toasterService.warning("Please enter mandatory fields");

  const controls = this.formChCost.controls;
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
    var selectedDataValue = this.formChCost.getRawValue();
    
    
    
    this.formSubmitted = true; 
    this.chcosttypesModel.chCostId = this.selectedChCostTypeDetails.chCostId ;
    this.chcosttypesModel.chCostDesc = selectedDataValue.chCostDesc.toString().toUpperCase();
    this.chcosttypesModel.sacCode = selectedDataValue.sacCode;
    this.chcosttypesModel.gstPct = selectedDataValue.gstPct.toString();
    //  this.chcosttypesModel.ledgerAc = selectedDataValue.ledgerAc.dataId;
  this.chcosttypesModel.ledgerAc = selectedDataValue.ledgerAc?selectedDataValue.ledgerAc.dataId:"";
  //  this.trippaymentsmodel.amountPaid = selectedDataValue.amountPaid.toString();
   // this.trippaymentsmodel.remarks = selectedDataValue.remarks.toString().toUpperCase();

  //  this.trippaymentsmodel.yearId = this.year;
    this.chcosttypesModel.loggedInUser = this.loggedInUserID;

    this.ChCostTypesService.ChCostTypesSubmitted(this.chcosttypesModel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toasterService.success(this.responseDetails.message);
        this.formChCost.reset();
        this.route.navigate(['/chcosttypes']);
      }
      else {
        this.toasterService.warning(this.responseDetails.message);
      }
    });
  }
}
  