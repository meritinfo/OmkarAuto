import { Component ,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Pagerequestwithdatesmodel } from 'src/app/models/pagerequestwithdatesmodel';
import { VehiclestatusupdateService } from 'src/app/services/vehiclestatusupdate.service';
import { Vehiclestatusupdatemodel } from 'src/app/models/vehiclestatusupdatemodel';
import { Vehiclestatusupdatelist } from 'src/app/models/vehiclestatusupdatelist';
import { DataTableDirective } from 'angular-datatables';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from 'src/app/services/shared.service';
import { CommonService } from 'src/app/services/common.service';
import { Requestmodel } from 'src/app/models/requestmodel'
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { Loginmodel } from 'src/app/models/loginmodel';
import { LoggedinUsermodel } from 'src/app/models/loggedinusermodel';


@Component({
  selector: 'app-vehiclestatuslist',
  templateUrl: './vehiclestatuslist.component.html',
  styleUrls: ['./vehiclestatuslist.component.css']
})
export class VehiclestatuslistComponent {
  dtOptions: DataTables.Settings = {};
  @ViewChild(DataTableDirective)
  dtElement!: DataTableDirective;
  allVehicleStatus: Vehiclestatusupdatelist = new Vehiclestatusupdatelist();
  filter: Pagerequestwithdatesmodel = {
    pageNumber: 1,
    pageSize: 10,
    sortColumn: 'groupname',
    sortOrder: 'asc',
    search: '',
    fromDate:'',
    toDate:'',
    strRequest:''
  }
  
  keywordLocation = 'dataName';
  formFilter!: FormGroup;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  loggedInUserID: string ="";
  user: string ="";
  loginDate: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  year: string = '';
  request: Requestmodel = new Requestmodel();
  vehicleFltGrpList: Dropdownmodel[] = [];

  constructor(private vehiclestatusupdateService: VehiclestatusupdateService,
    private toastrService : ToastrService,private loginModel: Loginmodel,
    private commonService: CommonService, private formBuilder: FormBuilder,
    private sharedService: SharedService,  private route: Router) {
  }

  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
        .find(((aa: { menuName: string; }) => aa.menuName === "Vehicle Status Update"));
      if (privilegeStatus) {
        this.createStatus = privilegeStatus.createYN.toLowerCase() === "y" ? true : false;
        this.editStatus = privilegeStatus.editYN.toLowerCase() === "y" ? true : false;
        this.deleteStatus = privilegeStatus.deleteYN.toLowerCase() === "y" ? true : false;
        this.viewStatus = privilegeStatus.viewYN.toLowerCase() === "y" ? true : false;
      }
    }
    var yearIDData = sessionStorage.getItem('yearID')?.toString();
    if (typeof yearIDData !== 'undefined' && yearIDData !== null && yearIDData !== '') {
      this.year = yearIDData;
    }
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }
    var userData = sessionStorage.getItem('uid')?.toString();
    if (typeof userData !== 'undefined' && userData !== null && userData !== '') {
      this.loggedInUserID = userData;
    }
    var userData4 = sessionStorage.getItem('user')?.toString();
    if (typeof userData4 !== 'undefined' && userData4 !== null && userData4 !== '') {
      this.user = userData4;
    }
      
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
    this.fromDate = this.minDate ;
    this.getFltGrpList();

    this.vehiclestatusupdateService.clearVehiclestatusupdateDetails();
    this.formFilter = this.formBuilder.group({
      fromDate: new FormControl( this.fromDate,[Validators.required]),
      toDate: new FormControl(this.loginDate,[Validators.required]),
      vehicleTypeGroupId: new FormControl('',),  
    });     
    this.loginModel.userName = this.user;
    this.sharedService.refreshToken(this.loginModel).subscribe((res: LoggedinUsermodel) => {
      sessionStorage.setItem("token", res.token);
    });
    this.sharedService.loading=true;   
    this.filter.fromDate = this.fromDate;
    this.filter.toDate = this.loginDate;
    this.filter.search = "";
    this.vehicleMaintList();
    this.sharedService.loading=false;
  }
  
  // getVehicleFltGrpList(): void {
  //   this.commonService.getVehicleTypeFltGroupList().subscribe((res) => {
  //     this.vehicleFltGrpList = res;
  //   });
  // }
  getFltGrpList(): void {
    this.sharedService.getFltGroupList().subscribe((res) => {
      this.vehicleFltGrpList = res;
    });
  }
  addVehicleStatusDetail(): void {
    this.route.navigate(['/vehstatusadd']);
  }  

  getVehicleStatusDetails(tyre: Vehiclestatusupdatemodel): void {
    this.vehiclestatusupdateService.setVehiclefltMasterDetails(tyre);
    this.route.navigate(['/vehstatusedit']);
  }

  vehicleMaintList() {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 50,
      serverSide: true,
      processing: true,
      searching :false,   
      language: {
        zeroRecords: ''
      }, 
      ajax: (dataTablesParameters: any, callback) => {
        // Filter setting
        this.filter.pageNumber = (dataTablesParameters.start / dataTablesParameters.length) + 1;
        this.filter.pageSize = dataTablesParameters.length;
        this.filter.sortColumn = dataTablesParameters.columns[dataTablesParameters.order[0].column === undefined ? 0 : dataTablesParameters.order[0].column].data;
        this.filter.sortOrder = dataTablesParameters.order[0].dir;
        callback({
          recordsTotal: 0,
          recordsFiltered: 0,
          data: []
        });
        this.vehiclestatusupdateService.getVehiclestatusupdateList(this.filter).subscribe(resp => {
          this.allVehicleStatus = resp;
            callback({
              recordsTotal: resp.pageMetaData.totalCount,
              recordsFiltered: resp.pageMetaData.totalCount,
              data: []
            });
          });
      },
      columns: [   
        {
          title: 'Action',
          data: 'statusId',
        },
        {
          title: 'Fleet Group',
          data: 'fleetGroup',
        },
        {
          title: 'Status Date ',
          data: 'statusDate',
        },
      ],
    };
  }

  search(): void {
    var selecteddata = this.formFilter.getRawValue();
    this.filter.fromDate = selecteddata.fromDate;
    this.filter.toDate = selecteddata.toDate;    
    this.filter.search = selecteddata.vehicleTypeGroupId;
    this.sharedService.loading=true;
    this.vehicleMaintList();
    this.sharedService.loading=false;
    this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.ajax.reload();
    });
  }

}


