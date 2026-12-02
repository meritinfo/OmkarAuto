import { Component,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Pagerequestwithdatesmodel } from 'src/app/models/pagerequestwithdatesmodel';
import { Mrmodel  } from 'src/app/models/mrmodel';
import { Mrlistmodel } from 'src/app/models/mrlistmodel';
import { MrService } from 'src/app/services/mr.service';
import { SharedService } from 'src/app/services/shared.service';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { DataTableDirective } from 'angular-datatables';
import { Dropdownmodel } from 'src/app/models/dropdownmodel';
import { CommonService } from 'src/app/services/common.service';
import { Reportmodel } from 'src/app/models/reportmodel';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-mrlist',
  templateUrl: './mrlist.component.html',
  styleUrls: ['./mrlist.component.css']
})
export class MrlistComponent {
    createStatus = false;
    editStatus = false;
    deleteStatus = false;
    viewStatus = false; 
    dashboard: string ="";
    mrfromDate: string ="";
    mrtoDate: string ="";
    mrpartyCode: string ="";
    mrmrNo: string ="";
    partyList: Dropdownmodel[] = [];
    dtOptions: DataTables.Settings = {};
    @ViewChild(DataTableDirective)
    dtElement!: DataTableDirective;
  
    allMrlist: Mrlistmodel = new Mrlistmodel();
    filter: Reportmodel = {
      pageNumber: 1,
      pageSize: 10,
      sortColumn: 'MrMasterId',
      sortOrder: 'asc',
      search: '',
      fromDate:'',
      toDate:'',
      filterStr:'',
      filterStr1:'',
      filterStr2:'',
      filterStr3:'',
    }
    
    keywordLocation = 'dataName';
    year: string = '';
    loginDate: string = '';
    fromDate: string = '';
    branchid: string = '';
    maxDate: string = '';
    minDate: string = '';

    formFilter!: FormGroup;
    constructor(private formBuilder: FormBuilder,private toastrService:ToastrService,
      private mrService: MrService, private route: Router,
      private sharedService: SharedService,
      private commonService: CommonService) {
    }
  
