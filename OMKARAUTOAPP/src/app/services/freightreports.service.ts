import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Responsemodel } from '../models/responsemodel';
import { Observable } from 'rxjs';
import { Constants } from '../common/constants';
import { Reportmodel } from 'src/app/models/reportmodel';
import { Outstandinganalrptlistmodel } from '../models/outstandinganalrptlistmodel';
import { Distancemasterfrtrptlistmodel  } from 'src/app/models/distancemasterfrtrptlistmodel';
import { Distancemastertriprptlistmodel  } from 'src/app/models/distancemastertriprptlistmodel';
import { Mrlistmodel  } from 'src/app/models/mrlistmodel';
import { Documentallotmentlistmodel  } from 'src/app/models/documentallotmentlistmodel';
import { Repreqmodel } from '../models/repreqmodel';

@Injectable({
  providedIn: 'root'
})
export class FreightreportsService {
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }
  
  constructor(private httpClient: HttpClient) { }
  
  getDistancemMsterFrtRptList(filter: Reportmodel): Observable<Distancemasterfrtrptlistmodel> {
    return this.httpClient.post<Distancemasterfrtrptlistmodel>(Constants.API_ENDPOINT + 'FreightMasters/GetDistancemasterFrtRptList', filter, this.httpOptions);
  }  
  getDistanceMasterFrtRptListExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/ExcelDistanceMasterFrtRptList', filter, this.httpOptions);
  }   
  getDistancemMsterTripRptList(filter: Reportmodel): Observable<Distancemastertriprptlistmodel> {
    return this.httpClient.post<Distancemastertriprptlistmodel>(Constants.API_ENDPOINT + 'FreightMasters/GetDistancemasterTripRptList', filter, this.httpOptions);
  }  
  getDistanceMasterTripRptListExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/ExcelDistanceMasterTripRptList', filter, this.httpOptions);
  }   

  getDriverLicRptListExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/ExcelDriverLicRptList', filter, this.httpOptions);
  }   
  getBillGstRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/GetBillGstRptExcel', filter, this.httpOptions);
  }  
    getGstSalesRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/GetGstSalesRptExcel', filter, this.httpOptions);
  }  
  getCountOfDocEnteredRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/GetCountOfDocEnteredRptExcel', filter, this.httpOptions);
  }   
  getPeriodicalBusinessRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/GetPeriodicalBusinessRptExcel', filter, this.httpOptions);
  } 
  
    getDeletedDocRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/GetDeletedDocRptExcel', filter, this.httpOptions);
  } 

}
