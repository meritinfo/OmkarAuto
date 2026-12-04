import { NgModule } from '@angular/core';
import { DatePipe } from '@angular/common'
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { Debitnotemodel } from 'src/app/models/debitnotemodel';
import { Creditnoteentrymodel } from 'src/app/models/creditnoteentrymodel';
import { AppRoutingModule } from './app-routing.module';
import { Menureportaccessrightsmodel } from './models/menureportaccessmodel';
import { AppComponent } from './app.component';
import { LoginComponent } from './module/login/login.component';
import { Maintanencemastermodel } from './models/maintanencemastermodel';
import { DashboardComponent } from './module/dashboard/dashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Loginmodel } from './models/loginmodel';
import { LayoutModule } from './module/shared';
import { Usermodel } from './models/usermodel';
import { Branchcustomertargetmodel } from 'src/app//models/branchcustomertargetmstmodel';
import { Userlistmodel } from './models/userlistmodel';
import { Ptslabmastermodel } from './models/ptslabmastermodel';
import { Lrbillseriesmodel } from './models/lrbillseriesmodel';
import { Panwisetdsratemodel } from './models/panwisetdsratemodel';
import { Destinationmodel } from './models/destinationmodel';
import { Distancemasterfreightmodel } from './models/distancemasterfreightmodel';
import { Brandmastermodel } from './models/brandmastermodel';
import { Ratetypesmodel } from './models/ratetypesmodel';
import { Tyrepositionmastermodel } from './models/tyrepositionmastermodel';
import { Productgroupmastermodel } from './models/productgroupmastermodel';
import { Productmastermodel } from './models/productmastermodel';
import { DataTablesModule } from 'angular-datatables';
import { UserlistComponent } from './module/user/userlist/userlist.component';
import { UseraddComponent } from './module/user/useradd/useradd.component';
import { AdddestinationComponent } from './module/destination/adddestination/adddestination.component';
import { DestinationlistComponent } from './module/destination/destinationlist/destinationlist.component';
import { ProductgroupmasterlistComponent } from './module/productgroupmaster/productgroupmasterlist/productgroupmasterlist.component';
import { AddproductgroupmasterComponent } from './module/productgroupmaster/addproductgroupmaster/addproductgroupmaster.component';
import { ProductmasterlistComponent } from './module/productmaster/productmasterlist/productmasterlist.component';
import { AddproductmasterComponent } from './module/productmaster/addproductmaster/addproductmaster.component';
import { BrandmasterlistComponent } from './module/brandmaster/brandmasterlist/brandmasterlist.component';
import { AddbrandmasterComponent } from './module/brandmaster/addbrandmaster/addbrandmaster.component';
import { TyrepositionmasterlistComponent } from './module/tyrepositionmaster/tyrepositionmasterlist/tyrepositionmasterlist.component';
import { AddtyrepositionmasterComponent } from './module/tyrepositionmaster/addtyrepositionmaster/addtyrepositionmaster.component';
import { DocrenewalmasterlistComponent } from './module/docrenewalmaster/docrenewalmasterlist/docrenewalmasterlist.component';
import { AdddocrenewalmasterComponent } from './module/docrenewalmaster/adddocrenewalmaster/adddocrenewalmaster.component';
import { Docrenewalmastermodel } from './models/docrenewalmastermodel';
import { Docrenewalentrymodel } from './models/docrenewalentrymodel';
import { RatetypeslistComponent } from './module/ratetypes/ratetypeslist/ratetypeslist.component';
import { AddratetypesComponent } from './module/ratetypes/addratetypes/addratetypes.component';
import { LrbillserieslistComponent } from './module/lrbillseries/lrbillserieslist/lrbillserieslist.component';
import { AddlrbillseriesComponent } from './module/lrbillseries/addlrbillseries/addlrbillseries.component';
import { Vehicletypemastermodel } from './models/vehicletypemastermodel';
import { ConfirmationdialogComponent } from './module/shared/confirmationdialog/confirmationdialog.component';
import { AddbranchmasterComponent } from './module/branchmaster/addbranchmaster/addbranchmaster.component';
import { BranchmasterlistComponent } from './module/branchmaster/branchmasterlist/branchmasterlist.component';
import { Branchmodel } from './models/branchmodel';
import { Subledgermodel } from 'src/app/models/subledgermodel';
import { Gstpctvaluesmodel  } from 'src/app/models/gstpctvaluesmodel';
import { Cnorcneemastermodel } from './models/cnorcneemastermodel';
import { GstpurchaseaddComponent } from './module/gstpurchase/gstpurchaseadd/gstpurchaseadd.component';
import { GstpurchaselistComponent } from './module/gstpurchase/gstpurchaselist/gstpurchaselist.component';
import { AdddocrenewalentryComponent } from './module/docrenewalentry/adddocrenewalentry/adddocrenewalentry.component';
import { DocrenewalentrylistComponent } from './module/docrenewalentry/docrenewalentrylist/docrenewalentrylist.component';
import { CashreceiptentrylistComponent } from './module/cashreceiptentry/cashreceiptentrylist/cashreceiptentrylist.component';
import { AddcashreceiptentryComponent } from './module/cashreceiptentry/addcashreceiptentry/addcashreceiptentry.component';
import { IntermediatescreenComponent } from './module/intermediatescreen/intermediatescreen.component';
import { BankreceiptentrylistComponent } from './module/bankreceiptentry/bankreceiptentrylist/bankreceiptentrylist.component';
import { AddbankreceiptentryComponent } from './module/bankreceiptentry/addbankreceiptentry/addbankreceiptentry.component';
import { Intermediatescreenmodel } from './models/intermediatescreenmodel';
import { Admingroupmastermodel } from 'src/app/models/admingroupmastermodel';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { NumbersonlyDirective } from './directives/numbersonly.directive';
import { DecimalonlyDirective } from './directives/decimalonly.directive';
import { AlphanumericonlyDirective } from './directives/alphanumericonly.directive';
import { UppercaseonlyDirective } from './directives/uppercaseonly.directive';
import { DistancemasterfreightaddComponent } from './module/distancemasterfreight/distancemasterfreightadd/distancemasterfreightadd.component';
import { DistancemasterfreightlistComponent } from './module/distancemasterfreight/distancemasterfreightlist/distancemasterfreightlist.component';
import { AddbankcashcontraComponent } from './module/bankcashcontra/addbankcashcontra/addbankcashcontra.component';
import { BankcashcontralistComponent } from './module/bankcashcontra/bankcashcontralist/bankcashcontralist.component';
import { bankreceiptentrymodel } from './models/bankreceiptentrymodel';
import { JournalentrylistComponent } from './module/journalentry/journalentrylist/journalentrylist.component';
import { AddjournalentryComponent } from './module/journalentry/addjournalentry/addjournalentry.component';
import { Distancemastertripmodel } from './models/distancemastertripmodel';
import { DistancemastertripaddComponent } from './module/distancemastertrip/distancemastertripadd/distancemastertripadd.component';
import { DistancemastertriplistComponent } from './module/distancemastertrip/distancemastertriplist/distancemastertriplist.component';
import { Ratesmastermodel } from './models/ratesmastermodel';
import { FingroupaddComponent } from './module/fingroup/fingroupadd/fingroupadd.component';
import { FingrouplistComponent } from './module/fingroup/fingrouplist/fingrouplist.component';
import { Fingrouplistmodel } from './models/fingrouplistmodel';
import { Fingroupmodel } from './models/fingroupmodel';
import { FinaccountsmasterlistComponent } from './module/finaccountsmaster/finaccountsmasterlist/finaccountsmasterlist.component';
import { FinaccountsmasteraddComponent } from './module/finaccountsmaster/finaccountsmasteradd/finaccountsmasteradd.component';
import { Finaccountlistmodel } from './models/finaccountlistmodel';
import { Finaccountmodel } from './models/finaccountmodel';
import { Billstypemodel } from './models/billstypemastermodel';
import { Requestmodel } from './models/requestmodel';
import { NegdecimalonlyDirective } from './directives/negdecimalonly.directive';
import { Gstpurchaselistmodel } from './models/gstpurchaselistmodel';
import { Gstpurchasemodel } from './models/gstpurchasemodel';
import { FinopenbalancelistComponent } from './module/finopenbalance/finopenbalancelist/finopenbalancelist.component';
import { FinopenbalanceaddComponent } from './module/finopenbalance/finopenbalanceadd/finopenbalanceadd.component';
import { Openingbalancelistmodel } from './models/openingbalancelistmodel';
import { Openingbalancemodel } from './models/openingbalancemodel';
import { Openingbalancerequestmodel } from './models/openingbalancerequestmodel';
import { AddbrsentryComponent } from './module/opbrsentry/addbrsentry/addbrsentry.component';
import { OpbrsentrylistComponent } from './module/opbrsentry/opbrsentrylist/opbrsentrylist.component';
import { BankreconcilationComponent } from './module/bankreconcilation/bankreconcilation.component';
import { Bankrecfiltermodel } from './models/bankrecfiltermodel';
import { Bankreconcilationlist } from './models/bankreconcilationlist';
import { Bankreconcilationmodel } from './models/bankreconcilationmodel';
import { DistancefreighteditComponent } from './module/distancemasterfreight/distancefreightedit/distancefreightedit.component';
import { Distancefreighteditmodel } from './models/distancefreighteditmodel';
import { DistancetripeditComponent } from './module/distancemastertrip/distancetripedit/distancetripedit.component';
import { Distancetripeditmodel } from './models/distancetripeditmodel';
import { Brsentrymodel } from './models/brsentrymodel';
import { AddroletypeComponent } from './module/roletype/addroletype/addroletype.component';
import { RoletypelistComponent } from './module/roletype/roletypelist/roletypelist.component';
import { Roletypemodel } from './models/roletypemodel';
import { Passwordmodel } from './models/passwordmodel';
import { ChangepasswordComponent } from './module/password/changepassword/changepassword.component';
import { RoleprivilegesComponent } from './module/roleprivileges/roleprivileges.component';
import { Roleprivilegeslistmodel } from './models/roleprivilegeslistmodel';
import { Roleprivilegesmodel } from './models/roleprivilegesmodel';
import { AddhrmasterComponent } from './module/hrmaster/addhrmaster/addhrmaster.component';
import { HrmasterlistComponent } from './module/hrmaster/hrmasterlist/hrmasterlist.component';
import { Hrmastermodel } from './models/hrmastermodel';
import { ExptruckarrivalreportComponent } from './module/exptruckarrivalreport/exptruckarrivalreport.component';
import { Reportmodel } from './models/reportmodel';
import { Exptruckarrivallistmodel } from './models/exptruckarrivallistmodel';
import { Exptruckarrivalmodel } from './models/exptruckarrivalmodel';
import { CashbookreportComponent } from './module/cashbookreport/cashbookreport.component';
import { PtslabmasterlistComponent } from './module/ptslabmaster/ptslabmasterlist/ptslabmasterlist.component';
import { AddptslabmasterComponent } from './module/ptslabmaster/addptslabmaster/addptslabmaster.component';
import { DocrenewalrptComponent } from './module/docrenewalrpt/docrenewalrpt.component';
import { Docrenewalrptmodel } from './models/docrenewalrptmodel';
import { DistancemasterfrtrptComponent } from './module/distancemasterfrtrpt/distancemasterfrtrpt.component';
import { DistancemastertriprptComponent } from './module/distancemastertriprpt/distancemastertriprpt.component';
import { Distancemasterfrtrptmodel } from './models/distancemasterfrtrptmodel';
import { Distancemastertriprptmodel } from './models/distancemastertriprptmodel';
import { EmpmasterlistComponent } from './module/empmaster/empmasterlist/empmasterlist.component';
import { EmpmasteraddComponent } from './module/empmaster/empmasteradd/empmasteradd.component';
import { Employeemodel } from './models/employeemodel';
import { Empmasterlistmodel } from './models/empmasterlistmodel';
import { EmpsalarylistComponent } from './module/empsalary/empsalarylist/empsalarylist.component';
import { EmpsalaryaddComponent } from './module/empsalary/empsalaryadd/empsalaryadd.component';
import { Empsalarymstlistmodel } from './models/empsalarymstlistmodel';
import { Empsalarymstmodel } from './models/empsalarymstmodel';
import { Empsalarydtlmodel } from './models/empsalarydtlmodel';
import { EmploanlistComponent } from './module/emploan/emploanlist/emploanlist.component';
import { EmploanaddComponent } from './module/emploan/emploanadd/emploanadd.component';
import { Emploanmodel } from './models/emploanmodel';
import { Emploanlistmodel } from './models/emploanlistmodel';
import { EmploanrepaylistComponent } from './module/emploanrepay/emploanrepaylist/emploanrepaylist.component';
import { EmploanrepayaddComponent } from './module/emploanrepay/emploanrepayadd/emploanrepayadd.component';
import { ChangebranchComponent } from './module/branch/changebranch/changebranch.component';
import { NgIdleKeepaliveModule } from '@ng-idle/keepalive';
import { MomentModule } from 'angular2-moment';
import { EmppaygenerationlistComponent } from './module/emppaygeneration/emppaygenerationlist/emppaygenerationlist.component';
import { Emppaycalcmodel } from './models/emppaycalcmodel';
import { Emploanpaymodel } from './models/emploanpaymodel';
import { Empleavemodel } from './models/empleavemodel';
import { Custwizardmodel } from './models/custwizardmodel';
import { EmpsalcalculationlistComponent } from './module/empsalcalculation/empsalcalculationlist/empsalcalculationlist.component';
import { EmpsalcalculationaddComponent } from './module/empsalcalculation/empsalcalculationadd/empsalcalculationadd.component';
import { Emppaycallistmodel } from './models/emppaycallistmodel';
import { CustwizardaddComponent } from './module/custwizard/custwizardadd/custwizardadd.component';
import { DailyloadingrptComponent } from './module/dailyloadingrpt/dailyloadingrpt.component';
import { LedgerrptComponent } from './module/ledgerrpt/ledgerrpt.component';
import { BankbookrptComponent } from './module/bankbookrpt/bankbookrpt.component';
import { ConsolidatedopenbalComponent } from './module/consolidatedopenbal/consolidatedopenbal.component';
import { Tyremodelmastermodel } from './models/tyremodelmastermodel';
import { ClassificationmasteraddComponent } from './module/classificationmaster/classificationmasteradd/classificationmasteradd.component';
import { ClassificationmasterlistComponent } from './module/classificationmaster/classificationmasterlist/classificationmasterlist.component';
import { Classificationmastermodel } from './models/classificationmastermodel';
import { EmppaysheetrptComponent } from './module/emppaysheetrpt/emppaysheetrpt.component';
import { Spareslubesmastermodel } from './models/sparelubesmastermodel';
import { AdddocumentallottmentComponent } from './module/documentallotment/adddocumentallottment/adddocumentallottment.component';
import { Documentallottmentlistcomponent } from './module/documentallotment/documentallottmentlist/documentallottmentlist.component';
import { Documentallotmentmodel } from './models/documentallotmentmodel';
import { BilltypeaddComponent } from './module/billtypemaster/billtypeadd/billtypeadd.component';
import { BilltypelistComponent } from './module/billtypemaster/billtypelist/billtypelist.component';
import { SpareslubesmasteraddComponent } from './module/spareslubesmaster/spareslubesmasteradd/spareslubesmasteradd.component';
import { SpareslubesmasterlistComponent } from './module/spareslubesmaster/spareslubesmasterlist/spareslubesmasterlist.component';
import { MaintanencemasteraddComponent } from './module/maintanencemaster/maintanencemasteradd/maintanencemasteradd.component';
import { MaintanencemasterlistComponent } from './module/maintanencemaster/maintanencemasterlist/maintanencemasterlist.component';
import { CompanyinfoaddComponent } from './module/companyinfo/companyinfoadd/companyinfoadd.component';
import { BalanacerptComponent } from './module/balanacerpt/balanacerpt.component';
import { Companyinfomodel } from './models/companyinfomodel';
import { MraddComponent } from './module/moneyreceipt/mradd/mradd.component';
import { MrlistComponent } from './module/moneyreceipt/mrlist/mrlist.component';
import { Mrmodel } from './models/mrmodel';
import { TyrepurchasemasteraddComponent } from './module/tyrepurchasemaster/tyrepurchasemasteradd/tyrepurchasemasteradd.component';
import { TyrepurchasemasterlistComponent } from './module/tyrepurchasemaster/tyrepurchasemasterlist/tyrepurchasemasterlist.component';
import { Tyrepurchasemastermodel } from './models/tyrepurchasemastermodel';
import { TyreativatelistComponent } from './module/tyreactivate/tyreativatelist/tyreativatelist.component';
import { TyreativateaddComponent } from './module/tyreactivate/tyreativateadd/tyreativateadd.component';
import { Tyreactivatemastermodel } from './models/tyreactivatemastermodel';
import { TyredeativatelistComponent } from './module/tyredeactivate/tyredeativatelist/tyredeativatelist.component';
import { TyredeativateaddComponent } from './module/tyredeactivate/tyredeativateadd/tyredeativateadd.component';
import { Tyredeactivatemastermodel } from './models/tyredeactivatemastermodel';
import { TyreregroupissuelistComponent } from './module/tyreregroupissue/tyreregroupissuelist/tyreregroupissuelist.component';
import { TyreregroupissueaddComponent } from './module/tyreregroupissue/tyreregroupissueadd/tyreregroupissueadd.component';
import { Tyreregroupissuemastermodel } from './models/tyreregroupissuemastermodel';
import { TyreregrouprecdlistComponent } from './module/tyreregrouprecd/tyreregrouprecdlist/tyreregrouprecdlist.component';
import { TyreregrouprecdaddComponent } from './module/tyreregrouprecd/tyreregrouprecdadd/tyreregrouprecdadd.component';
import { Tyreregrouprecdmastermodel } from './models/tyreregrouprecdmastermodel';
import { VehiclerepmaintMaster } from './models/vehiclerepmaintmastermodel';
import { TyresaleslistComponent } from './module/tyresales/tyresaleslist/tyresaleslist.component';
import { TyresalesaddComponent } from './module/tyresales/tyresalesadd/tyresalesadd.component';
import { FinaccountmastergstComponent } from './module/finaccountmastergst/finaccountmastergst.component';
import { Finaccountsmastergstmodel } from './models/finaccountsmastergstmodel';
import { Sparespurchasemastermodel } from 'src/app/models/sparespurchasemastermodel';
import { SparespurchasemasteraddComponent } from './module/sparespurchasemaster/sparespurchasemasteradd/sparespurchasemasteradd.component';
import { SparespurchasemasterlistComponent } from './module/sparespurchasemaster/sparespurchasemasterlist/sparespurchasemasterlist.component';
import { TyrepurchaserptComponent } from './module/tyrepurchaserpt/tyrepurchaserpt.component';
import { TyrestockrptComponent } from './module/tyrestockrpt/tyrestockrpt.component';
import { TyrehistoryrptComponent } from './module/tyrehistoryrpt/tyrehistoryrpt.component';
import { TyreactiverptComponent } from './module/tyreactiverpt/tyreactiverpt.component';
import { TyreactivatedrptComponent } from './module/tyreactivatedrpt/tyreactivatedrpt.component';
import { TyredeactivatedrptComponent } from './module/tyredeactivatedrpt/tyredeactivatedrpt.component';
import { TyreregroupissrptComponent } from './module/tyreregroupissrpt/tyreregroupissrpt.component';
import { TyreregrouprcvdrptComponent } from './module/tyreregrouprcvdrpt/tyreregrouprcvdrpt.component';
import { VehiclerepmaintaddComponent } from './module/vehiclerepmaint/vehiclerepmaintadd/vehiclerepmaintadd.component';
import { VehiclerepmaintlistComponent } from './module/vehiclerepmaint/vehiclerepmaintlist/vehiclerepmaintlist.component';
import { SparespurchaserptComponent } from './module/sparespurchaserpt/sparespurchaserpt.component';
import { Vehiclerepairsrptmodel } from './models/vehiclerepairsrptmodel';
import { VehiclerepairsrptComponent } from './module/vehiclerepairsrpt/vehiclerepairsrpt.component';
import { Benificiarymastermodel  } from 'src/app/models/benificiarymastermodel';
import { Expensebudgetlistmodel  } from 'src/app/models/expensebudgetlistmodel';
import { BenificiarymasteraddComponent } from './module/benificiarymaster/benificiarymasteradd/benificiarymasteradd.component';
import { BenificiarymasterlistComponent } from './module/benificiarymaster/benificiarymasterlist/benificiarymasterlist.component';
import { CnorcneemasterlistComponent } from './module/cnorcneemaster/cnorcneemasterlist/cnorcneemasterlist.component';
import { CnorcneemasteraddComponent } from './module/cnorcneemaster/cnorcneemasteradd/cnorcneemasteradd.component';
import { GstregisterrptComponent } from './module/gstregisterrpt/gstregisterrpt.component';
import { CnorcneegstaddComponent } from './module/cnorcneegst/cnorcneegstadd/cnorcneegstadd.component';
import { CnorcneegstlistComponent } from './module/cnorcneegst/cnorcneegstlist/cnorcneegstlist.component';
import { ExpensebudgetsaddComponent } from './module/expensebudgetsadd/expensebudgetsadd.component';
import { Cnorcneegstmodel } from 'src/app/models/cnorcneegstmodel';
import { PartygroupmasterlistComponent } from './module/partygroup/partygroupmasterlist/partygroupmasterlist.component';
import { PartygroupmasteraddComponent } from './module/partygroup/partygroupmasteradd/partygroupmasteradd.component';
import { Partygroupmastermodel } from './models/partygroupmastermodel';
import { MonthlystatementrptComponent } from './module/monthlystatementrpt/monthlystatementrpt.component';
import { LhextrapmtreconrptComponent } from './module/lhextrapmtreconrpt/lhextrapmtreconrpt.component';
import { SubledgermasteraddComponent } from './module/subledgermaster/subledgermasteradd/subledgermasteradd.component';
import { SubledgermasterlistComponent } from './module/subledgermaster/subledgermasterlist/subledgermasterlist.component';
import { BilloutstandingrptComponent } from './module/billoutstandingrpt/billoutstandingrpt.component';
import { Ledgerdetaillistmodel } from './models/ledgerdetaillist';
import { SparesstockrptComponent } from './module/sparesstockrpt/sparesstockrpt.component';
import { SpareshistoryrptComponent } from './module/spareshistoryrpt/spareshistoryrpt.component';
import { PanwisetdsrateaddComponent } from './module/panwisetdsrate/panwisetdsrateadd/panwisetdsrateadd.component';
import { PanwisetdsratelistComponent } from './module/panwisetdsrate/panwisetdsratelist/panwisetdsratelist.component';
import { BenbanklistComponent } from './module/benbanklist/benbanklist/benbanklist.component';
import { BenbanklistaddComponent } from './module/benbanklist/benbanklistadd/benbanklistadd.component';
import { Benbankmodel } from './models/benbankmodel';
import { VehiclesummmonthlyrptComponent } from './module/vehiclesummmonthlyrpt/vehiclesummmonthlyrpt.component';
import { DashboardnccComponent } from './module/dashboardncc/dashboardncc.component';
import { GstpctvalueslistComponent } from './module/gstpctvalues/gstpctvalueslist/gstpctvalueslist.component';
import { GstpctvaluesaddComponent } from './module/gstpctvalues/gstpctvaluesadd/gstpctvaluesadd.component';
import { RatesmasternewaddComponent } from './module/ratesmasternew/ratesmasternewadd/ratesmasternewadd.component';
import { RatesmasternewlistComponent } from './module/ratesmasternew/ratesmasternewlist/ratesmasternewlist.component';
import { Ratesmasternewmodel } from './models/ratesmasternewmodel';
import { ChcosttypesaddComponent } from './module/chcosttypes/chcosttypesadd/chcosttypesadd.component';
import { ChcosttypeslistComponent } from './module/chcosttypes/chcosttypeslist/chcosttypeslist.component';
import { ChcosttypesModel } from './models/chcosttypesmodel';
import { ThreedecimalonlyDirective } from './directives/threedecimalonly.directive';
import { DocallotmentllplistComponent } from './module/docallotmentllp/docallotmentllplist/docallotmentllplist.component';
import { DocallotmentllpaddComponent } from './module/docallotmentllp/docallotmentllpadd/docallotmentllpadd.component';
import { FreightgstmasteraddComponent } from './module/freightgstmaster/freightgstmasteradd/freightgstmasteradd.component';
import { FreightgstmasterlistComponent } from './module/freightgstmaster/freightgstmasterlist/freightgstmasterlist.component';
import { Freightgstmastermodel } from './models/freightgstmastermodel';
import { Freightgstmasterlistmodel } from './models/freightgstmasterlistmodel';
import { VehicleengagementrptComponent } from './module/vehicleengagementrpt/vehicleengagementrpt.component';
import { AdminmastergroupaddComponent } from './module/admingroupmaster/adminmastergroupadd/adminmastergroupadd.component';
import { AdminmastergrouplistComponent } from './module/admingroupmaster/adminmastergrouplist/adminmastergrouplist.component';
import { BranchcustomermstaddComponent } from './module/branchcustomertarget/branchcustomermstadd/branchcustomermstadd.component';
import { BranchcustomertarmstlistComponent } from './module/branchcustomertarget/branchcustomertarmstlist/branchcustomertarmstlist.component';
import { BillgstrptComponent } from './module/billgstrpt/billgstrpt.component';
import { CashbookrptComponent } from './module/cashbookrpt/cashbookrpt.component';
import { LedgerreportComponent } from './module/ledgerreport/ledgerreport.component';
import { OpeningbalupdateComponent } from './module/openingbalupdate/openingbalupdate/openingbalupdate.component';
import { MultipleledgerreportComponent } from './module/multipleledgerreport/multipleledgerreport.component';
import { AnnexurereportComponent } from './module/annexurereport/annexurereport.component';
import { ChallantdsstmtrptComponent } from './module/challantdsstmtrpt/challantdsstmtrpt.component';
import { VendorpmtlistComponent } from './module/vendorpmt/vendorpmtlist/vendorpmtlist.component';
import { VendorpmtaddComponent } from './module/vendorpmt/vendorpmtadd/vendorpmtadd.component';
import { Vendorpmtmodel } from './models/vendorpmtmodel';
import { CountofdocenteredrptComponent } from './module/countofdocenteredrpt/countofdocenteredrpt.component';
import { Rechargerequestmodel } from "./models/rechargerequestmodel";
import { Rechargerequestlist } from "./models/rechargerequestlist";
import { PltransferComponent } from './module/pltransfer/pltransfer.component';
import { Pltransfermodel } from "./models/pltransfermodel";
import { FleetgodownmasteraddComponent } from './module/fleetgodownmaster/fleetgodownmasteradd/fleetgodownmasteradd.component';
import { FleetgodownmasterlistComponent } from './module/fleetgodownmaster/fleetgodownmasterlist/fleetgodownmasterlist.component';
import { Fleetgodownmastermodel } from "./models/fleetgodownmastermodel";
import { GodownstockentryComponent } from './module/godownstockentry/godownstockentry.component';
import { Godownstockmodel } from "./models/godownstockmodel";
import { DashboardcustComponent } from './module/dashboardcust/dashboardcust.component';
import { CustomerprofitlossrptComponent } from './module/customerprofitlossrpt/customerprofitlossrpt.component';
import { CostpervehiclerptComponent } from './module/costpervehiclerpt/costpervehiclerpt.component';
import { BrsreportComponent } from './module/brsreport/brsreport.component';
import { MonthlyperformancerptComponent } from './module/monthlyperformancerpt/monthlyperformancerpt.component';
import { LegderdetaillistComponent } from './module/ledgerdetaillist/legderdetaillist.component';
import { CashbookdetailComponent } from './module/cashbookdetail/cashbookdetail.component';
import { BankbookdetailComponent } from './module/bankbookdetail/bankbookdetail.component';
import { TrailballistComponent } from './module/trailballist/trailballist.component';
import { CreditnoteentrylistComponent } from './module/creditnoteentry/creditnoteentrylist/creditnoteentrylist.component';
import { CreditnoteentryaddComponent } from './module/creditnoteentry/creditnoteentryadd/creditnoteentryadd.component';
import { DebitnoteaddComponent } from './module/debitnoteentry/debitnoteadd/debitnoteadd.component';
import { DebitnotelistComponent } from './module/debitnoteentry/debitnotelist/debitnotelist.component';
import { DocumentmasteraddComponent } from './module/documentmaster/documentmasteradd/documentmasteradd.component';
import { DocumentmasterlistComponent } from './module/documentmaster/documentmasterlist/documentmasterlist.component';
import { Documentmastermodel } from 'src/app/models/documentmastermodel';
import { LrwisecostinglprptComponent } from './module/lrwisecostinglprpt/lrwisecostinglprpt.component';
import { GstsalesregisterComponent } from './module/gstsalesregister/gstsalesregister.component';
import { JournalrptComponent } from './module/journalrpt/journalrpt.component';
import { ConfigfiscalyearaddComponent } from './module/configfiscalyear/configfiscalyearadd/configfiscalyearadd.component';
import { ConfigfiscalyearlistComponent } from './module/configfiscalyear/configfiscalyearlist/configfiscalyearlist.component';
import { Configfiscalyearmodel } from 'src/app/models/configfiscalyearmodel';
import { DocumentreindexComponent } from './module/documentreindex/documentreindex.component';
import { ReconciletrialbalancerptComponent } from './module/reconciletrialbalancerpt/reconciletrialbalancerpt.component';
import { PandeclarationaddComponent } from './module/pandeclaration/pandeclarationadd/pandeclarationadd.component';
import { PandeclarationlistComponent } from './module/pandeclaration/pandeclarationlist/pandeclarationlist.component';
import { Pandeclarationmodel } from 'src/app/models/pandeclarationmodel';
import { LrexpensesreportComponent } from './module/lrexpensesreport/lrexpensesreport.component';
import { PeriodicalbusirptComponent } from './module/periodicalbusirpt/periodicalbusirpt.component';
import { VendorduereportComponent } from './module/vendorduereport/vendorduereport.component';
import { MpayrequestrptComponent } from './module/mpayrequestrpt/mpayrequestrpt.component';
import { DeldocrptComponent } from './module/deldocrpt/deldocrpt.component';
import { DailybookdetailrptComponent } from './module/dailybookdetailrpt/dailybookdetailrpt.component';
import { TdsentrylistComponent } from './module/tdsentry/tdsentrylist/tdsentrylist.component';
import { TdsentryaddComponent } from './module/tdsentry/tdsentryadd/tdsentryadd.component';
import { Tdspayableentrymodel } from 'src/app/models/tdspayableentrymodel';

