import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Responsemodel } from '../models/responsemodel';
import { Constants } from '../common/constants';
import { Observable } from 'rxjs';
import { Reportmodel } from '../models/reportmodel';
import { Dropdownmodel } from '../models/dropdownmodel';
import { Trailballist } from 'src/app/models/trailballist';
import { Ledgerrptlistmodel  } from 'src/app/models/ledgerrptlistmodel';
import { Menureportaccessrightsmodel } from 'src/app/models/menureportaccessmodel';
import { Ledgerdetaillistmodel } from 'src/app/models/ledgerdetaillist';
import { Repreqmodel } from '../models/repreqmodel';

@Injectable({
  providedIn: 'root'
})

export class FinreportsService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }

  constructor(private httpClient: HttpClient) { }

  getCashBookReport(request: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/CashBookReport', request, this.httpOptions);
  }
  getBankBookPrint(request: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/BankBookPrint', request, this.httpOptions);
  }
  

  getBankBookrptList(filter: Reportmodel): Observable<Ledgerrptlistmodel> {
    return this.httpClient.post<Ledgerrptlistmodel>(Constants.API_ENDPOINT + 'FinTrans/GetBankBookRptList', filter, this.httpOptions);
  }  

  getBankBookrptPdf(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetBankBookRptPdf', filter, this.httpOptions);
  } 
  getBankBookrptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetBankBookRptExcel', filter, this.httpOptions);
  } 
  getBRSrptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetBRSRptExcel', filter, this.httpOptions);
  } 
  getMonthlyPerformanceExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetMonthlyPerformanceExcel', filter, this.httpOptions);
  } 
  
  getLedgerrptList(filter: Reportmodel): Observable<Ledgerrptlistmodel> {
    return this.httpClient.post<Ledgerrptlistmodel>(Constants.API_ENDPOINT + 'FinTrans/GetLedgerRptList', filter, this.httpOptions);
  }  
  getLedgerrptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetLedgerRptExcel', filter, this.httpOptions);
  } 
  getLedgerrptNewExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetLedgerRptNewExcel', filter, this.httpOptions);
  } 
  getLedgerDetailList(filter: Reportmodel): Observable<Ledgerdetaillistmodel> {
    return this.httpClient.post<Ledgerdetaillistmodel>(Constants.API_ENDPOINT + 'FinTrans/GetLedgerDetailList', filter, this.httpOptions);
  } 
  getCashBookDetailList(filter: Reportmodel): Observable<Ledgerdetaillistmodel> {
    return this.httpClient.post<Ledgerdetaillistmodel>(Constants.API_ENDPOINT + 'FinTrans/GetCashBookDetailList', filter, this.httpOptions);
  } 
  getTrailBalDetailList(filter: Reportmodel): Observable<Trailballist> {
    return this.httpClient.post<Trailballist>(Constants.API_ENDPOINT + 'FinTrans/GetTrailBalDetailList', filter, this.httpOptions);
  } 
  getBankBookDetailList(filter: Reportmodel): Observable<Ledgerdetaillistmodel> {
    return this.httpClient.post<Ledgerdetaillistmodel>(Constants.API_ENDPOINT + 'FinTrans/GetBankBookDetailList', filter, this.httpOptions);
  } 
  getLedgerrptPdf(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetLedgerRptPdf', filter, this.httpOptions);
  } 
  getMultipleLedgerrptExcel(filter: Repreqmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetMultipleLedgerRptExcel', filter, this.httpOptions);
  } 
   getAnnexurerptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetAnnexureRptExcel', filter, this.httpOptions);
  } 
   getMultipleLedgerrptPdf(filter: Repreqmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetMultipleLedgerRptPdf', filter, this.httpOptions);
  } 
  getAnnexurerrptPdf(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetAnnexureRptPdf', filter, this.httpOptions);
  } 
  getReportMenuList(menuList: Menureportaccessrightsmodel[]): Observable<Menureportaccessrightsmodel[]> {
    return this.httpClient.post<Menureportaccessrightsmodel[]>(Constants.API_ENDPOINT + 'FinTrans/GetReportMenuList', menuList,this.httpOptions);
  }
  getLedgerList(): Observable<Dropdownmodel[]> {
    return this.httpClient.post<Dropdownmodel[]>(Constants.API_ENDPOINT + 'FinTrans/GetLedgerList', null, this.httpOptions);
  }   
  
  getBrokerLedgerReport(request: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/BrokerLedgerPrint', request, this.httpOptions);
  }
    
  getMonthlyBookingRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetMonthlyBookingRptExcel', filter, this.httpOptions);
  }    
  getMonthlyLorryHireRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetMonthlyLorryHireRptExcel', filter, this.httpOptions);
  } 
  getMonthlyAdminExpRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetMonthlyAdminExpRptExcel', filter, this.httpOptions);
  } 
  getJvPrintPdf(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetJvPrintPdf', filter, this.httpOptions);
  } 
  
  getFinRefTypes(): Observable<Dropdownmodel[]> {
    return this.httpClient.post<Dropdownmodel[]>(Constants.API_ENDPOINT + 'FinTrans/GetFinRefTypes', null, this.httpOptions);
  }  
  getDayBookDetailRptList(filter: Reportmodel): Observable<Ledgerrptlistmodel> {
    return this.httpClient.post<Ledgerrptlistmodel>(Constants.API_ENDPOINT + 'FinTrans/GetDayBookDetailRptList', filter, this.httpOptions);
  } 
  getDayBookDetailRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/GetDayBookDetailRptExcel', filter, this.httpOptions);
  } 

}
