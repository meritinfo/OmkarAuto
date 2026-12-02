import { Component ,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Reportmodel } from 'src/app/models/reportmodel';
import { Gdmmasterlistmodel } from 'src/app/models/gdmmasterlistmodel';
import { Gdmmastermodel } from 'src/app/models/gdmmastermodel';
import { GdmMasterService } from 'src/app/services/gdmmaster.service';
import { DataTableDirective } from 'angular-datatables';
import { SharedService } from 'src/app/services/shared.service';
import { CommonService } from 'src/app/services/common.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-gdmentrylist',
  templateUrl: './gdmentrylist.component.html',
  styleUrls: ['./gdmentrylist.component.css']
})
export class GdmentrylistComponent {
  dtOptions: DataTables.Settings = {};
  @ViewChild(DataTableDirective)
  dtElement!: DataTableDirective;
  allGdmMaster: Gdmmasterlistmodel = new Gdmmasterlistmodel();
  filter: Reportmodel = {
    pageNumber: 1,
    pageSize: 10,
    sortColumn: 'groupname',
    sortOrder: 'asc',
    search: '',
    fromDate:'',
    toDate:'',
    filterStr : "",
    filterStr1: "",
    filterStr2: "",
    filterStr3: "",
  }
    
  formFilter!: FormGroup;
  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
  dashboard: string ="";
  loginDate: string = '';
  branch: string = '';
  fromDate: string = '';
  maxDate: string = '';
  minDate: string = '';
  year: string = '';
  
  constructor(private gdmMasterService: GdmMasterService,private toastrService :ToastrService,
    private commonService: CommonService, private formBuilder: FormBuilder,
    private sharedService: SharedService,  private route: Router) {
  }
    
  ngOnInit(): void {
    var menuData = sessionStorage.getItem('menulist')?.toString();
    if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
      var privilegeData = JSON.parse(menuData);
      var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
      var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
        .find(((aa: { menuName: string; }) => aa.menuName === "Goods Despatch Memo"));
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
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }
    var userData = sessionStorage.getItem('userBranch')?.toString();
      if (typeof userData !== 'undefined' && userData !== null && userData !== '') {
        this.branch = userData;
      }
      
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    
    this.fromDate = this.minDate ;



    this.gdmMasterService.clearGdmMasterDetails();
    this.formFilter = this.formBuilder.group({
      fromDate: new FormControl(this.fromDate),
      toDate: new FormControl(this.loginDate),
    });     

    this.sharedService.loading=true;   
    this.filter.fromDate = this.fromDate;
    this.filter.toDate = this.loginDate;
    this.gdmMasterList();
    this.sharedService.loading=false;
  }

  gdmMasterList() {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 50,
      serverSide: true,
      processing: true,
      searching :false,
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
        this.gdmMasterService.getGdmMasterList(this.filter).subscribe(resp => {
          this.allGdmMaster = resp;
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
            data: 'gdmMasterID',
          }, 
          {
            title: 'Download',
            data: 'gdmMasterID',
          },
          {
            title: 'GDM Date',
            data: 'gdmDate',
          }, 
          {
            title: 'GDM Branch',
            data: 'branch',
          },
          {
            title: 'GDM SlNo',
            data: 'gdmSlNo',
          },
         
          // {
          //   title: 'Alpha',
          //   data: 'alpha',
          // }, 
          {
            title: 'GDM No',
            data: 'gdmNo',
          }, 
        
          {
            title: 'From Place',
            data: 'fplace',
          }, 
          {
            title: 'To Place',
            data: 'tplace',
          }, 
          {
            title: 'Status',
            data: 'gdmStatus',
          }, 
         
        ],
      };
    }
  
    addGdmMaster(): void {
      this.route.navigate(['/gdmmasteradd']);
    } 
  
    //Open user details screen
    getGdmMasterDetails(tyre: Gdmmastermodel): void {
      this.gdmMasterService.setGdmMasterDetails(tyre);
      this.route.navigate(['/gdmmasteredit']);
    }
    
    download(cn: Gdmmastermodel): void {
      this.filter.filterStr   = cn.gdmMasterID;      
      this.gdmMasterService.getGdmPrint(this.filter).subscribe(resp => {
        if(resp.status){    
          let link = document.createElement("a");
          link.download = "Manifest_" + new Date().getTime() + '.pdf';
          link.href = "assets/reports/Manifest/" + resp.message;
          link.click();
          window.open(link.href, "_blank");
        }
        else{        
          this.toastrService.warning(resp.message);   
        }
      });
    }
      
  
    search(): void {
      var selecteddata = this.formFilter.getRawValue();
      this.filter.fromDate = selecteddata.fromDate;
      this.filter.toDate = selecteddata.toDate;
      this.filter.filterStr = this.branch;
      this.sharedService.loading=true;
      this.gdmMasterList();
      this.sharedService.loading=false;
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload();
      });
    }
  }
  

  