@NgModule({
  declarations: [
    AppComponent,LoginComponent,DashboardComponent,ConfirmationdialogComponent,
    IntermediatescreenComponent,NegdecimalonlyDirective,
    NumbersonlyDirective,DecimalonlyDirective,AlphanumericonlyDirective,
    UppercaseonlyDirective,
    UseraddComponent,UserlistComponent,ChangebranchComponent,
    ChangepasswordComponent,RoleprivilegesComponent,
    AdddestinationComponent,DestinationlistComponent,
    ProductgroupmasterlistComponent, AddproductgroupmasterComponent,
    ProductmasterlistComponent,AddproductmasterComponent,
    BrandmasterlistComponent,AddbrandmasterComponent,
    TyrepositionmasterlistComponent,AddtyrepositionmasterComponent,
    DocrenewalmasterlistComponent,AdddocrenewalmasterComponent,
    RatetypeslistComponent,AddratetypesComponent,
    LrbillserieslistComponent,AddlrbillseriesComponent,
    AddbranchmasterComponent,BranchmasterlistComponent,
    GstpurchaseaddComponent,GstpurchaselistComponent,
    AdddocrenewalentryComponent,DocrenewalentrylistComponent,
    CashreceiptentrylistComponent,AddcashreceiptentryComponent,
    BankreceiptentrylistComponent,AddbankreceiptentryComponent,
    DistancemasterfreightaddComponent,DistancemasterfreightlistComponent,DistancefreighteditComponent,
    DistancemastertriplistComponent,DistancemastertripaddComponent, DistancetripeditComponent,
    AddbankcashcontraComponent,BankcashcontralistComponent,
    JournalentrylistComponent,AddjournalentryComponent,
    FingroupaddComponent,FingrouplistComponent,
    FinaccountsmasterlistComponent,FinaccountsmasteraddComponent,
    FinopenbalancelistComponent,FinopenbalanceaddComponent,
    BankreconcilationComponent,
    AddbrsentryComponent,OpbrsentrylistComponent, 
    AddroletypeComponent,RoletypelistComponent,
    AddhrmasterComponent,HrmasterlistComponent,
    PtslabmasterlistComponent,AddptslabmasterComponent,
    ExptruckarrivalreportComponent,
    CashbookreportComponent,
    DocrenewalrptComponent,
    DistancemasterfrtrptComponent,
    DistancemastertriprptComponent,
    EmpmasterlistComponent,EmpmasteraddComponent,
    EmpsalarylistComponent, EmpsalaryaddComponent,
    EmploanlistComponent, EmploanaddComponent,
    EmploanrepaylistComponent, EmploanrepayaddComponent,
    EmppaygenerationlistComponent, 
    EmpsalcalculationlistComponent,EmpsalcalculationaddComponent,
    CustwizardaddComponent, 
    DailyloadingrptComponent,
    LedgerrptComponent, BankbookrptComponent,ConsolidatedopenbalComponent,
    ClassificationmasteraddComponent, ClassificationmasterlistComponent,
    EmppaysheetrptComponent, 
    AdddocumentallottmentComponent, Documentallottmentlistcomponent,
    BilltypeaddComponent, BilltypelistComponent,
    SpareslubesmasteraddComponent,SpareslubesmasterlistComponent,
    MaintanencemasteraddComponent,  MaintanencemasterlistComponent,
    BalanacerptComponent,
    CompanyinfoaddComponent, MraddComponent, MrlistComponent, 
    TyrepurchasemasteraddComponent, TyrepurchasemasterlistComponent,   
    TyreativatelistComponent, TyreativateaddComponent, 
    TyredeativatelistComponent, TyredeativateaddComponent, 
    TyreregroupissuelistComponent, TyreregroupissueaddComponent, 
    TyreregrouprecdlistComponent, TyreregrouprecdaddComponent,
    TyresaleslistComponent, TyresalesaddComponent, FinaccountmastergstComponent ,
    SparespurchasemasteraddComponent,SparespurchasemasterlistComponent,
    TyrepurchaserptComponent, TyrestockrptComponent,
    TyrehistoryrptComponent, TyreactiverptComponent,
    TyreactivatedrptComponent, TyredeactivatedrptComponent,
    TyreregroupissrptComponent, TyreregrouprcvdrptComponent, 
    VehiclerepmaintaddComponent, VehiclerepmaintlistComponent, 
     SparespurchaserptComponent, 
    VehiclerepairsrptComponent,   BenificiarymasteraddComponent,
    BenificiarymasterlistComponent,
    CnorcneemasterlistComponent, CnorcneemasteraddComponent, 
     GstregisterrptComponent ,
    CnorcneegstaddComponent, CnorcneegstlistComponent, 
    ExpensebudgetsaddComponent, MonthlystatementrptComponent ,  
    PartygroupmasterlistComponent,PartygroupmasteraddComponent,
     LhextrapmtreconrptComponent,
    SubledgermasteraddComponent, SubledgermasterlistComponent,
    BilloutstandingrptComponent,
    SparesstockrptComponent, SpareshistoryrptComponent, 
    PanwisetdsrateaddComponent, PanwisetdsratelistComponent,
    BenbanklistComponent, BenbanklistaddComponent,
    VehiclesummmonthlyrptComponent, 
     DashboardnccComponent,    
    GstpctvaluesaddComponent,  GstpctvalueslistComponent, 
    RatesmasternewaddComponent ,RatesmasternewlistComponent,
    ChcosttypesaddComponent, ChcosttypeslistComponent,
    DocallotmentllplistComponent, DocallotmentllpaddComponent,  
    AdminmastergroupaddComponent, AdminmastergrouplistComponent, 
    BranchcustomermstaddComponent, BranchcustomertarmstlistComponent,  ThreedecimalonlyDirective, 
    FreightgstmasteraddComponent, FreightgstmasterlistComponent, 
    VehicleengagementrptComponent,  BillgstrptComponent, 
    CashbookrptComponent, LedgerreportComponent,
    OpeningbalupdateComponent, 
    MultipleledgerreportComponent, AnnexurereportComponent, 
    ChallantdsstmtrptComponent,VendorpmtlistComponent, VendorpmtaddComponent,  
    CountofdocenteredrptComponent,
    PltransferComponent,
    FleetgodownmasteraddComponent,FleetgodownmasterlistComponent,
    GodownstockentryComponent,  DashboardcustComponent,
    DashboardcustComponent,
    CustomerprofitlossrptComponent, CostpervehiclerptComponent, BrsreportComponent,
    MonthlyperformancerptComponent,
    LegderdetaillistComponent, CashbookdetailComponent, BankbookdetailComponent, TrailballistComponent, 
    CreditnoteentrylistComponent, CreditnoteentryaddComponent,
    DebitnoteaddComponent, DebitnotelistComponent,
    DocumentmasteraddComponent, DocumentmasterlistComponent,
    LrwisecostinglprptComponent,
    GstsalesregisterComponent,
    JournalrptComponent,
    ConfigfiscalyearaddComponent,
    ConfigfiscalyearlistComponent,
    DocumentreindexComponent,
    ReconciletrialbalancerptComponent,
    PandeclarationaddComponent, PandeclarationlistComponent,
    LrexpensesreportComponent,
    PeriodicalbusirptComponent,
    VendorduereportComponent,
    MpayrequestrptComponent,
    DeldocrptComponent,
    DailybookdetailrptComponent,
    TdsentrylistComponent,
    TdsentryaddComponent,
  ],
  
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      timeOut: 30000, // 30 seconds
      closeButton: true,
      progressBar: true,    }),
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    DataTablesModule,
    LayoutModule,
    AutocompleteLibModule,
    NgIdleKeepaliveModule.forRoot(),
    MomentModule,
  ],
  
  providers: [DatePipe,Loginmodel, Usermodel, Destinationmodel, 
    Productgroupmastermodel, Productmastermodel, 
    Brandmastermodel, Tyrepositionmastermodel, Docrenewalmastermodel, Ratetypesmodel, 
    Lrbillseriesmodel, Vehicletypemastermodel,  
    Branchmodel, Cnorcneemastermodel, 
      Docrenewalentrymodel, 
    Intermediatescreenmodel,
    Distancemasterfreightmodel,Distancefreighteditmodel,
    Distancemastertripmodel,Distancetripeditmodel,
    bankreceiptentrymodel,Ratesmastermodel,
    Fingrouplistmodel,Fingroupmodel,Finaccountlistmodel,Finaccountmodel,
    Openingbalancelistmodel,Openingbalancemodel,Openingbalancerequestmodel,
    Bankrecfiltermodel,Bankreconcilationmodel,Bankreconcilationlist,
    Requestmodel,Reportmodel,
    Roleprivilegeslistmodel,Roleprivilegesmodel,Gstpurchaselistmodel,Gstpurchasemodel,
    Brsentrymodel,Roletypemodel,Passwordmodel,
    Hrmastermodel,Ptslabmastermodel,Distancemasterfrtrptmodel,Distancemastertriprptmodel,
    Employeemodel,Empmasterlistmodel,Emploanmodel, Emploanlistmodel,
    Empsalarymstlistmodel,Empsalarymstmodel,Empsalarydtlmodel,
    Emppaycalcmodel,Emppaycallistmodel,Emploanpaymodel,Empleavemodel,
    Exptruckarrivallistmodel,Exptruckarrivalmodel, Docrenewalrptmodel,
    Custwizardmodel,Classificationmastermodel,
    Tyremodelmastermodel,
    Documentallotmentmodel,Spareslubesmastermodel,Maintanencemastermodel,
    Billstypemodel, Companyinfomodel, Mrmodel,
    Tyrepurchasemastermodel,Tyreactivatemastermodel,Tyredeactivatemastermodel,
    Tyreregroupissuemastermodel, Tyreregrouprecdmastermodel,
    Finaccountsmastergstmodel,
    Sparespurchasemastermodel,VehiclerepmaintMaster, Vehiclerepairsrptmodel,
    Expensebudgetlistmodel, Cnorcneegstmodel,
    Partygroupmastermodel,Subledgermodel,
    Benificiarymastermodel,Cnorcneemastermodel,Panwisetdsratemodel,Benbankmodel,
    Gstpctvaluesmodel,Ratesmasternewmodel,ChcosttypesModel,
    Freightgstmastermodel,Freightgstmasterlistmodel,Branchcustomertargetmodel,    
    Benbankmodel,Gstpctvaluesmodel,
    Admingroupmastermodel,Userlistmodel,Documentmastermodel,Debitnotemodel,
    Menureportaccessrightsmodel,Creditnoteentrymodel,
    Vendorpmtmodel,Rechargerequestmodel,Rechargerequestlist,Pltransfermodel,
    Fleetgodownmastermodel,Godownstockmodel,Ledgerdetaillistmodel,
     Configfiscalyearmodel,
    Pandeclarationmodel,Tdspayableentrymodel,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
