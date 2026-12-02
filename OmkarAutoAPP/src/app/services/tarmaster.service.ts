import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TarMasterModel } from '../models/tarmastermodel';
import { Responsemodel } from '../models/responsemodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Observable } from 'rxjs';
import { Reportmodel } from '../models/reportmodel';
import { Constants } from '../common/constants';
import { Tarmasterlistmodel } from '../models/tarmasterlistmodel';

@Injectable({
  providedIn: 'root'
})
export class TarMasterService {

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


  selectedGdmMaster = new TarMasterModel();
  constructor(private httpClient: HttpClient) { }


  setTarMasterDetails(tyremaster:TarMasterModel) {
      this.selectedGdmMaster = tyremaster;      
  }

  getTarMasterDetails() {
    return this.selectedGdmMaster;
  }
  clearTarMasterDetails() {
    this.selectedGdmMaster = new TarMasterModel();
  }
  tarMasterDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/TarMasterDelete', req, this.httpOptions);
  }
  CheckGdmPrepForLr(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/CheckGdmPrepForLr', req, this.httpOptions);
  }
  getTarConsignmentChallan(req: Requestmodel): Observable<TarMasterModel> {
    return this.httpClient.post<TarMasterModel>(Constants.API_ENDPOINT + 'Consignment/GetTarConsignmentChallan', req, this.httpOptions);
  }
  getTarMasterInnerGridList(request: Requestmodel): Observable<TarMasterModel> {
    return this.httpClient.post<TarMasterModel>(Constants.API_ENDPOINT + 'Consignment/GetTarMasterInnerGridList', request, this.httpOptions);
  }
  tarMasterSubmitted(user:TarMasterModel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'Consignment/TarMasterSave', user, this.httpformOptions);
  }
  getTarMasterList(filter: Reportmodel): Observable<Tarmasterlistmodel> {
    return this.httpClient.post<Tarmasterlistmodel>(Constants.API_ENDPOINT + 'Consignment/GetTarMasterList', filter, this.httpOptions);
  } 
}
