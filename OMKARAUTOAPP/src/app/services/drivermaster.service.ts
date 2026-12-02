import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Drivermodel } from '../models/drivermodel';
import { Drivermasterlistmodel } from '../models/drivermasterlistmodel';
import { Responsemodel } from '../models/responsemodel';
import { Requestmodel } from '../models/requestmodel';
import { Constants } from '../common/constants';
import { Observable } from 'rxjs';
import { Drivermasterlistrequestmodel } from '../models/drivermasterlistrequestmodel.model';

@Injectable({
  providedIn: 'root'
})
export class DrivermasterService {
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
  selectedDriverMaster = new Drivermodel();
  
  constructor(private httpClient: HttpClient) { }

  setDriverMasterDetails(driverMaster: Drivermodel) {
      this.selectedDriverMaster = driverMaster;
  }
  getDriverMasterDetails() {
    return this.selectedDriverMaster;
  }
  clearDriverMasterDetails() {
    this.selectedDriverMaster = new Drivermodel();
  }
  
  driverMasterDetailsSubmitted(user: FormData): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetMasters/DriverMasterSave', user, this.httpformOptions);
  }
  getDriverMasterList(filter: Drivermasterlistrequestmodel): Observable<Drivermasterlistmodel> {
    return this.httpClient.post<Drivermasterlistmodel>(Constants.API_ENDPOINT + 'FleetMasters/GetDriverMasterList', filter, this.httpOptions);
  }
  chkDuplicateDriver(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetMasters/ChkDuplicateDriver', req, this.httpOptions);
  }
  chkDuplicateDriverCode(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetMasters/ChkDuplicateDriverCode', req, this.httpOptions);
  }
  driverMasterDetailsDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetMasters/DriverMasterDetailsDelete', req, this.httpOptions);
  }
}
