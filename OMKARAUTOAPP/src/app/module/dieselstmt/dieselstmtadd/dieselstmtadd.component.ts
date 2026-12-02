import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Reportmodel } from 'src/app/models/reportmodel';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Responsemodel } from 'src/app/models/responsemodel';
import { CommonService } from 'src/app/services/common.service';
import { DieselstmtService } from 'src/app/services/dieselstmt.service';
import { Dieselstatementmodel } from 'src/app/models/dieselstatementmodel';
import { SharedService } from 'src/app/services/shared.service';
import { Requestmodel } from 'src/app/models/requestmodel';
import * as XLSX from 'xlsx';
const { read, write, utils } = XLSX;
type AOA = any[][];


@Component({
  selector: 'app-dieselstmtadd',
  templateUrl: './dieselstmtadd.component.html',
  styleUrls: ['./dieselstmtadd.component.css']
})
export class DieselstmtaddComponent {
  loggedInUserID: string = '';
  year: string = '';
  loginDate: string = '';
  fromDate: string = '';
  minDate: string = '';
  maxDate: string = '';
  branch: string = '';
  vehicleList: Dropdownmodel[] = [];
  branchList: Dropdownmodel[] = [];
  driverLists: Dropdownmodel[] = [];
  accountList:Dropdownmodel[] = [];
  locationList: Dropdownmodel[] = [];
  formDieselStatement!: FormGroup;
  selectedDieselStmtDetails = new Dieselstatementmodel()
  seriesDoc: string = "";

  keywordLocation = 'dataName';
  editMode = false;
  createmode = true;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  importTrue= false;

  formSubmitted = false;
  responseDetails = new Responsemodel();
 
  constructor(private reportmodel: Reportmodel, 
    private requestmodel:Requestmodel,private dieselStatementmodel:Dieselstatementmodel,
    private route: Router, private formBuilder: FormBuilder, private commonService: CommonService,
    private sharedService: SharedService,
    private dieselstatementService: DieselstmtService, private toasterService: ToastrService) {
      this.dieselStatementmodel= new Dieselstatementmodel();
  }

  ngOnInit(): void {

    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
      .find((( aa: { menuName: string; }) => aa.menuName === "Diesel Data Import"));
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

    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    var branchData = sessionStorage.getItem('userBranch')?.toString();
    if (typeof branchData !== 'undefined' && branchData !== null && branchData !== '') {
      this.branch = branchData;

    }
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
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
    
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
    this.fromDate = this.minDate ;
    
    this.sharedService.loading=true;   
 
    this.getBranchList();
    this.getDriverList();
    this.getVehicleNoList();
    this.getAcountList();
    this.getLocationList();

    this.selectedDieselStmtDetails = this.dieselstatementService.getDieselImportDetails();
    this.formDieselStatement = this.formBuilder.group({
      branchCode: new FormControl(this.branch, [Validators.required]),
      billStmtDate: new FormControl(this.loginDate, [Validators.required]),
      fromDate: new FormControl(this.fromDate, [Validators.required]),
      toDate: new FormControl(this.loginDate, [Validators.required]),
      dfVendor: new FormControl('', [Validators.required]),
      totalDslLtrs: new FormControl(''),
      totalDslAmt: new FormControl('',[Validators.required]),
      remarks: new FormControl(''),
      // driverId: new FormControl('', [Validators.required]),
      // fromloc: new FormControl('', [Validators.required]),
      // toloc: new FormControl('', [Validators.required]),
      arrayList: this.formBuilder.array([this.createInitialArray()])        
    });
    
    this.sharedService.loading=false;       
    setTimeout(() => {
      this.formArray.controls[0].get("amount")?.disable();
      if (this.selectedDieselStmtDetails.masterID != '') {
        this.formDieselStatement.patchValue(this.selectedDieselStmtDetails);
        this.formDieselStatement.patchValue({
          billStmtDate:this.commonService.formatDate(this.selectedDieselStmtDetails.billStmtDate),
          fromDate:this.commonService.formatDate(this.selectedDieselStmtDetails.fromDate),
          toDate:this.commonService.formatDate(this.selectedDieselStmtDetails.toDate),
          dfVendor: this.accountList.find(e => e.dataId == this.selectedDieselStmtDetails.dfVendor),
          driverId: this.driverLists.find(e => e.dataId == this.selectedDieselStmtDetails.driverId),  
        })
        if(this.selectedDieselStmtDetails.findocid!="0"){
          this.getFinDocDetails(this.selectedDieselStmtDetails.findocid);
        }
        this.editMode=true;
        this.getDieselStmtInnerGridList();
        this.formDieselStatement.controls['billStmtDate'].disable();     
        this.formDieselStatement.controls['fromDate'].disable();  
        this.formDieselStatement.controls['toDate'].disable();  
        this.formDieselStatement.controls['dfVendor'].disable(); 
        this.formDieselStatement.controls['driverId'].disable();     
      }    
    }, 2000);
   
    this.formDieselStatement.controls['branchCode'].disable();  
    this.formDieselStatement.controls["totalDslLtrs"].disable();
    this.formDieselStatement.controls["totalDslAmt"].disable();
  }

