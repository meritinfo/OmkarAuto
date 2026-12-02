
import { Component, OnInit, ViewChild} from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Pandeclarationmodel } from 'src/app/models/pandeclarationmodel';
import { Pandeclarationlist } from 'src/app/models/pandeclarationlist';
import { PandeclarationService } from 'src/app/services/pandeclaration.service';
import { CommonService } from 'src/app/services/common.service';
import { Reportmodel } from 'src/app/models/reportmodel';
import { DataTableDirective } from 'angular-datatables';
import { SharedService } from 'src/app/services/shared.service';

@Component({
  selector: 'app-pandeclarationlist',
  templateUrl: './pandeclarationlist.component.html',
  styleUrls: ['./pandeclarationlist.component.css']
})
export class PandeclarationlistComponent {
  loggedInUserID: string = '';
  dtOptions: DataTables.Settings = {};
  allPandeclarationlist: Pandeclarationlist = new Pandeclarationlist();
  filter: Reportmodel = {
    pageNumber: 1,
    pageSize  : 10,
    sortColumn: '',
    sortOrder : 'asc',
    search    : '',
    fromDate  : '',
    toDate    : '',
    filterStr : '',
    filterStr1: '',
    filterStr2:'',
    filterStr3:''
  }
  formFilter!     : FormGroup;
  keywordLocation = 'dataName';
  loginDate       : string = '';
  branch          : string = '';
  fromDate        : string = '';
  maxDate         : string = '';
  minDate         : string = '';
  editMode        = false;
  createmode      = true;
  createStatus    = false;
  editStatus      = false;
  deleteStatus    = false;
  viewStatus      = false; 
  dashboard       : string ="";
  @ViewChild(DataTableDirective)
  dtElement!: DataTableDirective;

  constructor(private formBuilder: FormBuilder,
    private sharedService : SharedService,
    private pandeclarationService: PandeclarationService, private route: Router,
    private commonService: CommonService,) {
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
    var dashboard = sessionStorage.getItem('dashboard')?.toString();
        if (typeof dashboard !== 'undefined' && dashboard !== null && dashboard !== '') {
          this.dashboard = dashboard;
        }
        if(!this.viewStatus){      
          this.route.navigate([this.dashboard]);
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
    var loginDate = sessionStorage.getItem('loginDate')?.toString();
    if (typeof loginDate !== 'undefined' && loginDate !== null && loginDate !== '') {
      this.loginDate = loginDate;
    }
    var userData3 = sessionStorage.getItem('userBranch')?.toString();
    if (typeof userData3 !== 'undefined' && userData3 !== null && userData3 !== '') {
      this.branch = userData3;
    }
    
    this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
    this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
    this.fromDate = this.minDate ;
    this.pandeclarationService.clearPanDeclarationDetails();
    this.formFilter = this.formBuilder.group({
      panNo      : new FormControl(),
    });

     this.sharedService.loading=true;          
    this.getPanDeclarationList(); 
   
    this.sharedService.loading=false;

  }

  pandeclareAdd(): void {
    this.route.navigate(['/pandeclareAdd']);
  }

  panDeclareEditDetails(Challan: Pandeclarationmodel): void {
    this.pandeclarationService.setPanDeclarationDetails(Challan);
    this.route.navigate(['/pandeclareEdit']);
  }

  getPanDeclarationList() {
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
       // this.filter.search = "";
        callback({
          recordsTotal: 0,
          recordsFiltered: 0,
          data: []
        });
        this.pandeclarationService.getPanDeclarationList(this.filter)
          .subscribe(resp => {
            this.allPandeclarationlist = resp;
            callback({
              recordsTotal: resp.pageMetaData.totalCount,
              recordsFiltered: resp.pageMetaData.totalCount,
              data: []
            });
          });
      },
      columns: [
         {
          title: 'Pan No',
          data: 'panNo',
        },
        {
          title: 'Pan Owner',
          data: 'panOwner',
        },  
        {
          title: 'Active YN',
          data: 'activeYN',
        },       
        
        {
          title: 'Action',
          data: 'panId',
        },
      ],
    };
  }

  search(): void {
    var selectedDataVal=this.formFilter.getRawValue();
    this.filter.search = selectedDataVal.panNo.toString();
    this.sharedService.loading=true;
    this.getPanDeclarationList();
    this.sharedService.loading=false;
    this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.ajax.reload();
    });
  }

}