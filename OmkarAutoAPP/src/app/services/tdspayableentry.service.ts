import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Responsemodel } from '../models/responsemodel';
import { Requestmodel } from 'src/app/models/requestmodel';
import { Observable } from 'rxjs';
import { Filtermodel } from '../models/filtermodel';
import { Constants } from '../common/constants';
import { Tdspayableentrymodel } from '../models/tdspayableentrymodel';
import { Tdspayableentrylistmodel } from '../models/tdspayableentrylistmodel';
import { Dropdownmodel } from '../models/dropdownmodel';

@Injectable({
  providedIn: 'root'
})
export class TdspayableentryService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }

  selectedTdspayableentryMst = new Tdspayableentrymodel();
  constructor(private httpClient: HttpClient) { }

  setTdspayableentryDetails(tyremaster:Tdspayableentrymodel) {
      this.selectedTdspayableentryMst = tyremaster;      
  }
  getTdspayableentryDetails() {
    return this.selectedTdspayableentryMst;
  }
  clearTdspayableentryDetails() {
    this.selectedTdspayableentryMst = new Tdspayableentrymodel();
  }
  getTdspayableentryList(filter: Filtermodel): Observable<Tdspayableentrylistmodel> {
    return this.httpClient.post<Tdspayableentrylistmodel>(Constants.API_ENDPOINT + 'FinTrans/GetTdsDedEntryList', filter, this.httpOptions);
  }  
  getTdspayableentryInnerGridList(request: Requestmodel): Observable<Tdspayableentrymodel> {
    return this.httpClient.post<Tdspayableentrymodel>(Constants.API_ENDPOINT + 'FinTrans/GetTdsDedEntryInnerGridList', request, this.httpOptions);
  }
  tdspayableentrySubmitted(user: Tdspayableentrymodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/TdsDedEntrySave', user, this.httpOptions);
  }
  tdspayableentryDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinTrans/TdsDedEntryDelete', req, this.httpOptions);
  }
  getTdsSectionList(): Observable<Dropdownmodel[]> {
    return this.httpClient.post<Dropdownmodel[]>(Constants.API_ENDPOINT + 'FinTrans/GetTdsSectionList', null, this.httpOptions);
  }
}
