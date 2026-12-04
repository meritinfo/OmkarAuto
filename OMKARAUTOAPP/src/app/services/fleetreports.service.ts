import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Responsemodel } from '../models/responsemodel';
import { Observable } from 'rxjs';
import { Constants } from '../common/constants';
import { Reportmodel } from 'src/app/models/reportmodel';
import { Docrenewalrptlistmodel  } from 'src/app/models/docrenewalrptlistmodel';
import { Exptruckarrivallistmodel  } from 'src/app/models/exptruckarrivallistmodel';
import { Sparespurchaserptlistmodel  } from 'src/app/models/sparespurchaserptlistmodel';
import { Sparesstockrptlistmodel  } from 'src/app/models/sparesstockrptlistmodel';
import { Spareshistoryrptlistmodel  } from 'src/app/models/spareshistoryrptlistmodel';

@Injectable({
  providedIn: 'root'
})

export class FleetreportsService {
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${sessionStorage.getItem('token')?.toString()}`
    })
  }
  constructor(private httpClient: HttpClient) { }
   
  getDocRenewalRptList(filter: Reportmodel): Observable<Docrenewalrptlistmodel> {
    return this.httpClient.post<Docrenewalrptlistmodel>(Constants.API_ENDPOINT + 'FleetTrans/GetDocRenewalRptList', filter, this.httpOptions);
  }  
  getDocRenewalRptListExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/ExcelDocRenewalRptList', filter, this.httpOptions);
  }    

  getExptruckarrivalList(filter: Reportmodel): Observable<Exptruckarrivallistmodel> {
    return this.httpClient.post<Exptruckarrivallistmodel>(Constants.API_ENDPOINT + 'FleetTrans/GetExpTruckArrRPTList', filter, this.httpOptions);
  }  
  getExptruckarrivalExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/ExcelExpTruckArrRPTList', filter, this.httpOptions);
  }  
  getSparespurchaserptList(filter: Reportmodel): Observable<Sparespurchaserptlistmodel> {
    return this.httpClient.post<Sparespurchaserptlistmodel>(Constants.API_ENDPOINT + 'FleetTrans/GetSparesPurchaseRptList', filter, this.httpOptions);
  }  
  getSparespurchaserptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetSparesPurchaseRptExcel', filter, this.httpOptions);
  }    
   
  getSparesStockRptList(filter: Reportmodel): Observable<Sparesstockrptlistmodel> {
    return this.httpClient.post<Sparesstockrptlistmodel>(Constants.API_ENDPOINT + 'FleetTrans/GetSparesStockRptList', filter, this.httpOptions);
  }  
  getSparesStockRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetSparesStockRptExcel', filter, this.httpOptions);
  }    
  
  getSparesUsageHistoryRptList(filter: Reportmodel): Observable<Spareshistoryrptlistmodel> {
    return this.httpClient.post<Spareshistoryrptlistmodel>(Constants.API_ENDPOINT + 'FleetTrans/GetSparesUsageHistoryRptList', filter, this.httpOptions);
  }  
  getSparesUsageHistoryRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetSparesUsageHistoryRptExcel', filter, this.httpOptions);
  }   
  getVehicleMonthlySummRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetVehicleMonthlySummRptExcel', filter, this.httpOptions);
  }     
  getVehicleMonthlyLPRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetVehicleMonthlyLPRptExcel', filter, this.httpOptions);
  }  

  getVehicleMonthlyTripsRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetVehicleMonthlyTripsRptExcel', filter, this.httpOptions);
  }    
  getCostPerVehicleRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetCostPerVehicleRptExcel', filter, this.httpOptions);
  } 
  getExpensesRptExcel(filter: Reportmodel): Observable<Responsemodel> {
    return this.httpClient.post<Responsemodel>(Constants.API_ENDPOINT + 'FleetTrans/GetExpensesRptExcel', filter, this.httpOptions);
  } 
}