    ngOnInit(): void {    
      var menuData = sessionStorage.getItem('menulist')?.toString();
      if (typeof menuData !== 'undefined' && menuData !== null && menuData !== '') {
        var privilegeData = JSON.parse(menuData);
        var menuTypeList = privilegeData.flatMap((item: { menuTypeList: any; }) => item.menuTypeList);
        var privilegeStatus = menuTypeList.flatMap((item: { menuList: any; }) => item.menuList)
        .find((aa: { menuName: string; }) => aa.menuName === "Money Receipt (MR)");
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
      
      this.minDate = this.commonService.getCurrentFiscalYear(this.loginDate).sDate.toLocaleDateString('en-CA').toString();
      this.maxDate = new Date(this.loginDate).toLocaleDateString('en-CA').toString();
      
      this.fromDate = this.minDate ;

      var userbranchcode = sessionStorage.getItem('userBranch')?.toString();  
      if (typeof userbranchcode !== 'undefined' && userbranchcode !== null && userbranchcode !== '') {
        this.branchid = userbranchcode;
      } 
      
      var mrfromDate = sessionStorage.getItem('mrfromDate')?.toString();
      if (typeof mrfromDate !== 'undefined' && mrfromDate !== null && mrfromDate !== '') {
        this.mrfromDate = mrfromDate;
      }
      else{
        this.mrfromDate = this.fromDate;
      }
      var mrtoDate = sessionStorage.getItem('mrtoDate')?.toString();
      if (typeof mrtoDate !== 'undefined' && mrtoDate !== null && mrtoDate !== '') {
        this.mrtoDate = mrtoDate;
      }
      else{
        this.mrtoDate = this.loginDate;
      }
      var mrpartyCode = sessionStorage.getItem('mrpartyCode')?.toString();
      if (typeof mrpartyCode !== 'undefined' && mrpartyCode !== null && mrpartyCode !== '') {
        this.mrpartyCode = mrpartyCode;
      }
      var mrmrNo = sessionStorage.getItem('mrmrNo')?.toString();
      if (typeof mrmrNo !== 'undefined' && mrmrNo !== null && mrmrNo !== '') {
        this.mrmrNo = mrmrNo;
      }
    
      this.mrService.clearMrDetails();    

      this.formFilter = this.formBuilder.group({
        fromDate: new FormControl(this.fromDate,),
        toDate: new FormControl(this.loginDate,),
        partyCode: new FormControl('',),
        mrNo: new FormControl('',),
      });
      this.getBillingPartyList();
      this.sharedService.loading=true; 

      setTimeout(() => {      
        this.formFilter.patchValue({
          fromDate: this.mrfromDate,
          toDate: this.mrtoDate,
          partyCode: this.partyList.find(e => e.dataId == this.mrpartyCode),   
          mrNo: this.mrmrNo,
        })
      }, 1000);

      this.filter.fromDate = this.mrfromDate;
      this.filter.toDate = this.mrtoDate;
      this.filter.filterStr = this.branchid;
      this.filter.filterStr1 = this.mrmrNo;
      this.filter.filterStr2 = this.mrpartyCode;
      this.filter.filterStr3 = this.year;
      this.mrlist();
      this.sharedService.loading=false;      
    }

  
    mrlist(){      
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
          this.mrService.getMrMstList(this.filter).subscribe(resp => {
            this.allMrlist = resp;  
            callback({
              recordsTotal: resp.pageMetaData.totalCount,
              recordsFiltered: resp.pageMetaData.totalCount,
              totalAmount: resp.pageMetaData.totalAmount,
              data: []
            });
            $('#totalAmount').html(
              Number(resp.pageMetaData.totalAmount || 0).toFixed(2)
            );
          });
        },
           // Set column title and data field
         columns: [    
          {
            title: 'Action',
            data: 'masterid',
          },
          {
            title: 'MR Station',
            data: 'mrStn',
          },
          {
            title: 'MR No',
            data: 'mrNo',
          },
          {
            title: 'MR Date',
            data: 'mrDate',
          },
          {
            title: 'Party Name',
            data: 'partyName',
          },
          {
            title: 'Receipt Type',
            data: 'mrReceiptTypeStatus',
          },
          {
            title: 'On AcStatus',
            data: 'onAcStatus',
          },
          {
            title: 'On AcNew Amt',
            data: 'onAcNewAmt',
          },
          {
            title: 'Cheq Cash Amt',
            data: 'cheqCashAmt',
          },
        ],
      };
    }    
     
    mrAdd(): void {
      var selecteddata = this.formFilter.getRawValue();
      sessionStorage.setItem("mrfromDate", selecteddata.fromDate);
      sessionStorage.setItem("mrtoDate", selecteddata.toDate); 
      sessionStorage.setItem("mrpartyCode", selecteddata.partyCode?selecteddata.partyCode.dataId:"");
      sessionStorage.setItem("mrmrNo", selecteddata.mrNo);

      this.route.navigate(['/mrentryadd']);
    }
    onFocused(e: any) {
      // do something
    }
  
    startWithFilter (e:any) {
    
    };

    getBillingPartyList(): void {
      this.commonService.getBillingPartyList().subscribe((res) => {
        this.partyList = res;
      });
    }  
    
    getMrDetails(mr: Mrmodel): void {      
      var selecteddata = this.formFilter.getRawValue();
      sessionStorage.setItem("mrfromDate", selecteddata.fromDate);
      sessionStorage.setItem("mrtoDate", selecteddata.toDate); 
      sessionStorage.setItem("mrpartyCode", selecteddata.partyCode?selecteddata.partyCode.dataId:"");
      sessionStorage.setItem("mrmrNo", selecteddata.mrNo);

      this.mrService.setMrDetails(mr);       
      this.route.navigate(['/mrentryedit']);
    }
    
    search(): void {
      var selectedDataVal=this.formFilter.getRawValue();

      let frmdt = new Date(selectedDataVal.fromDate);
      let todt = new Date(selectedDataVal.toDate);
      let maxdt = new Date(this.loginDate);
      let mindt = new Date(this.minDate);

      if (maxdt<frmdt || frmdt<mindt || maxdt<todt || todt<mindt) {
        this.toastrService.warning("From Date and To Date should be with in Fin Year");
        return;
      }
      var selecteddata = this.formFilter.getRawValue();

      this.filter.fromDate = selecteddata.fromDate;
      this.filter.toDate = selecteddata.toDate;
      this.filter.filterStr = this.branchid;
      this.filter.filterStr1 = selecteddata.mrNo;
      this.filter.filterStr2 = selecteddata.partyCode?selecteddata.partyCode.dataId:"";
      this.filter.filterStr3 = this.year;
      this.sharedService.loading = true;
      this.mrlist();       
      this.sharedService.loading = false;
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload();
      });
    }
  
  }
  