  get f() { return this.formDieselStatement.controls; }
  get formArray() {
    return this.formDieselStatement.get("arrayList") as FormArray;
  }

  
  createInitialArray() {
    return this.formBuilder.group({
      transRefNo:  ['', []],
      vehicleNo:  ['', []],
      transDateTime:  [this.loginDate, []],
      hsdAdvTyps: ['', []],
      dslQty:  ['', []],
      dslRate:  ['', []],
      amount:  ['', []],
    });
  }
  
  getBranchList(): void {
    this.commonService.getBranchList().subscribe((res) => {
      this.branchList = res;
    });
  }
  
  getDriverList(): void {
    this.commonService.getDriverList().subscribe((res) => {
      this.driverLists = res;
    });
  }
  
  getLocationList(): void {
    this.commonService.getLocationList().subscribe((res) => {
      this.locationList = res;
    });
  }

  addItem(index: number): void {
    var selectedData= this.formDieselStatement.getRawValue();
    var arr= selectedData.arrayList;
       if (arr[index].vehicleNo?arr[index].vehicleNo.dataId:""!= "" && arr[index].dslQty != "" && arr[index].dslRate != "") {
     this.formArray.push(this.createInitialArray());
    } 
    else {
     this.toasterService.warning("Please enter vehicle no ,dslQty & dslRate");
    }
    this.formArray.controls[index+1].get("amount")?.disable();
  }

  removeItem(index: number) {
    if (confirm("Are you sure, you want to delete this row?")) {
      this.formArray.removeAt(index);
    }
    this.calculateTotal();
  }


  getVehicleNoList(): void {
    this.commonService.getVehicleIdList().subscribe((res) => {
      this.vehicleList = res;
    });
  }

