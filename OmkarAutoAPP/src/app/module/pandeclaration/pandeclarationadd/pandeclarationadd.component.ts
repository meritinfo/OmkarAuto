import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Constants } from 'src/app/common/constants';
import { Pandeclarationmodel } from 'src/app/models/pandeclarationmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { PandeclarationService } from 'src/app/services/pandeclaration.service';
import { PanwisetdsrateService } from 'src/app/services/panwisetdsrate.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import { SharedService } from 'src/app/services/shared.service';

@Component({
  selector: 'app-pandeclarationadd',
  templateUrl: './pandeclarationadd.component.html',
  styleUrls: ['./pandeclarationadd.component.css']
})
export class PandeclarationaddComponent {
  loggedInUserID: string = '';
  formPanMaster!: FormGroup;
  formSubmitted = false;
  editMode      = false;
  year          : string = '';
  branch        : string = '';
  loginDate     : string = '';
  createStatus  = false;
  editStatus    = false;
  deleteStatus  = false;
  viewStatus    = false; 
  dashboard     : string ="";
  minDate       : string = '';
  minDt         : string = '';
  mDate         : string = '';
  maxDate       : string = '';
  fromDate      : string = '';
  responseDetails = new Responsemodel();
  selectedPandeclarationmodel = new Pandeclarationmodel();
  driverPhotoData: [] = [];
  driverPhotoPreview: any;
  uploadedDrLic: string = "";

  @ViewChild('drivingLicenseInput', {
    static: true
  }) drivingLicenseInput: any;
  

  constructor(private route: Router, private formBuilder: FormBuilder,
    private pandeclarationmodel: Pandeclarationmodel,
    private pandeclarationService: PandeclarationService,
    private panwisetdsrateService: PanwisetdsrateService,
    private commonService: CommonService,
    private sharedService : SharedService,
    private toasterService: ToastrService, private requestmodel: Requestmodel) {
    this.pandeclarationmodel = new Pandeclarationmodel();
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
        .find(((aa: { menuName: string; }) => aa.menuName === "PAN Declaration"));
      if (privilegeStatus) {
        this.createStatus = privilegeStatus.createYN.toLowerCase() === "y" ? true : false;
        this.editStatus = privilegeStatus.editYN.toLowerCase() === "y" ? true : false;
        this.deleteStatus = privilegeStatus.deleteYN.toLowerCase() === "y" ? true : false;
        this.viewStatus = privilegeStatus.viewYN.toLowerCase() === "y" ? true : false;
      }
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

    this.selectedPandeclarationmodel = this.pandeclarationService.getPanDeclarationDetails();
    this.formPanMaster = this.formBuilder.group({
      panNo       : new FormControl('', [Validators.required]),
      panOwner    : new FormControl('', [Validators.required]),
      activeYN    : new FormControl('Y'),
      remarks     : new FormControl('', ),    
    });

    this.formPanMaster.controls['activeYN'].disable(); 

    if (this.selectedPandeclarationmodel.panId != '') {
      this.uploadedDrLic = Constants.UploadFolderPath + 'pandeclare/' + this.selectedPandeclarationmodel.attach1;      
      this.formPanMaster.patchValue(this.selectedPandeclarationmodel);

      this.formPanMaster.controls['panNo'].disable();
      this.formPanMaster.controls['panOwner'].disable();
      this.formPanMaster.controls['activeYN'].enable(); 
      this.editMode = true;
    }
  }
  get f() { return this.formPanMaster.controls; }

  deletePanDeclaratiForm(): void {
    if (this.selectedPandeclarationmodel.panId != '') {
      this.requestmodel.strRequest = this.selectedPandeclarationmodel.panId
      if (confirm("Are you sure, you want to delete this?")) {
        this.pandeclarationService.panDeclarationDelete(this.requestmodel).subscribe((res: Responsemodel) => {
          this.responseDetails = res;
          if(this.responseDetails.status){
            this.toasterService.success(this.responseDetails.message);
            this.formPanMaster.reset();
            this.route.navigate(['/pandeclare']);
          }
          else{
            this.toasterService.warning(this.responseDetails.message);        
          }   
        });
      }
    }
  }

  chkDuplicatePanDeclaration() { 
    if (this.selectedPandeclarationmodel.panId == "")
    {  
      var selectedData = this.formPanMaster.getRawValue();   
      var pan = selectedData.panNo ;
      var regexp = new RegExp('^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$')
      var test = regexp.test(pan);
      var tdsPct = 0;
      if(pan.length!=10){
        this.toasterService.warning("PAN No should be 10 characters...!");
        this.formPanMaster.patchValue({
          panNo: ''
        });
        return;
      }
      else if(!test){
        this.toasterService.warning("Invalid PAN No...!");
        this.formPanMaster.patchValue({
          panNo: ''
        });
        return;
      }
      this.requestmodel.strRequest = selectedData.panNo; 
      this.requestmodel.strRequest1= this.year;
      this.pandeclarationService.chkDuplicatePanDeclaration(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (!this.responseDetails.status) {
          this.toasterService.warning(this.responseDetails.message);
          this.formPanMaster.patchValue({
            panNo: ''
          });
        }
      });
    }
  }


  exit(): void {
    this.route.navigate(['/pandeclare']);
  }

  submitpanDeclarationForm() {
    if (this.formPanMaster.invalid) {
      this.toasterService.warning("Please enter mandatory fields");

      const controls = this.formPanMaster.controls;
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

    var file1 = this.drivingLicenseInput.nativeElement.files[0];

    if(this.selectedPandeclarationmodel.panId==""){
      if (typeof file1 !== 'undefined') {
        //ignore
      }
      else{
        this.toasterService.warning("Please attach  Attachment 1.")
        return;
      }
    }
    this.formSubmitted = true;
    var selectedDataVal = this.formPanMaster.getRawValue()
    this.pandeclarationmodel.panId = this.selectedPandeclarationmodel.panId;
    this.pandeclarationmodel.yearId = this.year;
    this.pandeclarationmodel.panNo = selectedDataVal.panNo.toString().toUpperCase();
    this.pandeclarationmodel.panOwner = selectedDataVal.panOwner.toString().toUpperCase();
    this.pandeclarationmodel.activeYN = selectedDataVal.activeYN;
    this.pandeclarationmodel.remarks = selectedDataVal.remarks.toString().toUpperCase();
    this.pandeclarationmodel.loggedInUser = this.loggedInUserID;
    
    let formData = new FormData();
    formData.append('attach1', this.drivingLicenseInput.nativeElement.files[0]);
    formData.append('datadetails', JSON.stringify(this.pandeclarationmodel));
    this.pandeclarationService.panDeclarationSave(formData).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toasterService.success(this.responseDetails.message);
        this.formPanMaster.reset();
        this.route.navigate(['/pandeclare']);
      }
      else {
        this.toasterService.warning(this.responseDetails.message);
      }
    });
  }
  }