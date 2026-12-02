import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Vehiclestatusupdatelist } from '../models/vehiclestatusupdatelist';
import { Responsemodel } from '../models/responsemodel';
import { Observable } from 'rxjs';
import { Filtermodel } from '../models/filtermodel';
import { Constants } from '../common/constants';
import { Reportmodel } from '../models/reportmodel';
import { Vehiclestatusupdatemodel } from '../models/vehiclestatusupdatemodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Dropdownmodel } from '../models/dropdownmodel';

@Injectable({
  providedIn: 'root'
})
export class VehiclestatusupdateService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }
  selectedVehiclestatusupdate = new Vehiclestatusupdatemodel();
  constructor(private httpClient: HttpClient) { }
  setVehiclefltMasterDetails(Vehiclestatusupdate: Vehiclestatusupdatemodel) {
    this.selectedVehiclestatusupdate = Vehiclestatusupdate;
  }
  getVehiclestatusupdateDetails() {
    return this.selectedVehiclestatusupdate;
  }
  clearVehiclestatusupdateDetails() {
    this.selectedVehiclestatusupdate = new Vehiclestatusupdatemodel();
  }
  vehiclestatusupdateDetailsSubmitted(user: Vehiclestatusupdatemodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/VehicleStatusUpdateSave', user, this.httpOptions);
  }
  getVehiclestatusupdateList(filter: Filtermodel): Observable<Vehiclestatusupdatelist> {
    return this.httpClient.post<Vehiclestatusupdatelist>(Constants.API_ENDPOINT + 'FleetTrans/GetVehicleStatusUpdateList', filter, this.httpOptions);
  }  
  vehicalstatusupdateDetailsDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/VehicleStatusUpdateDelete', req, this.httpOptions);
  }
  getVehicleStatusUpdateInnerGridList(request: Requestmodel): Observable<Vehiclestatusupdatemodel> {
    return this.httpClient.post<Vehiclestatusupdatemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetVehicleStatusInnerGridList', request, this.httpOptions);
  }
  getVehicleStatusUpdateSearchList(request: Requestmodel): Observable<Vehiclestatusupdatemodel> {
    return this.httpClient.post<Vehiclestatusupdatemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetVehicleStatusSearchList', request, this.httpOptions);
  }  
  getVehicleStatusList(): Observable<Dropdownmodel[]> {
    return this.httpClient.post<Dropdownmodel[]>(Constants.API_ENDPOINT + 'FleetTrans/GetVehicalStatusList', null, this.httpOptions);
  }  
  
  getVehicleIdList(): Observable<Dropdownmodel[]> {
    return this.httpClient.post<Dropdownmodel[]>(Constants.API_ENDPOINT + 'Consignment/GetVehicleIdList', null, this.httpOptions);
  }
}
