import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Onacpaymentsmodel } from '../models/onacpaymentsmodel';
import { Onacpmtsettlemstmodel } from '../models/onacpmtsettlemstmodel';
import { Onacpmtsettlemstlist } from '../models/onacpmtsettlemstlist';
import { Responsemodel } from '../models/responsemodel';
import { Observable } from 'rxjs';
import { Filtermodel } from '../models/filtermodel';
import { Constants } from '../common/constants';
import { Onacpaymentslist } from '../models/onacpaymentslist';
import { Requestmodel } from '../models/requestmodel';
import { Dropdownmodel } from '../models/dropdownmodel';
import { Reportmodel } from '../models/reportmodel';

@Injectable({
  providedIn: 'root'
})
export class OnacpaymentsService {
 httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }

  selectedOnacpaymentsmodel= new Onacpaymentsmodel();
  selectedOnacpmtsettlemstmodel= new Onacpmtsettlemstmodel();

  constructor(private httpClient: HttpClient) { }
  
  clearOnacpaymentsDetails() {
    this.selectedOnacpaymentsmodel= new Onacpaymentsmodel();
  }
  setOnacpaymentsDetails(docrenewalmaster: Onacpaymentsmodel) { 
    this.selectedOnacpaymentsmodel = docrenewalmaster; 
  }
  getOnacpaymentsDetails() {
    return this.selectedOnacpaymentsmodel;
  }
  onAcPaymentsSaveSubmitted(user: Onacpaymentsmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinanceMasters/OnAcPaymentsSave', user, this.httpOptions);
  }
  onAcPaymentsDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinanceMasters/OnAcPaymentsDelete', req, this.httpOptions);
  }
  getSubLedgerList(request: Requestmodel): Observable<Dropdownmodel[]> {
    return this.httpClient.post<Dropdownmodel[]>(Constants.API_ENDPOINT + 'FinanceMasters/GetSubLedgerList', request, this.httpOptions);
  } 
  getOnAcPaymentsList(filter: Reportmodel): Observable<Onacpaymentslist> {
    return this.httpClient.post<Onacpaymentslist>(Constants.API_ENDPOINT + 'FinanceMasters/GetOnAcPaymentsList', filter, this.httpOptions);
  } 
  
  getnacpmtsettlemstmodelDetails() {
    return this.selectedOnacpmtsettlemstmodel;
  }  
  setOnacpmtsettlemstmodel(docrenewalmaster: Onacpmtsettlemstmodel) { 
    this.selectedOnacpmtsettlemstmodel = docrenewalmaster; 
  }
  clearOnacpmtsettlemstDetails() {
    this.selectedOnacpmtsettlemstmodel= new Onacpmtsettlemstmodel();  
  }

  getOnAcPmtSettleSearchList(filter: Requestmodel): Observable<Onacpaymentslist> {
      return this.httpClient.post<Onacpaymentslist>(Constants.API_ENDPOINT + 'FinanceMasters/GetOnAcPmtSettleSearchList', filter, this.httpOptions);
  }
  onAcPmtSettleMstSave(user: Onacpmtsettlemstmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinanceMasters/OnAcPmtSettleMstSave', user, this.httpOptions);
  }
  getOnAcPmtSettleMstList(filter: Reportmodel): Observable<Onacpmtsettlemstlist> {
    return this.httpClient.post<Onacpmtsettlemstlist>(Constants.API_ENDPOINT + 'FinanceMasters/GetOnAcPmtSettleMstList', filter, this.httpOptions);
  }  
  getOnAcPmtSettleDtlInnerGrid(filter: Requestmodel): Observable<Onacpmtsettlemstmodel> {
    return this.httpClient.post<Onacpmtsettlemstmodel>(Constants.API_ENDPOINT + 'FinanceMasters/GetOnAcPmtSettleDtlInnerGrid', filter, this.httpOptions);
  }
  GetOnAcPmtSettleInnerGrid(filter: Requestmodel): Observable<Onacpmtsettlemstmodel> {
    return this.httpClient.post<Onacpmtsettlemstmodel>(Constants.API_ENDPOINT + 'FinanceMasters/GetOnAcPmtSettleInnerGrid', filter, this.httpOptions);
  }
  onAcPmtSettleMstDelete(req: Requestmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FinanceMasters/OnAcPmtSettleMstDelete', req, this.httpOptions);
  }
}
