import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { Configfiscalyearmodel } from 'src/app/models/configfiscalyearmodel';
import { CommonService } from 'src/app/services/common.service';
import { ToastrService } from 'ngx-toastr';
import { Requestmodel } from 'src/app/models/requestmodel';
import { SharedService } from 'src/app/services/shared.service';

@Component({
  selector: 'app-configfiscalyearadd',
  templateUrl: './configfiscalyearadd.component.html',
  styleUrls: ['./configfiscalyearadd.component.css']
})

export class ConfigfiscalyearaddComponent{ 
  loggedInUserID: string = '';
  userlogindate:string="";
  formFiscalYear!: FormGroup;
  formSubmitted = false;
  editMode = false;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  responseDetails = new Responsemodel();

  fiscalYearList: Dropdownmodel[] = [];

  selectedConfigfiscalyearmodelDetails = new Configfiscalyearmodel();

  constructor(private route: Router, private formBuilder: FormBuilder, 
    private configfiscalyearmodel: Configfiscalyearmodel,private sharedService:SharedService,
    private commonService: CommonService,
    private requestmodel:Requestmodel,
    private toasterService: ToastrService) {
    this.configfiscalyearmodel = new Configfiscalyearmodel();
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Config Fiscal Year");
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
      var userlogindate =sessionStorage.getItem('loginDate')?.toString();
    
    if (typeof userData !== 'undefined' && userData !== null && userData !== '') {
      this.loggedInUserID = userData;
    }
    if (this.loggedInUserID) {
      console.log(this.loggedInUserID);
    }
    else {
      this.route.navigate(['/']);
    }
    
    this.formFiscalYear = this.formBuilder.group({
      yearID: new FormControl('',[Validators.required]),
      yearLockedHO: new FormControl('N'),
      yearLockedBranch: new FormControl('N'),
      lockOpBal: new FormControl('N'),
      lockCarryForward: new FormControl('N'),
    });  
    this.formFiscalYear.controls['yearID'].disable();  
    this.getYearList();
    this.sharedService.loading = true;
    this.selectedConfigfiscalyearmodelDetails = this.sharedService.getConfigfiscalyearDetails();

    setTimeout(() => {
      if (this.selectedConfigfiscalyearmodelDetails.yearID != '') {
          this.formFiscalYear.patchValue(this.selectedConfigfiscalyearmodelDetails);
          this.editMode=true;
        }
    }, 2000);
    
    this.sharedService.loading = false;
  }
// convenience getter for easy access to contact form fields
  get f() { return this.formFiscalYear.controls; }

  exit(): void {
    this.route.navigate(['/configyears']);
  }

  getYearList():void{
    this.sharedService.getFiscalYear().subscribe((res) => {
      this.fiscalYearList = res;
    });
  } 

 //Submit user form details //
  fiscalYearSubmitted(): void {
   if (this.formFiscalYear.invalid) {
     this.toasterService.warning("Please enter mandatory fields");
     const controls = this.formFiscalYear.controls;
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
    var selectedDataValue = this.formFiscalYear.getRawValue();
    this.formSubmitted = true;
    this.configfiscalyearmodel.yearID = this.selectedConfigfiscalyearmodelDetails.yearID;
    this.configfiscalyearmodel.yearLockedHO= selectedDataValue.yearLockedHO.toString().toUpperCase();
    this.configfiscalyearmodel.yearLockedBranch= selectedDataValue.yearLockedBranch.toString().toUpperCase();
    this.configfiscalyearmodel.lockOpBal=selectedDataValue.lockOpBal.toString().toUpperCase();
    this.configfiscalyearmodel.lockCarryForward=selectedDataValue.lockCarryForward.toString().toUpperCase();

    this.sharedService.loading = true;
    this.sharedService.fiscalYearSubmitted(this.configfiscalyearmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      console.log(this.responseDetails.message);
      this.formFiscalYear.reset();
      this.route.navigate(['/configyears']);
    });  
    this.sharedService.loading = false;
  }
}
