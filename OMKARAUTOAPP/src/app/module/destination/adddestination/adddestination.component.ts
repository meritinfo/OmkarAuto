import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Destinationmodel } from 'src/app/models/destinationmodel';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { SharedService } from 'src/app/services/shared.service';
import { CommonService } from 'src/app/services/common.service';
import { DestinationService } from 'src/app/services/destination.service';
import { BranchMasterService } from 'src/app/services/branchmaster.service';

@Component({
  selector: 'app-adddestination',
  templateUrl: './adddestination.component.html',
  styleUrls: ['./adddestination.component.css']
})
export class AdddestinationComponent {

  loggedInUserID: string = '';
  branch: string = '';
  formUser!: FormGroup;
  formSubmitted = false;
  editMode = false;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  responseDetails = new Responsemodel();
  branchList: Dropdownmodel[] = [];
  stateList: Dropdownmodel[] = [];

  List: Dropdownmodel[] = [];
  selectedDestinationDetails = new Destinationmodel();

  constructor(private route: Router, private formBuilder: FormBuilder,
    private sharedService: SharedService, private branchmasterService: BranchMasterService, 
    private destinationModel: Destinationmodel, private destinationService: DestinationService, 
    private commonService: CommonService, private requestmodel:Requestmodel,
     private toasterService: ToastrService ) {
    this.destinationModel = new Destinationmodel();
  }
  
  ngOnInit(): void {

    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((aa: { menuName: string; }) => aa.menuName === "Create Destinations");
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
    
    var userData3 = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData3 !== 'undefined' && userData3 !== null && userData3 !== '') {
      this.branch = userData3;
    }

    this.sharedService.loading=true;

    this.getBranchList();
    this.getStateList();
    this.chkMandatoryRequired();

    this.selectedDestinationDetails = this.destinationService.getDestinationDetails();
    this.formUser = this.formBuilder.group({
      centreName: new FormControl('', [Validators.required, Validators.minLength(2)]),
      acctBranch: new FormControl(this.branch,[Validators.required]),
      stateCode: new FormControl('', [Validators.required]), 
      pinCode: new FormControl('', [Validators.required]),
    });
    if (this.selectedDestinationDetails.centreid != '') {
      this.formUser.patchValue(this.selectedDestinationDetails);          
      this.editMode = true;
    }  
    
    this.sharedService.loading=false; 
  }

  // convenience getter for easy access to contact form fields
  get f() { return this.formUser.controls; }

  //Get Branch List details //
  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }

  //Get Module List details //
  getStateList(): void {
    this.commonService.getStateList().subscribe((res) => {
      this.stateList = res;
    });
  }

  
  chkMandatoryRequired(){
    this.requestmodel.strRequest = "adddestination";
    this.requestmodel.strRequest1 = "pinCode";
    this.commonService.chkMandatoryRequired(this.requestmodel).subscribe((res) => {
      if(res.status){
        if(res.message=="Y"){
          this.formUser.controls['pinCode'].setValidators([Validators.required]);
        }
        else{
          this.formUser.controls['pinCode'].clearValidators(); 
        } 
        if(res.message=="H"){
          this.formUser.controls['pinCode'].disable();
        }
        this.formUser.controls['pinCode'].updateValueAndValidity(); 
      };
    });
  }

  chkBranchNameExits(e: any) { 
    if (this.selectedDestinationDetails.centreid == "")
    {      
      this.sharedService.loading = true;
      this.requestmodel.strRequest = e.target.value; 
      this.branchmasterService.chkBranchNameExits(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (!this.responseDetails.status) {
          this.toasterService.warning(this.responseDetails.message);
          this.formUser.patchValue({
            centreName: ''
          });
        }
      });
      this.sharedService.loading = false;
    }
  }

  deleteDestinationForm(): void {
    if(this.selectedDestinationDetails.centreid != '' ){      
    this.sharedService.loading=true;
     this.requestmodel.strRequest =this.selectedDestinationDetails.centreid
      if (confirm("Are you sure, you want to delete this?")) {
            this.branchmasterService.branchMasterDetailsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if (this.responseDetails.status) {
              this.toasterService.success(this.responseDetails.message);
              this.formUser.reset();
              this.route.navigate(['/destinationlist']);
            }
            else {
              this.toasterService.warning(this.responseDetails.message);
            }      
        });
      }
      
    this.sharedService.loading=false;
    }
  }
  exit(): void {
    this.route.navigate(['/destinationlist']);
  }


  //Submit user form details //
  submitDestinationForm(): void {
   if (this.formUser.invalid) {
  this.toasterService.warning("Please enter mandatory fields");

  const controls = this.formUser.controls;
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

    this.sharedService.loading=true;
    this.formSubmitted = true;
    this.destinationModel.centreid = this.selectedDestinationDetails.centreid;
    var selectedDataValue = this.formUser.getRawValue();
    this.destinationModel.centreName      = selectedDataValue.centreName.toString().toUpperCase();
    this.destinationModel.pinCode         = selectedDataValue.pinCode.toString();
    this.destinationModel.acctBranch      = selectedDataValue.acctBranch.toString();
    this.destinationModel.stateCode       = selectedDataValue.stateCode.toString();
    this.destinationModel.loggedInUserID  = this.loggedInUserID;

    this.destinationService.destinationDetailsSubmitted(this.destinationModel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toasterService.success(this.responseDetails.message);
        this.formUser.reset();
        this.route.navigate(['/destinationlist']);
      }
      else {
        this.toasterService.warning(this.responseDetails.message);
      }      
    });    
    this.sharedService.loading=false;
  }
}

