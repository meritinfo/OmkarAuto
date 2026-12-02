import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Responsemodel } from '../models/responsemodel';
import { Requestmodel } from '../models/requestmodel';
import { Observable } from 'rxjs';
import { Reportmodel } from 'src/app/models/reportmodel';
import { Constants } from '../common/constants';
import { Filtermodel } from '../models/filtermodel';
import { Pandeclarationmodel } from '../models/pandeclarationmodel';
import { Pandeclarationlist } from '../models/pandeclarationlist';

@Injectable({
  providedIn: 'root'
})
export class PandeclarationService {

  httpOptions = {
    headers: new HttpHeaders({
      //'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }
  
  httpformOptions = {
    headers: new HttpHeaders({
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }

  constructor(private httpClient: HttpClient) { }

  selectedPandeclarationmodel = new Pandeclarationmodel();

  clearPanDeclarationDetails() {
    this.selectedPandeclarationmodel = new Pandeclarationmodel();
  }

  setPanDeclarationDetails(docrenewalmaster: Pandeclarationmodel) { 
    this.selectedPandeclarationmodel = docrenewalmaster;  
  }
    
  getPanDeclarationDetails() {
    return this.selectedPandeclarationmodel;
  }

  getPanDeclarationList(filter: Filtermodel): Observable<Pandeclarationlist> {
    return this.httpClient.post<Pandeclarationlist>(Constants.API_ENDPOINT + 'FreightMasters/GetPanDeclarationList', filter, this.httpOptions);
  }

  panDeclarationDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/PanDeclarationDelete', req, this.httpOptions);
  }    
  panDeclarationSave(user: FormData): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/PanDeclarationSave', user, this.httpformOptions);
  }
  chkDuplicatePanDeclaration(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FreightMasters/ChkDuplicatePanDeclaration', req, this.httpOptions);
  }

}