  getAcountList(): void {    
    this.requestmodel.strRequest="D"
    this.commonService.getAccountList(this.requestmodel).subscribe((res) => {
      this.accountList = res;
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
    return List.filter(x => x.dataName.toLowerCase().endsWith(query.toLowerCase()));
  };
 
  getFinDocDetails(finId: string){
    this.requestmodel.strRequest=finId;
    this.commonService.getFinDocDetails(this.requestmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if (this.responseDetails.status) {
        this.seriesDoc = res.message;
      } 
      else{
        this.seriesDoc = '';
      }
    });
  }

  getDieselStmtInnerGridList(): void {
    this.requestmodel.strRequest = this.selectedDieselStmtDetails.masterID;
    this.dieselstatementService.getDieselImportInnerGridList(this.requestmodel).subscribe((res) => {
      this.dieselStatementmodel = res;
      this.formArray.clear();      
      
      for (let i = 0; i < res.dieselStmtDtlsList.length; i++) {
        this.formArray.push(this.createInitialArray());   
        this.formArray.controls[i].get("transRefNo")?.setValue(res.dieselStmtDtlsList[i].transRefNo);
        this.formArray.controls[i].get("vehicleNo")?.setValue(this.vehicleList.find(e => e.dataId == res.dieselStmtDtlsList[i].vehicleMasterId));
        this.formArray.controls[i].get("transDateTime")?.setValue(this.commonService.formatDate(res.dieselStmtDtlsList[i].transDateTime));
        this.formArray.controls[i].get("hsdAdvTyps")?.setValue(res.dieselStmtDtlsList[i].hsdAdvTyps);
        this.formArray.controls[i].get("dslQty")?.setValue(res.dieselStmtDtlsList[i].dslQty);
        this.formArray.controls[i].get("dslRate")?.setValue(res.dieselStmtDtlsList[i].dslRate);
        this.formArray.controls[i].get("amount")?.setValue(res.dieselStmtDtlsList[i].amount);        

        this.formArray.controls[i].get("transRefNo")?.disable();
        this.formArray.controls[i].get("vehicleNo")?.disable();
        this.formArray.controls[i].get("transDateTime")?.disable();
        this.formArray.controls[i].get("hsdAdvTyps")?.disable();        
        this.formArray.controls[i].get("dslQty")?.disable();
        this.formArray.controls[i].get("dslRate")?.disable();
        this.formArray.controls[i].get("amount")?.disable();
      }
     
    });  
  }

           
  data: AOA = [[1, 2]];

  onFileChange(evt: any) {

    const target: DataTransfer = <DataTransfer>(evt.target);
    if (target.files.length !== 1) throw new Error('Cannot use multiple files');
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      const bstr: string = e.target.result;
      const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary', cellText: false, cellDates: true, raw: true});
      const wsname: string = wb.SheetNames[0];
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];
      
      this.data = <AOA>(XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, dateNF: 'dd-MM-yyyy HH:mm:ss' }));
      this.formArray.clear();
      for (let i = 1; i < this.data.length; i++) { 
        setTimeout(() => {
          const row = this.data[i];
          if (row  && row[0] && row[0]!=""  && row[0]!=undefined)  
          {      
            if (row[3].toString().toUpperCase()=="SALE" ||
                row[3].toString().toUpperCase()=="REVERSED")  
            {           
              this.formArray.push(this.createInitialArray());
              var startDt = new Date(row[1]);    
              // const value = row[1].toString().replace(/-/g, '/');
              // const [datePart, timePart] = value.split(' ');
              // const [day, month, year] = datePart.split('/').map(Number);
              // // const [hour, minute, second] = timePart.split(':').map(Number);
              // // const transDate = new Date(year, month - 1, day, hour, minute, second);
              // const transDate = new Date(year, month - 1, day);
              this.formArray.controls[i-1].get("transRefNo")?.setValue(row[0]);
              //this.formArray.controls[j].get("vehicleNo")?.setValue(this.data[i+1][2]);
              this.formArray.controls[i-1].get("vehicleNo")?.setValue(this.vehicleList.find(e => e.dataName == row[2]));
              //if(!isNaN(startDt.getTime())){
                this.formArray.controls[i-1].get("transDateTime")?.setValue(startDt.toLocaleDateString('en-CA').toString());
              //}
              // else{
              //   this.formArray.controls[j].get("transDateTime")?.setValue(transDate.toLocaleDateString('en-CA').toString());
              // }
              //this.formArray.controls[j].get("transDateTime")?.setValue(this.data[i+1][3]);
              this.formArray.controls[i-1].get("dslRate")?.setValue(row[5]);
              this.formArray.controls[i-1].get("hsdAdvTyps")?.setValue(row[3]);
              if(row[3].toString().toUpperCase()=="SALE"){
                this.formArray.controls[i-1].get("dslQty")?.setValue(row[4]);
                this.formArray.controls[i-1].get("amount")?.setValue(row[6]);
              }
              else{              
                this.formArray.controls[i-1].get("dslQty")?.setValue('-'+row[4].toString());
                this.formArray.controls[i-1].get("amount")?.setValue('-'+row[6].toString());
              }
              this.formArray.controls[i-1].get("transRefNo")?.disable();
              this.formArray.controls[i-1].get("vehicleNo")?.disable();
              this.formArray.controls[i-1].get("transDateTime")?.disable();
              this.formArray.controls[i-1].get("hsdAdvTyps")?.disable();     
              this.formArray.controls[i-1].get("dslQty")?.disable();
              this.formArray.controls[i-1].get("dslRate")?.disable();     
              this.formArray.controls[i-1].get("amount")?.disable();  
            }     
          }  
        },);     
      }
    };     
    reader.readAsBinaryString(target.files[0]);
    
    setTimeout(() => {
      this.calculateTotal();
    }, 500);
  }
  

  calculateAmt(i: number, event: any) {    
    var selectedData = this.formDieselStatement.getRawValue();   
    if (selectedData.arrayList[i].dslQty!=''&& selectedData.arrayList[i].dslRate!='' ){     
      var pro =  parseFloat(selectedData.arrayList[i].dslQty)*parseFloat(selectedData.arrayList[i].dslRate);
      this.formArray.controls[i].get("amount")?.setValue(pro);
      // totalProAmount = totalProAmount + pro;
    }
    this.calculateTotal();
  }

  
  calculateTotal() {
    var totalDslLtrs= 0;
    var totalDslAmt= 0;

    var selectedData = this.formDieselStatement.getRawValue(); 

    for (let i = 0; i < selectedData.arrayList.length; i++) {
      if (selectedData.arrayList[i].dslQty != "") {
        totalDslLtrs = totalDslLtrs + parseFloat(selectedData.arrayList[i].dslQty);
      }
      if (selectedData.arrayList[i].amount != "") {
        totalDslAmt = totalDslAmt + parseFloat(selectedData.arrayList[i].amount);
      }            
    }
     
    this.formDieselStatement.patchValue({
      totalDslLtrs:totalDslLtrs.toFixed(2),
      totalDslAmt: totalDslAmt.toFixed(2),
    });
    
  }

  exit(): void {
    this.route.navigate(['/dieselimplist']);
  }

  deleteDieselStatementForm(): void {
    if(this.selectedDieselStmtDetails.masterID != '' ){      
    this.sharedService.loading=true;
     this.requestmodel.strRequest =this.selectedDieselStmtDetails.masterID;
      if (confirm("Are you sure, you want to delete this?")) {
            this.dieselstatementService.dieselImportDelete(this.requestmodel).subscribe((res: Responsemodel) => {
            this.responseDetails = res;
            if(this.responseDetails.status){
              this.toasterService.success(this.responseDetails.message);
              this.formDieselStatement.reset();
              this.route.navigate(['/dieselimplist']);
            }
            else{
              this.toasterService.warning(this.responseDetails.message);        
            }   
        });
      }
      
    this.sharedService.loading=false;
    }
  }

 
  saveStatementDetails(): void {
    if (this.formDieselStatement.invalid) {
      this.toasterService.warning("Please Enter Mandatory Fields "); 
      const controls = this.formDieselStatement.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          this.toasterService.warning(name + " Fields is Invalid");   
        }
      } 
      return;
    }

    var selectedDataVal=this.formDieselStatement.getRawValue();

    let frmdt = new Date(selectedDataVal.fromDate);
    let todt = new Date(selectedDataVal.toDate);
    let StmtDate = new Date(selectedDataVal.billStmtDate);
   
    let maxdt = new Date(this.loginDate);
    let mindt = new Date(this.minDate);

    if (maxdt<StmtDate || StmtDate<mindt) {
      this.toasterService.warning("Statement Date  should be with in Fin Year");
       return;
    }
    if (maxdt<frmdt || frmdt<mindt ) {
        this.toasterService.warning("Valid From  should be with in Fin Year");
      return;
    }
    if (maxdt<todt || todt<mindt) {
        this.toasterService.warning("Valid To should be with in Fin Year");
      return;
    }

    // if (selectedDataVal.driverId.dataId) {
    //     //ignore
    // }
    // else{
    //   this.toasterService.warning("Please enter a valid Driver.");          
    //   return;
    // }
    // if (selectedDataVal.fromloc.dataId) {
    //     //ignore
    // }
    // else{
    //   this.toasterService.warning("Please enter a valid From Location.");          
    //   return;
    // }
    // if (selectedDataVal.toloc.dataId) {
    //     //ignore
    // }
    // else{
    //   this.toasterService.warning("Please enter a valid To Location.");          
    //   return;
    // }
    this.dieselStatementmodel.masterID        = this.selectedDieselStmtDetails.masterID ;
    this.dieselStatementmodel.branchCode      = selectedDataVal.branchCode;
    this.dieselStatementmodel.billStmtDate    = selectedDataVal.billStmtDate;
    this.dieselStatementmodel.fromDate        = selectedDataVal.fromDate;
    this.dieselStatementmodel.toDate          = selectedDataVal.toDate;
    this.dieselStatementmodel.dfVendor        = selectedDataVal.dfVendor?selectedDataVal.dfVendor.dataId:'';
    // this.dieselStatementmodel.driverId        = selectedDataVal.driverId?selectedDataVal.driverId.dataId:'';
    // this.dieselStatementmodel.fromloc         = selectedDataVal.fromloc?selectedDataVal.fromloc.dataId:'';
    // this.dieselStatementmodel.toloc           = selectedDataVal.toloc?selectedDataVal.toloc.dataId:'';
    this.dieselStatementmodel.remarks         = selectedDataVal.remarks.toString().toUpperCase();
    this.dieselStatementmodel.totalDslLtrs    = selectedDataVal.totalDslLtrs;
    this.dieselStatementmodel.totalDslAmt     = selectedDataVal.totalDslAmt;
    this.dieselStatementmodel.yearId          = this.year;
    this.dieselStatementmodel.loggedInUser    = this.loggedInUserID;

    this.dieselStatementmodel.dieselStmtDtlsList = [];
    this.dieselStatementmodel.dieselStatementListData = [];

    var arr=selectedDataVal.arrayList;

    for (let i = 0; i < arr.length; i++) {
      if(arr[i].vehicleNo?arr[i].vehicleNo.dataId:""!='' && 
          arr[i].dslQty!='' && arr[i].dslRate!=''){
        this.dieselStatementmodel.dieselStmtDtlsList.push({
          'masterID':"",
          'vehicleMasterId': arr[i].vehicleNo?arr[i].vehicleNo.dataId:"", 
          'transRefNo': arr[i].transRefNo.toString(),
          'transDateTime': arr[i].transDateTime,
          'hsdAdvTyps': "",
          'dslQty': arr[i].dslQty.toString(),   
          'dslRate': arr[i].dslRate.toString(),   
          'amount': arr[i].amount.toString(),  
          'tripPmtId': "", 
        });
      }
      else{
        this.toasterService.warning("Please enter vehicle number, diesel quantity, and diesel rate.");
         return;
       }
    }

    // const foundDuplicateName = this.dieselStatementmodel.dieselStmtDtlsList.find((data, index) => {
    //   return this.dieselStatementmodel.dieselStmtDtlsList.find((x, ind) => x.vehicleMasterId === data.vehicleMasterId && index !== ind);
    // })
    // if (foundDuplicateName) {
    //   this.toasterService.warning("Duplicate vehicle number in the grid is not allowed");
    //   return;
    // }
    this.sharedService.loading = true;
    this.formSubmitted = true;
    this.dieselstatementService.dieselImportSave(this.dieselStatementmodel).subscribe((res: Responsemodel) => {
      this.responseDetails = res;
      if(this.responseDetails.status){
        this.toasterService.success(this.responseDetails.message);
        this.formDieselStatement.reset();
        this.route.navigate(['/dieselimplist']);
      }
      else{
        this.toasterService.warning(this.responseDetails.message);        
      } 
    });
        
    this.sharedService.loading=false;
  }
}
