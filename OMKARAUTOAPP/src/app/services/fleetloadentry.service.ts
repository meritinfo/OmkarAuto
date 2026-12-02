import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Filtermodel } from 'src/app/models/filtermodel';
import { Fleetloadentrylistmodel } from '../models/fleetloadentrylistmodel';
import { Responsemodel } from '../models/responsemodel';
import { Requestmodel } from '../models/requestmodel';
import { Constants } from '../common/constants';
import { Observable } from 'rxjs';
import { Fleetloadentrymodel } from '../models/fleetloadentrymodel';
import { Reportmodel } from '../models/reportmodel';
import { Consignmentmodel } from '../models/consignmentmodel';

@Injectable({
  providedIn: 'root'
})
export class FleetLoadEntryService {
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }
  
  httpformOptions = {
    headers: new HttpHeaders({
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }
  selectedFleetLoadEntry = new Fleetloadentrymodel();
  
  constructor(private httpClient: HttpClient) { }

  setFleetLoadEntryDetails(driverMaster: Fleetloadentrymodel) {
      this.selectedFleetLoadEntry = driverMaster;
  }
  getFleetLoadEntryDetails() {
    return this.selectedFleetLoadEntry;
  }
  clearFleetLoadEntryDetails() {
    this.selectedFleetLoadEntry = new Fleetloadentrymodel();
  }
  
  fleetLoadEntrySubmitted(user: FormData): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/FleetLoadEntrySave', user, this.httpformOptions);
  }
  getFleetLoadEntryList(filter: Filtermodel): Observable<Fleetloadentrylistmodel> {
    return this.httpClient.post<Fleetloadentrylistmodel>(Constants.API_ENDPOINT + 'FleetTrans/GetFleetLoadEntryList', filter, this.httpOptions);
  }
  getFleetLoadEntryExcel(filter: Filtermodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetFleetLoadEntryExcel', filter, this.httpOptions);
  }
  fleetLoadEntryDetailsDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/FleetLoadEntryDelete', req, this.httpOptions);
  }
  getLoadBillJcPdf(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/GetLoadBillJcPdf', filter, this.httpOptions);
  }
  getLoadMemoPdf(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/GetLoadMemoPdf', filter, this.httpOptions);
  }
  getLoadMemoEnqDetails(filter: Requestmodel): Observable<Fleetloadentrymodel> {
    return this.httpClient.post<Fleetloadentrymodel>(Constants.API_ENDPOINT + 'FleetTrans/GetLoadMemoEnqDetails', filter, this.httpOptions);
  }
  getLoadMemoEnqInnerGridList(req: Requestmodel): Observable<Consignmentmodel> {
    return this.httpClient.post<Consignmentmodel>(Constants.API_ENDPOINT + 'FleetTrans/GetLoadMemoEnqInnerGridList', req, this.httpOptions);
  }  
  fleetLoadEntryUpdate(user: Fleetloadentrymodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/FleetLoadEntryUpdate', user, this.httpOptions);
  }
}
