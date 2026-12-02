import { Component, ViewChild  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { Finaccountmodel  } from 'src/app/models/finaccountmodel';
import { FinsaccountmasterService } from 'src/app/services/finaccountmaster.service';
import { FingroupService } from 'src/app/services/fingroup.service';
import { CommonService } from 'src/app/services/common.service';
import { ToastrService } from 'ngx-toastr';
import { Requestmodel } from 'src/app/models/requestmodel';
import { SharedService } from 'src/app/services/shared.service';
import { ChallanmasterService } from 'src/app/services/challanmaster.service';

@Component({
  selector: 'app-finaccountsmasteradd',
  templateUrl: './finaccountsmasteradd.component.html',
  styleUrls:['./finaccountsmasteradd.component.css']
})
export class FinaccountsmasteraddComponent { 
  loggedInUserID: string = '';
  userlogindate:string="";
  formAccountMaster!: FormGroup;
  formSubmitted = false;
  editMode = false;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  panName: string = "";
  createdBy : string = "";
  modifiedBy: string = "";
  branch: string = "";
  year: string = "";

  responseDetails = new Responsemodel();
  accountTypeList: Dropdownmodel[] = [];
  subAccountTypeList: Dropdownmodel[] = []; 
  ledgerList: Dropdownmodel[] = [];
  statelist: Dropdownmodel[] = [];
  selectedFinaccountMasterDetails = new Finaccountmodel();
  
  constructor(private route: Router, private formBuilder: FormBuilder, 
    private finaccountmodel: Finaccountmodel, private sharedService: SharedService,
    private finsaccountmasterService: FinsaccountmasterService,
        private challanmasterService :ChallanmasterService,
    private commonService: CommonService, private requestmodel:Requestmodel,
    private fingroupService :FingroupService, private toasterService: ToastrService) {
    this.finaccountmodel = new Finaccountmodel();
  
  }
  
  ngOnInit(): void {    
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);      
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
    .find((aa: { menuName: string; }) => aa.menuName === "Accounts/Ledger Master");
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
    else {
      this.route.navigate(['/']);
    }
    var userData3 = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData3 !== 'undefined' && userData3 !== null && userData3 !== '') {
      this.branch = userData3;
    }
    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    
    this.formAccountMaster = this.formBuilder.group({    
      accountName: new FormControl('',[Validators.required]),
      accountType: new FormControl('',[Validators.required]),
      subAccountType: new FormControl('',[Validators.required]),
      accountGroupFlag: new FormControl('',),
      accountLedgerType: new FormControl('',[Validators.required]),
      groupSortId: new FormControl('',),
      // schID: new FormControl('',[Validators.required]),
      schDesc: new FormControl('',),
      printName: new FormControl('',),
      accountAddress1: new FormControl('',),
      accountAddress2: new FormControl('',),
      accountAddress3: new FormControl('',),
      accountAddress4: new FormControl('',),
      stateCode: new FormControl('',),
      pinCode: new FormControl('',),
      accountPhone: new FormControl('',),
      accountContact1: new FormControl('',),
      accountMobile1: new FormControl('',),
      accountEmail1: new FormControl('',),
      accountFax: new FormControl('',),
      accountUrl: new FormControl('',),
      accountTAN: new FormControl('',),
      accountPAN: new FormControl('',),
      accountGstNo: new FormControl('',),
      tDSRate: new FormControl('',),
      accountCreditDays: new FormControl('',),
      accountCreditLimit: new FormControl('',),
      accountInterestRate: new FormControl('',),
      accountSecurityDep: new FormControl('',),
      accountBG: new FormControl('',),
      accountRemRef: new FormControl('',),
      accountStatus:new FormControl('Y',),
      isExpForLiabilityYN: new FormControl('N',),
      subLedgerYN: new FormControl('N',),
      subLedgerQry: new FormControl('',),
      isAdminExpYN: new FormControl('N',),
      hideBranch: new FormControl('N',),
      hideNonAdmin: new FormControl('N',),
      tdsLedgerYN: new FormControl('N',),
      onlineActiveYn: new FormControl('N',),
      username: new FormControl('',[Validators.required]),
      password: new FormControl('',[Validators.required]),
      sendEmail: new FormControl('N',),
      partyType: new FormControl('N',),
      contractValidity: new FormControl('',),
      vendorCode: new FormControl('',),
      bankName: new FormControl('',),
      bankBranch: new FormControl('',),
      bankAcType: new FormControl('',),
      bankAcNo: new FormControl('',),
      bankIfsc: new FormControl('',),
      statusColor: new FormControl('',),   
      accountShortname: new FormControl('',),    
      accountEmail2: new FormControl('',),    
      overdueEmail: new FormControl('',),   
      esc1Email: new FormControl('',),  
      billTargetDays: new FormControl('',),   
      cnRefYN: new FormControl('N',),  
      blockAct: new FormControl('N',), 
      costCodeYN: new FormControl('N',),
      overdueCreditLimit: new FormControl('',), 
      applyCreditLimit: new FormControl('N',),
    });    

    this.formAccountMaster.controls['username'].clearValidators();      
    this.formAccountMaster.controls['password'].clearValidators();  
    this.formAccountMaster.controls['username'].updateValueAndValidity();
    this.formAccountMaster.controls['password'].updateValueAndValidity();

    this.sharedService.loading = true;

    this.selectedFinaccountMasterDetails = this.finsaccountmasterService.getFinsaccountsDetails(); 
   
    if (this.selectedFinaccountMasterDetails.accountId != ''){
      this.requestmodel.strRequest=this.selectedFinaccountMasterDetails.accountType;
    }
    this.getaccounttypes();
    this.getsubaccounttypes(this.requestmodel);
    this.getledgerList();  
    this.getstatelist(); 
    

    setTimeout(() => {
      if (this.selectedFinaccountMasterDetails.accountId != '') {
        this.createdBy = this.selectedFinaccountMasterDetails.createdBy + " " + this.selectedFinaccountMasterDetails.createdDate;
        this.modifiedBy = this.selectedFinaccountMasterDetails.modifiedBy + " " + this.selectedFinaccountMasterDetails.modifiedDate; 
          this.formAccountMaster.patchValue(this.selectedFinaccountMasterDetails);   
          this.editMode=true;           
      }
    }, 2000);
    
    this.sharedService.loading = false;
  }
  // convenience getter for easy access to contact form fields
  get f() { return this.formAccountMaster.controls; }
  
    
  getaccounttypes(): void {
    this.fingroupService.getaccounttypes().subscribe((res) => {
      this.accountTypeList = res;
    });
  }
  
  getsubaccounttypes(request:Requestmodel): void {
    this.fingroupService.getsubaccounttypes(request).subscribe((res) => {
      this.subAccountTypeList = res;
    });
  }
  
  chkMandatoryRequired(e:any){
    if(e.target.value=="S"){
      this.requestmodel.strRequest = "addtransportmaster";
      this.requestmodel.strRequest1 = "panNo";
      this.commonService.chkMandatoryRequired(this.requestmodel).subscribe((res) => {
        if(res.status){
          if(res.message=="Y"){
            this.formAccountMaster.controls['accountPAN'].setValidators([Validators.required]);
          }
          else{
            this.formAccountMaster.controls['accountPAN'].clearValidators(); 
          }
          this.formAccountMaster.controls['accountPAN'].updateValueAndValidity(); 
          if(res.message=="H"){
            this.formAccountMaster.controls['accountPAN'].disable();
          }
        };
      });
    }    
  }
  
  onOwnerPanChange() {
    var selectedData = this.formAccountMaster.getRawValue();
    var pan = selectedData.accountPAN.toString().toUpperCase() ;
    var regexp = new RegExp('^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$')
    var test = regexp.test(pan);

    if(pan.length!=10){
      this.toasterService.warning("PAN No should be 10 characters...!");
      return;
    }
    else if(!test){
      this.toasterService.warning("Invalid PAN No...!");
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
            var ispanvalid = "N";
            if (res.result!= null) { 
              if(res.result.isValid){
                ispanvalid= "Y";
                this.panName = res.result.name;
              }  
            }        
            if(ispanvalid=="N"){          
              this.toasterService.warning("Invalid PAN No...!");
              this.formAccountMaster.patchValue({
                accountPAN: "",          
              });  
              return;
            }       
          }); 
        }    
      }); 
    }
  } 
  
  getstatelist(): void {
      this.commonService.getStateList().subscribe((res) => {
      this.statelist = res;
    });
  }

  onOnlineActiveChk(e: any) {
    if (e.target.value=='Y'){
      this.formAccountMaster.controls['username'].setValidators([Validators.required]);
      this.formAccountMaster.controls['password'].setValidators([Validators.required]);
    }
    else {
      this.formAccountMaster.controls['username'].clearValidators();      
      this.formAccountMaster.controls['password'].clearValidators();   
    }
    this.formAccountMaster.controls['username'].updateValueAndValidity();
    this.formAccountMaster.controls['password'].updateValueAndValidity();
  }

  chkAccountNameExits(e: any) { 
    if (this.selectedFinaccountMasterDetails.accountId == "")
    {
      this.requestmodel.strRequest = e.target.value; 
      this.fingroupService.chkActName(this.requestmodel).subscribe((res: Responsemodel) => {
        this.responseDetails = res;
        if (!this.responseDetails.status) {
          this.toasterService.warning(this.responseDetails.message);
          this.formAccountMaster.patchValue({
            accountName: ''
          });
        }
      });
    }
  }

  chkChange(e: any) { 
    if(e.target.checked){
      e.target.value='Y';
    }
    else{
      e.target.value='N';
    }
  }
   
  getledgerList(): void {
      this.finsaccountmasterService.getledgerList().subscribe((res) => {
      this.ledgerList = res;
    });
  }  

  accountTypeChange(e: any) { 
      console.log(e.target.value);
      this.requestmodel.strRequest = e.target.value;  
      this.getsubaccounttypes(this.requestmodel);
  } 

  
  deleteFinAccountMasterForm(): void {
    if(this.selectedFinaccountMasterDetails.accountId != '' ){
      this.sharedService.loading = true;
     this.requestmodel.strRequest =this.selectedFinaccountMasterDetails.accountId
      if (confirm("Are you sure, you want to delete this?")) {
            this.fingroupService.FinGroupDetailsDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if (this.responseDetails.status){              
              console.log(this.responseDetails.message);
              this.formAccountMaster.reset();
              this.route.navigate(['/finaccountsmasterlist']);
            } 
            else{
              console.log(this.responseDetails.message);  
              this.toasterService.warning(this.responseDetails.message);  
              return; 
            }   
        });
      }
      this.sharedService.loading = false;
    }
  }
  exit(): void {
    this.route.navigate(['/finaccountsmasterlist']);
  }
  
  
  
  //Submit user form details //
  submitFinAccountMasterForm(): void {
    if (this.formAccountMaster.invalid) {
      this.toasterService.warning("Please enter mandatory fields");

      const controls = this.formAccountMaster.controls;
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
    var selectedDataValue = this.formAccountMaster.getRawValue();
   
    this.sharedService.loading = true;
    this.formSubmitted = true;
    
    this.finaccountmodel.accountId          = this.selectedFinaccountMasterDetails.accountId != '' ? this.selectedFinaccountMasterDetails.accountId : '';
    this.finaccountmodel.accountName        = selectedDataValue.accountName.toString().toUpperCase();
    this.finaccountmodel.accountType        = selectedDataValue.accountType.toString().toUpperCase();
    this.finaccountmodel.subAccountType     = selectedDataValue.subAccountType? selectedDataValue.subAccountType :"1";
    this.finaccountmodel.accountGroupFlag   = "A";
    this.finaccountmodel.groupSortId        = "0";
    this.finaccountmodel.accountLedgerType  = selectedDataValue.accountLedgerType.toString().toUpperCase();
    this.finaccountmodel.printName          = selectedDataValue.printName.toString().toUpperCase();
    this.finaccountmodel.accountAddress1    = selectedDataValue.accountAddress1.toString().toUpperCase();
    this.finaccountmodel.accountAddress2    = selectedDataValue.accountAddress2.toString().toUpperCase();
    this.finaccountmodel.accountAddress3    = selectedDataValue.accountAddress3.toString().toUpperCase();
    this.finaccountmodel.accountAddress4    = selectedDataValue.accountAddress4.toString().toUpperCase();
    this.finaccountmodel.stateCode          = selectedDataValue.stateCode.toString().toUpperCase();
    this.finaccountmodel.pinCode            = selectedDataValue.pinCode;
    this.finaccountmodel.accountPhone       = selectedDataValue.accountPhone;
    this.finaccountmodel.accountMobile1     = selectedDataValue.accountMobile1;
    this.finaccountmodel.accountContact1    = selectedDataValue.accountContact1;
    this.finaccountmodel.accountEmail1      = selectedDataValue.accountEmail1;
    this.finaccountmodel.accountFax         = selectedDataValue.accountFax;
    this.finaccountmodel.accountUrl         = selectedDataValue.accountUrl;
    this.finaccountmodel.accountTAN         = selectedDataValue.accountTAN.toString().toUpperCase();
    this.finaccountmodel.accountPAN         = selectedDataValue.accountPAN.toString().toUpperCase();
    this.finaccountmodel.accountGstNo       = selectedDataValue.accountGstNo.toString().toUpperCase();
    this.finaccountmodel.tDSRate            = selectedDataValue.tDSRate;
    this.finaccountmodel.accountCreditDays  = selectedDataValue.accountCreditDays;
    this.finaccountmodel.accountCreditLimit = selectedDataValue.accountCreditLimit;
    this.finaccountmodel.accountSecurityDep = selectedDataValue.accountSecurityDep;
    this.finaccountmodel.accountInterestRate= selectedDataValue.accountInterestRate;
    this.finaccountmodel.accountBG          = selectedDataValue.accountBG;
    this.finaccountmodel.accountRemRef      = selectedDataValue.accountRemRef.toString().toUpperCase();
    this.finaccountmodel.accountStatus      = selectedDataValue.accountStatus? selectedDataValue.accountStatus:"N";
    this.finaccountmodel.globalAc           = "Y";
    this.finaccountmodel.hO_Account         = "N";
    this.finaccountmodel.isExpForLiabilityYN= selectedDataValue.isExpForLiabilityYN;
    this.finaccountmodel.subLedgerYN        = selectedDataValue.subLedgerYN? selectedDataValue.subLedgerYN :"N";
    this.finaccountmodel.subLedgerQry       = selectedDataValue.subLedgerQry?selectedDataValue.subLedgerQry:'';
    this.finaccountmodel.costCodeYN         = selectedDataValue.costCodeYN//"N";
    this.finaccountmodel.manualJv           = "N";
    this.finaccountmodel.isAdminExpYN       = selectedDataValue.isAdminExpYN? selectedDataValue.isAdminExpYN :"N";
    this.finaccountmodel.hideBranch         = selectedDataValue.hideBranch? selectedDataValue.hideBranch :"N";
    this.finaccountmodel.hideNonAdmin       = selectedDataValue.hideNonAdmin? selectedDataValue.hideNonAdmin :"N";
    this.finaccountmodel.tdsLedgerYN        = selectedDataValue.tdsLedgerYN? selectedDataValue.tdsLedgerYN :"N";
    this.finaccountmodel.onlineActiveYn     = selectedDataValue.onlineActiveYn? selectedDataValue.onlineActiveYn :"N";
    this.finaccountmodel.username           = selectedDataValue.username?selectedDataValue.username:'';
    this.finaccountmodel.password           = selectedDataValue.password?selectedDataValue.password:'';
    this.finaccountmodel.sendEmail          = selectedDataValue.sendEmail? selectedDataValue.sendEmail :"N";
    this.finaccountmodel.partyType          = selectedDataValue.partyType;
    this.finaccountmodel.contractValidity   = selectedDataValue.contractValidity;
    this.finaccountmodel.staxEX             = "N";
    this.finaccountmodel.vendorCode         = selectedDataValue.vendorCode.toString().toUpperCase();
    this.finaccountmodel.bankName           = selectedDataValue.bankName.toString().toUpperCase();
    this.finaccountmodel.bankBranch         = selectedDataValue.bankBranch.toString().toUpperCase();
    this.finaccountmodel.bankAcNo           = selectedDataValue.bankAcNo;
    this.finaccountmodel.bankAcType         = selectedDataValue.bankAcType;
    this.finaccountmodel.bankIfsc           = selectedDataValue.bankIfsc.toString().toUpperCase();
    this.finaccountmodel.blockAct           = selectedDataValue.blockAct; //'N';
    this.finaccountmodel.statusColor        = selectedDataValue.statusColor;
    this.finaccountmodel.accountShortname   = selectedDataValue.accountShortname.toString().toUpperCase();
    this.finaccountmodel.accountEmail2         = selectedDataValue.accountEmail2;
    this.finaccountmodel.overdueEmail         = selectedDataValue.overdueEmail;
    this.finaccountmodel.esc1Email         = selectedDataValue.esc1Email;
    this.finaccountmodel.cnRefYN         = selectedDataValue.cnRefYN;
    this.finaccountmodel.billTargetDays         = selectedDataValue.billTargetDays;
    this.finaccountmodel.overdueCreditLimit         = selectedDataValue.overdueCreditLimit;
    this.finaccountmodel.applyCreditLimit         = selectedDataValue.applyCreditLimit;
    // this.finaccountmodel.schID              = selectedDataValue.schID;
    this.finaccountmodel.schID              = '';
    this.finaccountmodel.loggedInUserID     = this.loggedInUserID;

    this.finsaccountmasterService.finsaccountsDetailsSubmitted(this.finaccountmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.toasterService.success(this.responseDetails.message);
        this.formAccountMaster.reset();
        this.route.navigate(['/finaccountsmasterlist']);
      }
      else {
        this.toasterService.warning(this.responseDetails.message);
      }
    });
    this.sharedService.loading = false;
  }
    
}
  
  
  
  
  