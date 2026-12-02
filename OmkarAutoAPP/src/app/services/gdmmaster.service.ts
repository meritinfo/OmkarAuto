import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Gdmmastermodel } from '../models/gdmmastermodel';
import { Responsemodel } from '../models/responsemodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Observable } from 'rxjs';
import { Reportmodel } from '../models/reportmodel';
import { Constants } from '../common/constants';
import { Gdmmasterlistmodel } from '../models/gdmmasterlistmodel';

@Injectable({
  providedIn: 'root'
})
export class GdmMasterService {

  httpOptions = {
    headers: new HttpHeaders({
       'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }

  httpformOptions = {
    headers: new HttpHeaders({
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }


  selectedGdmMaster = new Gdmmastermodel();
  constructor(private httpClient: HttpClient) { }


  setGdmMasterDetails(tyremaster:Gdmmastermodel) {
      this.selectedGdmMaster = tyremaster;      
  }

  getGdmMasterDetails() {
    return this.selectedGdmMaster;
  }
  clearGdmMasterDetails() {
    this.selectedGdmMaster = new Gdmmastermodel();
  }
  GdmMasterDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/GdmMasterDelete', req, this.httpOptions);
  }
  getGDMSlNo(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/GetGdmSlNo', req, this.httpOptions);
  }
  CheckGdmPrepForLr(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/CheckGdmPrepForLr', req, this.httpOptions);
  }
  getConsignmentId(req: Requestmodel): Observable<Gdmmastermodel> {
    return this.httpClient.post<Gdmmastermodel>(Constants.API_ENDPOINT + 'Consignment/GetConsignmentIdGdm', req, this.httpOptions);
  }
  getGdmMasterInnerGridList(request: Requestmodel): Observable<Gdmmastermodel> {
    return this.httpClient.post<Gdmmastermodel>(Constants.API_ENDPOINT + 'Consignment/GetGdmMasterInnerGridList', request, this.httpOptions);
  }
  gdmMasterSubmitted(user:Gdmmastermodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/GdmMasterSave', user, this.httpformOptions);
  }
  getGdmMasterList(filter: Reportmodel): Observable<Gdmmasterlistmodel> {
    return this.httpClient.post<Gdmmasterlistmodel>(Constants.API_ENDPOINT + 'Consignment/GetGdmMasterList', filter, this.httpOptions);
  }  
  getGdmPrint(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/GetGdmManifestPrint', filter, this.httpOptions);
  }  
}
