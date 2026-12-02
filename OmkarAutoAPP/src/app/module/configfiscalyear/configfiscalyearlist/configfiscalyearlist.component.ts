import { Component,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Filtermodel } from 'src/app/models/filtermodel';
import { Configfiscalyearmodel } from 'src/app/models/configfiscalyearmodel';
import { Configfiscalyearlist } from 'src/app/models/configfiscalyearlist';
import { SharedService } from 'src/app/services/shared.service';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { DataTableDirective } from 'angular-datatables';

@Component({
  selector: 'app-configfiscalyearlist',
  templateUrl: './configfiscalyearlist.component.html',
  styleUrls: ['./configfiscalyearlist.component.css']
})
export class ConfigfiscalyearlistComponent {

  createStatus = false;
  editStatus = false;
  deleteStatus = false;
  viewStatus = false; 
 dashboard: string ="";
  dtOptions: DataTables.Settings = {};
  @ViewChild(DataTableDirective)
  dtElement!: DataTableDirective;

  allConfigfiscalyearlist: Configfiscalyearlist = new Configfiscalyearlist();
  filter: Filtermodel = {
    pageNumber: 1,
    pageSize: 10,
    sortColumn: 'accountName',
    sortOrder: 'asc',
    search: ''
  }
  formFilter!: FormGroup;
  constructor(private formBuilder: FormBuilder,
    private route: Router,
    private sharedService: SharedService) {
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
    this.sharedService.clearConfigfiscalyearmodelDetails();
    this.formFilter = this.formBuilder.group({
      groupName: new FormControl(''),
    });
    this.sharedService.loading = true;
    this.getFiscalYearList();       
    this.sharedService.loading = false;
  }

  getFiscalYearList(){
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 50,
      serverSide: true,
      processing: true,
      searching: false,     
        language: {
          zeroRecords: ''
        }, 
      ajax: (dataTablesParameters: any, callback) => {
        // Filter setting
        this.filter.pageNumber = (dataTablesParameters.start / dataTablesParameters.length) + 1;
        this.filter.pageSize = dataTablesParameters.length;
        this.filter.sortColumn = dataTablesParameters.columns[dataTablesParameters.order[0].column === undefined ? 0 : dataTablesParameters.order[0].column].data;
        this.filter.sortOrder = dataTablesParameters.order[0].dir;
        // this.filter.search = '';      
        callback({
          recordsTotal: 0,
          recordsFiltered: 0,
          data: []
        });
        this.sharedService.getFiscalYearList(this.filter).subscribe(resp => {
            this.allConfigfiscalyearlist = resp;  
            callback({
              recordsTotal: resp.pageMetaData.totalCount,
              recordsFiltered: resp.pageMetaData.totalCount,
              data: []
            });
          });
        },
         // Set column title and data field
         columns: [ 
          {
            title: 'Action',
            data: 'yearId',
          },
          {
            title: 'Year Desc',
            data: 'yearDesc',
          },
          {
            title: 'Year Locked HO',
            data: 'yearLockedHO',
          },
          {
          title: 'Year Locked Branch',
          data: 'yearLockedBranch',
          },
           {
          title: 'Lock Op Bal',
          data: 'lockOpBal',
          },
           {
          title: 'ALock Carry Forward',
          data: 'lockCarryForward',
          },
        ],
      };
  }
  

  getConfigfiscalyearDetails(configfiscalyear: Configfiscalyearmodel): void {
    this.sharedService.setConfigfiscalyearDetails(configfiscalyear);
    this.route.navigate(['/configyearsedit']);
  }
  


}
