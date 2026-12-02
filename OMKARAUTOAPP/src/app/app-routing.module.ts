import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './module/dashboard/dashboard.component';
import { LoginComponent } from './module/login/login.component';
import { UserlistComponent } from './module/user/userlist/userlist.component';
import { Driversalaryentrymodel } from 'src/app//models/driversalaryentrymodel';
import { UseraddComponent } from './module/user/useradd/useradd.component';
import { AdddestinationComponent } from './module/destination/adddestination/adddestination.component';
import { DestinationlistComponent } from './module/destination/destinationlist/destinationlist.component';
import { ProductgroupmasterlistComponent } from './module/productgroupmaster/productgroupmasterlist/productgroupmasterlist.component';
import { AddproductgroupmasterComponent } from './module/productgroupmaster/addproductgroupmaster/addproductgroupmaster.component';
import { ProductmasterlistComponent } from './module/productmaster/productmasterlist/productmasterlist.component';
import { AddproductmasterComponent } from './module/productmaster/addproductmaster/addproductmaster.component';
import { AddbrandmasterComponent } from './module/brandmaster/addbrandmaster/addbrandmaster.component';
import { BrandmasterlistComponent } from './module/brandmaster/brandmasterlist/brandmasterlist.component';
import { AddfleetcardmasterComponent } from './module/fleetcardmaster/addfleetcardmaster/addfleetcardmaster.component';
import { FleetcardmasterlistComponent } from './module/fleetcardmaster/fleetcardmasterlist/fleetcardmasterlist.component';
import { TyrepositionmasterlistComponent } from './module/tyrepositionmaster/tyrepositionmasterlist/tyrepositionmasterlist.component';
import { AddtyrepositionmasterComponent } from './module/tyrepositionmaster/addtyrepositionmaster/addtyrepositionmaster.component';
import { DocrenewalmasterlistComponent } from './module/docrenewalmaster/docrenewalmasterlist/docrenewalmasterlist.component';
import { AdddocrenewalmasterComponent } from './module/docrenewalmaster/adddocrenewalmaster/adddocrenewalmaster.component';
import { RatetypeslistComponent } from './module/ratetypes/ratetypeslist/ratetypeslist.component';
import { AddratetypesComponent } from './module/ratetypes/addratetypes/addratetypes.component';
import { AddroletypeComponent } from './module/roletype/addroletype/addroletype.component';
import { RoletypelistComponent } from './module/roletype/roletypelist/roletypelist.component';
import { AddhrmasterComponent } from './module/hrmaster/addhrmaster/addhrmaster.component';
import { HrmasterlistComponent } from './module/hrmaster/hrmasterlist/hrmasterlist.component';
import { OpbrsentrylistComponent } from './module/opbrsentry/opbrsentrylist/opbrsentrylist.component';
import { AddbrsentryComponent } from './module/opbrsentry/addbrsentry/addbrsentry.component';
import { AddlrbillseriesComponent } from './module/lrbillseries/addlrbillseries/addlrbillseries.component';
import { LrbillserieslistComponent } from './module/lrbillseries/lrbillserieslist/lrbillserieslist.component';
import { AddvehicletypemasterComponent} from './module/vehicletypemaster/addvehicletypemaster/addvehicletypemaster.component';
import { VehicletypemasterlistComponent } from './module/vehicletypemaster/vehicletypemasterlist/vehicletypemasterlist.component';
import { ConsignmentlistComponent } from './module/consignment/consignmentlist/consignmentlist.component';
import { ConsignmentaddComponent } from './module/consignment/consignmentadd/consignmentadd.component';
import { BranchmasterlistComponent } from './module/branchmaster/branchmasterlist/branchmasterlist.component';
import { AddbranchmasterComponent } from './module/branchmaster/addbranchmaster/addbranchmaster.component';
import { VehiclemasterlistComponent } from './module/vehiclemaster/vehiclemasterlist/vehiclemasterlist.component';
import { VehiclemasteraddComponent } from './module/vehiclemaster/vehiclemasteradd/vehiclemasteradd.component';
import { DrivermasterlistComponent } from './module/drivermaster/drivermasterlist/drivermasterlist.component';
import { DrivermasteraddComponent } from './module/drivermaster/drivermasteradd/drivermasteradd.component';
import { TrippaymentslistComponent } from './module/trippayments/trippaymentslist/trippaymentslist.component';
import { AddtrippaymentsComponent } from './module/trippayments/addtrippayments/addtrippayments.component';
import { GstpurchaselistComponent } from './module/gstpurchase/gstpurchaselist/gstpurchaselist.component';
import { GstpurchaseaddComponent } from './module/gstpurchase/gstpurchaseadd/gstpurchaseadd.component';
import { DocrenewalentrylistComponent } from './module/docrenewalentry/docrenewalentrylist/docrenewalentrylist.component';
import { AdddocrenewalentryComponent } from './module/docrenewalentry/adddocrenewalentry/adddocrenewalentry.component';
import { CashreceiptentrylistComponent } from './module/cashreceiptentry/cashreceiptentrylist/cashreceiptentrylist.component';
import { AddcashreceiptentryComponent } from './module/cashreceiptentry/addcashreceiptentry/addcashreceiptentry.component';
import { BankreceiptentrylistComponent } from './module/bankreceiptentry/bankreceiptentrylist/bankreceiptentrylist.component';
import { AddbankreceiptentryComponent } from './module/bankreceiptentry/addbankreceiptentry/addbankreceiptentry.component';
import { IntermediatescreenComponent } from './module/intermediatescreen/intermediatescreen.component';
import { TripsheetlistComponent } from './module/tripsheet/tripsheetlist/tripsheetlist.component';
import { TripsheetaddComponent } from './module/tripsheet/tripsheetadd/tripsheetadd.component';
import { DistancemasterfreightlistComponent } from './module/distancemasterfreight/distancemasterfreightlist/distancemasterfreightlist.component';
import { DistancemasterfreightaddComponent } from './module/distancemasterfreight/distancemasterfreightadd/distancemasterfreightadd.component';
import { DistancemastertriplistComponent } from './module/distancemastertrip/distancemastertriplist/distancemastertriplist.component';
import { DistancemastertripaddComponent } from './module/distancemastertrip/distancemastertripadd/distancemastertripadd.component';
import { BankcashcontralistComponent } from './module/bankcashcontra/bankcashcontralist/bankcashcontralist.component';
import { AddbankcashcontraComponent } from './module/bankcashcontra/addbankcashcontra/addbankcashcontra.component';
import { JournalentrylistComponent } from './module/journalentry/journalentrylist/journalentrylist.component';
import { AddjournalentryComponent } from './module/journalentry/addjournalentry/addjournalentry.component';
import { DieselstatementaddComponent } from './module/dieselstatement/dieselstatementadd/dieselstatementadd.component';
import { DieselstatementlistComponent } from './module/dieselstatement/dieselstatementlist/dieselstatementlist.component';
import { DriversalarystatementaddComponent } from './module/driversalarystatement/driversalarystatementadd/driversalarystatementadd.component';
import { DriversalarystatementlistComponent } from './module/driversalarystatement/driversalarystatementlist/driversalarystatementlist.component';
import { FingrouplistComponent } from './module/fingroup/fingrouplist/fingrouplist.component';
import { FingroupaddComponent } from './module/fingroup/fingroupadd/fingroupadd.component';
import { FinaccountsmasterlistComponent } from './module/finaccountsmaster/finaccountsmasterlist/finaccountsmasterlist.component';
import { FinaccountsmasteraddComponent } from './module/finaccountsmaster/finaccountsmasteradd/finaccountsmasteradd.component';
import { FinopenbalancelistComponent } from './module/finopenbalance/finopenbalancelist/finopenbalancelist.component';
import { FinopenbalanceaddComponent } from './module/finopenbalance/finopenbalanceadd/finopenbalanceadd.component';
import { BankreconcilationComponent } from './module/bankreconcilation/bankreconcilation.component';
import { DistancefreighteditComponent } from './module/distancemasterfreight/distancefreightedit/distancefreightedit.component';
import { DistancetripeditComponent } from './module/distancemastertrip/distancetripedit/distancetripedit.component';
import { EwaybillextensionlistComponent } from './module/ewaybillextension/ewaybillextensionlist/ewaybillextensionlist.component';
import { EwaybillextensionaddComponent } from './module/ewaybillextension/ewaybillextensionadd/ewaybillextensionadd.component';
import { ChangepasswordComponent } from './module/password/changepassword/changepassword.component';
import { RoleprivilegesComponent } from './module/roleprivileges/roleprivileges.component';
import { PtslabmasterlistComponent } from './module/ptslabmaster/ptslabmasterlist/ptslabmasterlist.component';
import { AddptslabmasterComponent } from './module/ptslabmaster/addptslabmaster/addptslabmaster.component';
import { ExptruckarrivalreportComponent } from './module/exptruckarrivalreport/exptruckarrivalreport.component';
import { CashbookreportComponent } from './module/cashbookreport/cashbookreport.component';
import { DocrenewalrptComponent } from './module/docrenewalrpt/docrenewalrpt.component';
import { TripstatusrptComponent } from './module/tripstatusrpt/tripstatusrpt.component';
import { DriverlicrptComponent } from './module/driverlicrpt/driverlicrpt.component';
import { TrippaymentsrptComponent } from './module/trippaymentsrpt/trippaymentsrpt.component';
import { DistancemasterfrtrptComponent } from './module/distancemasterfrtrpt/distancemasterfrtrpt.component';
import { DistancemastertriprptComponent } from './module/distancemastertriprpt/distancemastertriprpt.component';
import { EmpmasterlistComponent } from './module/empmaster/empmasterlist/empmasterlist.component';
import { EmpmasteraddComponent } from './module/empmaster/empmasteradd/empmasteradd.component';
import { EmpsalarylistComponent } from './module/empsalary/empsalarylist/empsalarylist.component';
import { EmpsalaryaddComponent } from './module/empsalary/empsalaryadd/empsalaryadd.component';
import { EmploanlistComponent } from './module/emploan/emploanlist/emploanlist.component';
import { EmploanaddComponent } from './module/emploan/emploanadd/emploanadd.component';
import { EmploanrepaylistComponent } from './module/emploanrepay/emploanrepaylist/emploanrepaylist.component';
import { EmploanrepayaddComponent } from './module/emploanrepay/emploanrepayadd/emploanrepayadd.component';
import { ChangebranchComponent } from './module/branch/changebranch/changebranch.component';
import { HappaystatementlistComponent } from './module/happaystatement/happaystatementlist/happaystatementlist.component';
import { HappaystatementaddComponent } from './module/happaystatement/happaystatementadd/happaystatementadd.component';
import { EmppaygenerationlistComponent } from './module/emppaygeneration/emppaygenerationlist/emppaygenerationlist.component';
import { EmpsalcalculationlistComponent } from './module/empsalcalculation/empsalcalculationlist/empsalcalculationlist.component';
import { EmpsalcalculationaddComponent } from './module/empsalcalculation/empsalcalculationadd/empsalcalculationadd.component';
import { EmppaysheetrptComponent } from './module/emppaysheetrpt/emppaysheetrpt.component';
import { CustwizardaddComponent } from './module/custwizard/custwizardadd/custwizardadd.component';
import { DailyloadingrptComponent } from './module/dailyloadingrpt/dailyloadingrpt.component';
import { LedgerrptComponent } from './module/ledgerrpt/ledgerrpt.component';
import { BankbookrptComponent } from './module/bankbookrpt/bankbookrpt.component';
import { ConsolidatedopenbalComponent } from './module/consolidatedopenbal/consolidatedopenbal.component';
import { EwaybillexprptComponent } from './module/ewaybillexprpt/ewaybillexprpt.component';
import { DrpmasterlistComponent } from './module/dprmaster/dprmasterlist/dprmasterlist.component';
import { DrpmasteraddComponent } from './module/dprmaster/dprmasteradd/dprmasteradd.component';
import { TruckmasterlistComponent } from './module/truckmaster/truckmasterlist/truckmasterlist.component';
import { AddtruckmasterComponent } from './module/truckmaster/addtruckmaster/addtruckmaster.component';
import { DprvehiplacedlistComponent } from './module/dprvehiplaced/dprvehiplacedlist/dprvehiplacedlist.component';
import { DprvehiplacedaddComponent } from './module/dprvehiplaced/dprvehiplacedadd/dprvehiplacedadd.component';
import { DprvehiplacededitComponent } from './module/dprvehiplaced/dprvehiplacededit/dprvehiplacededit.component';
import { GeneratetempgclistComponent } from './module/generatetempgc/generatetempgclist/generatetempgclist.component';
import { GeneratetempgcaddComponent } from './module/generatetempgc/generatetempgcadd/generatetempgcadd.component';
import { ClassificationmasterlistComponent } from './module/classificationmaster/classificationmasterlist/classificationmasterlist.component';
import { ClassificationmasteraddComponent } from './module/classificationmaster/classificationmasteradd/classificationmasteradd.component';
import { BillsmasterlistComponent } from './module/billsmaster/billsmasterlist/billsmasterlist.component';
import { BillsmasteraddComponent } from './module/billsmaster/billsmasteradd/billsmasteradd.component';
import { FleetBillsmasterlistComponent } from './module/fleetbillsmaster/fleetbillsmasterlist/fleetbillsmasterlist.component';
import { FleetBillsmasteraddComponent } from './module/fleetbillsmaster/fleetbillsmasteradd/fleetbillsmasteradd.component';
import { AddtransportmasterComponent } from './module/transportmaster/addtransportmaster/addtransportmaster.component';
import { TransportmasterlistComponent } from './module/transportmaster/transportmasterlist/transportmasterlist.component';
import { ChallanmasterlistComponent } from './module/challanmaster/challanmasterlist/challanmasterlist.component';
import { ChallanmasteraddComponent } from './module/challanmaster/challanmasteradd/challanmasteradd.component';
import { DeliveryackpodlistComponent } from './module/deliveryackpod/deliveryackpodlist/deliveryackpodlist.component';
import { DeliveryackpodaddComponent } from './module/deliveryackpod/deliveryackpodadd/deliveryackpodadd.component';
import { AdddocumentallottmentComponent } from './module/documentallotment/adddocumentallottment/adddocumentallottment.component';
import { Documentallottmentlistcomponent } from './module/documentallotment/documentallottmentlist/documentallottmentlist.component';
import { BilltypeaddComponent } from './module/billtypemaster/billtypeadd/billtypeadd.component';
import { BilltypelistComponent } from './module/billtypemaster/billtypelist/billtypelist.component';
import { ConsignmentupdateComponent } from './module/consignment/consignmentupdate/consignmentupdate.component';
import { LorryhirepmtlistComponent } from './module/lorryhirepmt/lorryhirepmtlist/lorryhirepmtlist.component';
import { LorryhirepmtaddComponent } from './module/lorryhirepmt/lorryhirepmtadd/lorryhirepmtadd.component';
import { LorryhirepmtreqaddComponent } from './module/lorryhirepmtreq/lorryhirepmtreqadd/lorryhirepmtreqadd.component';
import { LorryhirepmtreqlistComponent } from './module/lorryhirepmtreq/lorryhirepmtreqlist/lorryhirepmtreqlist.component';
import { LorryhirepmtaprvlistComponent } from './module/lorryhirepmtaprv/lorryhirepmtaprvlist/lorryhirepmtaprvlist.component';
import { LorryhirepmtaprvaddComponent } from './module/lorryhirepmtaprv/lorryhirepmtaprvadd/lorryhirepmtaprvadd.component';
import { SpareslubesmasteraddComponent } from './module/spareslubesmaster/spareslubesmasteradd/spareslubesmasteradd.component';
import { SpareslubesmasterlistComponent } from './module/spareslubesmaster/spareslubesmasterlist/spareslubesmasterlist.component';
import { TyremodeladdComponent } from './module/tyremodelmaster/tyremodeladd/tyremodeladd.component';
import { TyremodellistComponent } from './module/tyremodelmaster/tyremodellist/tyremodellist.component';
import { MaintanencemasteraddComponent } from './module/maintanencemaster/maintanencemasteradd/maintanencemasteradd.component';
import { MaintanencemasterlistComponent } from './module/maintanencemaster/maintanencemasterlist/maintanencemasterlist.component';
import { TyrepurchasemasteraddComponent } from './module/tyrepurchasemaster/tyrepurchasemasteradd/tyrepurchasemasteradd.component';
import { TyrepurchasemasterlistComponent } from './module/tyrepurchasemaster/tyrepurchasemasterlist/tyrepurchasemasterlist.component';
import { VehicleinstschedulelistComponent } from './module/vehicleinstschedule/vehicleinstschedulelist/vehicleinstschedulelist.component';
import { VehicleinstscheduleaddComponent } from './module/vehicleinstschedule/vehicleinstscheduleadd/vehicleinstscheduleadd.component';
import { BalanacerptComponent } from './module/balanacerpt/balanacerpt.component';
import { CompanyinfoaddComponent } from './module/companyinfo/companyinfoadd/companyinfoadd.component';
import { MraddComponent } from './module/moneyreceipt/mradd/mradd.component';
import { MrlistComponent } from './module/moneyreceipt/mrlist/mrlist.component';
import { VehicleinstpmtaddComponent } from './module/vehicleinstpmt/vehicleinstpmtadd/vehicleinstpmtadd.component';
import { VehicleinstpmtlistComponent } from './module/vehicleinstpmt/vehicleinstpmtlist/vehicleinstpmtlist.component';
import { TyreativatelistComponent } from './module/tyreactivate/tyreativatelist/tyreativatelist.component';
import { TyreativateaddComponent } from './module/tyreactivate/tyreativateadd/tyreativateadd.component';
import { TyredeativatelistComponent } from './module/tyredeactivate/tyredeativatelist/tyredeativatelist.component';
import { TyredeativateaddComponent } from './module/tyredeactivate/tyredeativateadd/tyredeativateadd.component';
import { TyreregroupissuelistComponent } from './module/tyreregroupissue/tyreregroupissuelist/tyreregroupissuelist.component';
import { TyreregroupissueaddComponent } from './module/tyreregroupissue/tyreregroupissueadd/tyreregroupissueadd.component';
import { TyreregrouprecdlistComponent } from './module/tyreregrouprecd/tyreregrouprecdlist/tyreregrouprecdlist.component';
import { TyreregrouprecdaddComponent } from './module/tyreregrouprecd/tyreregrouprecdadd/tyreregrouprecdadd.component';
import { FleetloadentryaddComponent } from './module/fleetloadentry/fleetloadentryadd/fleetloadentryadd.component';
import { FleetloadentrylistComponent } from './module/fleetloadentry/fleetloadentrylist/fleetloadentrylist.component';
import { DieselstmtlistComponent } from './module/dieselstmt/dieselstmtlist/dieselstmtlist.component';
import { DieselstmtaddComponent } from './module/dieselstmt/dieselstmtadd/dieselstmtadd.component';
import { TyresaleslistComponent } from './module/tyresales/tyresaleslist/tyresaleslist.component';
import { TyresalesaddComponent } from './module/tyresales/tyresalesadd/tyresalesadd.component';
import { LhpmslabmasteraddComponent } from './module/lhpmslabmaster/lhpmslabmasteradd/lhpmslabmasteradd.component';
import { LhpmslabmasterlistComponent } from './module/lhpmslabmaster/lhpmslabmasterlist/lhpmslabmasterlist.component';
import { FinaccountmastergstComponent } from './module/finaccountmastergst/finaccountmastergst.component';
import { TripexptypemasteraddComponent } from './module/tripexptypemaster/tripexptypemasteradd/tripexptypemasteradd.component';
import { TripexptypemasterlistComponent } from './module/tripexptypemaster/tripexptypemasterlist/tripexptypemasterlist.component';
import { BookingregisterComponent } from './module/bookingregister/bookingregister.component';
import { LrwithoutchallanrptComponent } from './module/lrwithoutchallanrpt/lrwithoutchallanrpt.component';
import { CnenquiryComponent } from './module/cnenquiry/cnenquiry.component';
import { SparespurchasemasteraddComponent } from './module/sparespurchasemaster/sparespurchasemasteradd/sparespurchasemasteradd.component';
import { SparespurchasemasterlistComponent } from './module/sparespurchasemaster/sparespurchasemasterlist/sparespurchasemasterlist.component';
import { UnbilledrptComponent } from './module/unbilledrpt/unbilledrpt.component';
import { TyrepurchaserptComponent } from './module/tyrepurchaserpt/tyrepurchaserpt.component';
import { TyrestockrptComponent } from './module/tyrestockrpt/tyrestockrpt.component';
import { TyrehistoryrptComponent } from './module/tyrehistoryrpt/tyrehistoryrpt.component';
import { TyreactiverptComponent } from './module/tyreactiverpt/tyreactiverpt.component';
import { TyreactivatedrptComponent } from './module/tyreactivatedrpt/tyreactivatedrpt.component';
import { TyredeactivatedrptComponent } from './module/tyredeactivatedrpt/tyredeactivatedrpt.component';
import { TyreregroupissrptComponent } from './module/tyreregroupissrpt/tyreregroupissrpt.component';
import { TyreregrouprcvdrptComponent } from './module/tyreregrouprcvdrpt/tyreregrouprcvdrpt.component';
import { GeneratetempgceditComponent } from './module/generatetempgc/generatetempgcedit/generatetempgcedit.component';
import { VehiclerepmaintaddComponent } from './module/vehiclerepmaint/vehiclerepmaintadd/vehiclerepmaintadd.component';
import { VehiclerepmaintlistComponent } from './module/vehiclerepmaint/vehiclerepmaintlist/vehiclerepmaintlist.component';
import { VehicleadvbalreceiptaddComponent } from './module/vehicleadvreceipt/vehicleadvbalreceiptadd/vehicleadvbalreceiptadd.component';
import { VehicleadvbalreceiptlistComponent } from './module/vehicleadvreceipt/vehicleadvbalreceiptlist/vehicleadvbalreceiptlist.component';
import { ChallanregisterrptComponent } from './module/challanregisterrpt/challanregisterrpt.component';
import { SparespurchaserptComponent } from './module/sparespurchaserpt/sparespurchaserpt.component';
import { LhpayablestatusrptComponent } from './module/lhpayablestatusrpt/lhpayablestatusrpt.component';
import { VehiclerepairsrptComponent } from './module/vehiclerepairsrpt/vehiclerepairsrpt.component';
import { BillregisterrptComponent } from './module/billregisterrpt/billregisterrpt.component';
import { MrregisterrptComponent } from './module/mrregisterrpt/mrregisterrpt.component';
import { LhpmvariancerptComponent } from './module/lhpmvariancerpt/lhpmvariancerpt.component';
import { GstregisterrptComponent } from './module/gstregisterrpt/gstregisterrpt.component';
import { BenificiarymasteraddComponent } from './module/benificiarymaster/benificiarymasteradd/benificiarymasteradd.component';
import { BenificiarymasterlistComponent } from './module/benificiarymaster/benificiarymasterlist/benificiarymasterlist.component';
import { CnorcneemasterlistComponent } from './module/cnorcneemaster/cnorcneemasterlist/cnorcneemasterlist.component';
import { CnorcneemasteraddComponent } from './module/cnorcneemaster/cnorcneemasteradd/cnorcneemasteradd.component';
import { DieselstmtrptComponent } from './module/dieselstmtrpt/dieselstmtrpt.component';
import { ExpensebudgetsaddComponent } from './module/expensebudgetsadd/expensebudgetsadd.component';
import { CnorcneegstaddComponent } from './module/cnorcneegst/cnorcneegstadd/cnorcneegstadd.component';
import { CnorcneegstlistComponent } from './module/cnorcneegst/cnorcneegstlist/cnorcneegstlist.component';
import { MonthlystatementrptComponent } from './module/monthlystatementrpt/monthlystatementrpt.component';
import { PartygroupmasterlistComponent } from './module/partygroup/partygroupmasterlist/partygroupmasterlist.component';
import { PartygroupmasteraddComponent } from './module/partygroup/partygroupmasteradd/partygroupmasteradd.component';
import { VehiclefrtoutstandingrptComponent } from './module/vehiclefrtoutstandingrpt/vehiclefrtoutstandingrpt.component';
import { LhextrapmtreconrptComponent } from './module/lhextrapmtreconrpt/lhextrapmtreconrpt.component';
import { SubledgermasteraddComponent } from './module/subledgermaster/subledgermasteradd/subledgermasteradd.component';
import { SubledgermasterlistComponent } from './module/subledgermaster/subledgermasterlist/subledgermasterlist.component';
import { BillsuppliaddComponent } from './module/billsuppli/billsuppliadd/billsuppliadd.component';
import { BillsupplilistComponent } from './module/billsuppli/billsupplilist/billsupplilist.component';
import { BillsubmitmasteraddComponent } from './module/billsubmitmaster/billsubmitmasteradd/billsubmitmasteradd.component';
import { BillsubmitmasterlistComponent } from './module/billsubmitmaster/billsubmitmasterlist/billsubmitmasterlist.component';
import { AdditionalcostrecmasteraddComponent } from './module/additionalcostrec/additionalcostrecmasteradd/additionalcostrecmasteradd.component';
import { AdditionalcostrecmasterlistComponent } from './module/additionalcostrec/additionalcostrecmasterlist/additionalcostrecmasterlist.component';
import { BilloutstandingrptComponent } from './module/billoutstandingrpt/billoutstandingrpt.component';
import { TripoutstandingrptComponent } from './module/tripoutstandingrpt/tripoutstandingrpt.component';
import { LrcostingrptComponent } from './module/lrcostingrpt/lrcostingrpt.component';
import { TripsummaryrptComponent } from './module/tripsummaryrpt/tripsummaryrpt.component';
import { OnaccountmrstatusrptComponent } from './module/onaccountmrstatusrpt/onaccountmrstatusrpt.component';
import { AddcostrecorveryrptComponent } from './module/addcostrecorveryrpt/addcostrecorveryrpt.component';
import { FasttagaddComponent } from './module/fasttag/fasttagadd/fasttagadd.component';
import { FasttaglistComponent } from './module/fasttag/fasttaglist/fasttaglist.component';
import { AddcostrecentrylistComponent } from './module/addcostrecentry/addcostrecentrylist/addcostrecentrylist.component';
import { AddcostrecentryaddComponent } from './module/addcostrecentry/addcostrecentryadd/addcostrecentryadd.component';
import { TripenroutebycompanyaddComponent } from './module/tripenroutebycompany/tripenroutebycompanyadd/tripenroutebycompanyadd.component';
import { TripenroutebycompanylistComponent } from './module/tripenroutebycompany/tripenroutebycompanylist/tripenroutebycompanylist.component';
import { BusinesssummrptComponent } from './module/businesssummrpt/businesssummrpt.component';
import { ChallanenquiryComponent } from './module/challanenquiry/challanenquiry.component';
import { MrenquiryComponent } from './module/mrenquiry/mrenquiry.component';
import { BillenquiryComponent } from './module/billenquiry/billenquiry.component';
import { ChallanreleaseaddComponent } from './module/challanrelease/challanreleaseadd/challanreleaseadd.component';
import { ChallanreleaselistComponent } from './module/challanrelease/challanreleaselist/challanreleaselist.component';
import { FastagdslrechargeentryaddComponent } from './module/fastagdslrechargeentry/fastagdslrechargeentryadd/fastagdslrechargeentryadd.component';
import { FastagdslrechargeentrylistComponent } from './module/fastagdslrechargeentry/fastagdslrechargeentrylist/fastagdslrechargeentrylist.component';
import { TripmasteraddComponent } from './module/tripmaster/tripmasteradd/tripmasteradd.component';
import { TripmasterlistComponent } from './module/tripmaster/tripmasterlist/tripmasterlist.component';
import { SparesstockrptComponent } from './module/sparesstockrpt/sparesstockrpt.component';
import { SpareshistoryrptComponent } from './module/spareshistoryrpt/spareshistoryrpt.component';
import { PanwisetdsrateaddComponent } from './module/panwisetdsrate/panwisetdsrateadd/panwisetdsrateadd.component';
import { PanwisetdsratelistComponent } from './module/panwisetdsrate/panwisetdsratelist/panwisetdsratelist.component';
import { OutstandinganalysisrptComponent } from './module/outstandinganalysisrpt/outstandinganalysisrpt.component';
import { PendingdelvackrptComponent } from './module/pendingdelvackrpt/pendingdelvackrpt.component';
import { DprdashboardComponent } from './module/dprdashboard/dprdashboard.component';
import { VehiclesummmonthlyrptComponent } from './module/vehiclesummmonthlyrpt/vehiclesummmonthlyrpt.component';
import { BenbanklistComponent } from './module/benbanklist/benbanklist/benbanklist.component';
import { BenbanklistaddComponent } from './module/benbanklist/benbanklistadd/benbanklistadd.component';
import { EwaybillextensionbulkComponent } from './module/ewaybillextensionbulk/ewaybillextensionbulk.component';
import { LhpaymentsummrptComponent } from './module/lhpaymentsummrpt/lhpaymentsummrpt.component';
import { DoentrylistComponent } from './module/doentry/doentrylist/doentrylist.component';
import { DoentryaddComponent } from './module/doentry/doentryadd/doentryadd.component';
import { DovehiplacedlistComponent } from './module/dovehiplaced/dovehiplacedlist/dovehiplacedlist.component';
import { DovehiplacedaddComponent } from './module/dovehiplaced/dovehiplacedadd/dovehiplacedadd.component';
import { DovehiplacededitComponent } from './module/dovehiplaced/dovehiplacededit/dovehiplacededit.component';
import { VehicleadvbalrptComponent } from './module/vehicleadvbalrpt/vehicleadvbalrpt.component';
import { DetentionrptComponent } from './module/detentionrpt/detentionrpt.component';
import { DeductionrptComponent } from './module/deductionrpt/deductionrpt.component';
import { MissingdocrptComponent } from './module/missingdocrpt/missingdocrpt.component';
import { DashboardnccComponent } from './module/dashboardncc/dashboardncc.component';
import { GstpctvalueslistComponent } from './module/gstpctvalues/gstpctvalueslist/gstpctvalueslist.component';
import { GstpctvaluesaddComponent } from './module/gstpctvalues/gstpctvaluesadd/gstpctvaluesadd.component';
import { DovehicleinlistComponent } from './module/dovehiclein/dovehicleinlist/dovehicleinlist.component';
import { DovehicleinaddComponent } from './module/dovehiclein/dovehicleinadd/dovehicleinadd.component';
import { DovehicleineditComponent } from './module/dovehiclein/dovehicleinedit/dovehicleinedit.component';
import { RatesmasternewaddComponent } from './module/ratesmasternew/ratesmasternewadd/ratesmasternewadd.component';
import { RatesmasternewlistComponent } from './module/ratesmasternew/ratesmasternewlist/ratesmasternewlist.component';
import { ChcosttypesaddComponent } from './module/chcosttypes/chcosttypesadd/chcosttypesadd.component';
import { ChcosttypeslistComponent } from './module/chcosttypes/chcosttypeslist/chcosttypeslist.component';
import { DotempgclistComponent } from './module/dotempgc/dotempgclist/dotempgclist.component';
import { DotempgcaddComponent } from './module/dotempgc/dotempgcadd/dotempgcadd.component';
import { DotempgceditComponent } from './module/dotempgc/dotempgcedit/dotempgcedit.component';
import { DocallotmentllplistComponent } from './module/docallotmentllp/docallotmentllplist/docallotmentllplist.component';
import { DocallotmentllpaddComponent } from './module/docallotmentllp/docallotmentllpadd/docallotmentllpadd.component';
import { ConsignmentllplistComponent } from './module/consignmentllp/consignmentllplist/consignmentllplist.component';
import { ConsignmentllpaddComponent } from './module/consignmentllp/consignmentllpadd/consignmentllpadd.component';
import { ConsignmentllpupdateComponent } from './module/consignmentllp/consignmentllpupdate/consignmentllpupdate.component';
import { FreightgstmasteraddComponent } from './module/freightgstmaster/freightgstmasteradd/freightgstmasteradd.component';
import { FreightgstmasterlistComponent } from './module/freightgstmaster/freightgstmasterlist/freightgstmasterlist.component';
import { CciinvoicemstaddComponent } from './module/cciinvoice/cciinvoicemstadd/cciinvoicemstadd.component';
import { CciinvoicemstlistComponent } from './module/cciinvoice/cciinvoicemstlist/cciinvoicemstlist.component';
import { ChallanmasterllpaddComponent } from './module/challanmasterllp/challanmasterllpadd/challanmasterllpadd.component';
import { ChallanmasterlistllpComponent } from './module/challanmasterllp/challanmasterlistllp/challanmasterlistllp.component';
import { BillsmasterlistllpComponent } from './module/billsmasterllp/billsmasterlistllp/billsmasterlistllp.component';
import { BillsmasteraddllpComponent } from './module/billsmasterllp/billsmasteraddllp/billsmasteraddllp.component';
import { BillsuppliaddllpComponent } from './module/billsupplillp/billsuppliaddllp/billsuppliaddllp.component';
import { BillsupplilistllpComponent } from './module/billsupplillp/billsupplilistllp/billsupplilistllp.component';
import { DeliverydisputeentryaddComponent } from './module/deliverydisputeentry/deliverydisputeentryadd/deliverydisputeentryadd.component';
import { DeliverydisputeentrylistComponent } from './module/deliverydisputeentry/deliverydisputeentrylist/deliverydisputeentrylist.component';
import { VehicleengagementrptComponent } from './module/vehicleengagementrpt/vehicleengagementrpt.component';
import { BranchcustomermstaddComponent } from './module/branchcustomertarget/branchcustomermstadd/branchcustomermstadd.component';
import { BranchcustomertarmstlistComponent } from './module/branchcustomertarget/branchcustomertarmstlist/branchcustomertarmstlist.component';
import { AdminmastergroupaddComponent } from './module/admingroupmaster/adminmastergroupadd/adminmastergroupadd.component';
import { AdminmastergrouplistComponent } from './module/admingroupmaster/adminmastergrouplist/adminmastergrouplist.component';
import { BillprintllpComponent } from './module/billprintllp/billprintllp.component';
import { BillgstrptComponent } from './module/billgstrpt/billgstrpt.component';
import { TrippaymentsllpaddComponent } from './module/trippaymentsllp/trippaymentsllpadd/trippaymentsllpadd.component';
import { TrippaymentsllplistComponent } from './module/trippaymentsllp/trippaymentsllplist/trippaymentsllplist.component';
import { VehicleinstpmtllpaddComponent } from './module/vehicleinstpmtllp/vehicleinstpmtllpadd/vehicleinstpmtllpadd.component';
import { VehicleinstpmtllplistComponent } from './module/vehicleinstpmtllp/vehicleinstpmtllplist/vehicleinstpmtllplist.component';
import { ChallansupplilistComponent } from './module/challansuppli/challansupplilist/challansupplilist.component';
import { ChallansuppliaddComponent } from './module/challansuppli/challansuppliadd/challansuppliadd.component';
import { BrokeradvancepmtaddComponent } from './module/brokeradvancepmt/brokeradvancepmtadd/brokeradvancepmtadd.component';
import { BrokeradvancepmtlistComponent } from './module/brokeradvancepmt/brokeradvancepmtlist/brokeradvancepmtlist.component';
import { CashbookrptComponent } from './module/cashbookrpt/cashbookrpt.component';
import { PartymislocationsaddComponent } from './module/partymislocations/partymislocationsadd/partymislocationsadd.component';
import { PartymislocationlistComponent } from './module/partymislocations/partymislocationlist/partymislocationlist.component';
import { LedgerreportComponent } from './module/ledgerreport/ledgerreport.component';
import { DeliverydisputerptComponent } from './module/deliverydisputerpt/deliverydisputerpt.component';
import { PartymisrptComponent } from './module/partymisrpt/partymisrpt.component';
import { BillinterestlossrptComponent } from './module/billinterestlossrpt/billinterestlossrpt.component';
import { BrokerledgerprtComponent } from './module/brokerledgerprt/brokerledgerprt.component';
import { OpeningbalupdateComponent } from './module/openingbalupdate/openingbalupdate/openingbalupdate.component';
import { DirectpmtdownloadComponent } from './module/directpmt/directpmtdownload/directpmtdownload.component';
import { DirectpmtupdateComponent } from './module/directpmt/directpmtupdate/directpmtupdate.component';
import { UnbilledprovisionmstaddComponent } from './module/unbilledprovisionmst/unbilledprovisionmstadd/unbilledprovisionmstadd.component';
import { UnbilledprovisionmstlistComponent } from './module/unbilledprovisionmst/unbilledprovisionmstlist/unbilledprovisionmstlist.component';
import { MultipleledgerreportComponent } from './module/multipleledgerreport/multipleledgerreport.component';
import { AnnexurereportComponent } from './module/annexurereport/annexurereport.component';
import { LorryhirepmtllpaddComponent } from './module/lorryhiremptllp/lorryhirepmtllpadd/lorryhirepmtllpadd.component';
import { LorryhirepmtllplistComponent } from './module/lorryhiremptllp/lorryhirepmtllplist/lorryhirepmtllplist.component';
import { VehicleadvreceiptllpaddComponent } from './module/vehicleadvreceiptllp/vehicleadvreceiptllpadd/vehicleadvreceiptllpadd.component';
import { VehicleadvreceiptllplistComponent } from './module/vehicleadvreceiptllp/vehicleadvreceiptllplist/vehicleadvreceiptllplist.component';
import { ChallansuppliaddllpComponent } from './module/challansupplillp/challansuppliaddllp/challansuppliaddllp.component';
import { ChallansupplilistllpComponent } from './module/challansupplillp/challansupplilistllp/challansupplilistllp.component';
import { TripoutstandingrptbrplComponent } from './module/tripoutstandingrptbrpl/tripoutstandingrptbrpl.component';
import { ChallantdsstmtrptComponent } from './module/challantdsstmtrpt/challantdsstmtrpt.component';
import { DashboardbrplComponent } from './module/dashboardbrpl/dashboardbrpl.component';
import { VendorpmtlistComponent } from './module/vendorpmt/vendorpmtlist/vendorpmtlist.component';
import { VendorpmtaddComponent } from './module/vendorpmt/vendorpmtadd/vendorpmtadd.component';
import { DriversalaryentryaddComponent } from './module/driversalaryentry/driversalaryentryadd/driversalaryentryadd.component';
import { DriversalaryentrylistComponent } from './module/driversalaryentry/driversalaryentrylist/driversalaryentrylist.component';
import { TripmasterllplistComponent } from './module/tripmasterllp/tripmasterllplist/tripmasterllplist.component';
import { TripmasterllpaddComponent } from './module/tripmasterllp/tripmasterllpadd/tripmasterllpadd.component';
import { TripmarginsummaryrptComponent } from './module/tripmarginsummaryrpt/tripmarginsummaryrpt.component';
import { VehicleprofitlossstatementrptComponent } from './module/vehicleprofitlossstatementrpt/vehicleprofitlossstatementrpt.component';
import { FleetgroupmasteraddComponent } from './module/fleetgroupmaster/fleetgroupmasteradd/fleetgroupmasteradd.component';
import { FleetgroupmasterlistComponent } from './module/fleetgroupmaster/fleetgroupmasterlist/fleetgroupmasterlist.component';
import { VehiclemfrmasteraddComponent } from './module/vehiclemfrmaster/vehiclemfrmasteradd/vehiclemfrmasteradd.component';
import { VehiclemfrmasterlistComponent } from './module/vehiclemfrmaster/vehiclemfrmasterlist/vehiclemfrmasterlist.component';
import { VehiclefincompmasteraddComponent } from './module/vehiclefincompmaster/vehiclefincompmasteradd/vehiclefincompmasteradd.component';
import { VehiclefincompmasterlistComponent } from './module/vehiclefincompmaster/vehiclefincompmasterlist/vehiclefincompmasterlist.component';
import { FlttypegroupmstaddComponent } from './module/vehicleflttypegroupmst/flttypegroupmstadd/flttypegroupmstadd.component';
import { FlttypegroupmstlistComponent } from './module/vehicleflttypegroupmst/flttypegroupmstlist/flttypegroupmstlist.component';
import { CountofdocenteredrptComponent } from './module/countofdocenteredrpt/countofdocenteredrpt.component';
import { VehiclelasttransdaterptComponent } from './module/vehiclelasttransdate/vehiclelasttransdaterpt/vehiclelasttransdaterpt.component';
import { TripsheetgsafelistComponent } from './module/tripsheetgsafe/tripsheetgsafelist/tripsheetgsafelist.component';
import { TripsheetgsafeaddComponent } from './module/tripsheetgsafe/tripsheetgsafeadd/tripsheetgsafeadd.component';
import { PltransferComponent } from './module/pltransfer/pltransfer.component';
import { FleetgodownmasterlistComponent } from './module/fleetgodownmaster/fleetgodownmasterlist/fleetgodownmasterlist.component';
import { FleetgodownmasteraddComponent } from './module/fleetgodownmaster/fleetgodownmasteradd/fleetgodownmasteradd.component';
import { GodownstockentryComponent } from './module/godownstockentry/godownstockentry.component';
import { DashboardcustComponent } from './module/dashboardcust/dashboardcust.component';
import { TrippaymentsbrpladdComponent } from './module/trippaymentsbrpl/trippaymentsbrpladd/trippaymentsbrpladd.component';
import { TrippaymentsbrpllistComponent } from './module/trippaymentsbrpl/trippaymentsbrpllist/trippaymentsbrpllist.component';
import { DieselstmtbpcllistComponent } from './module/dieselstmtbpcl/dieselstmtbpcllist/dieselstmtbpcllist.component';
import { DieselstmtbpcladdComponent } from './module/dieselstmtbpcl/dieselstmtbpcladd/dieselstmtbpcladd.component';
import { CustomerprofitlossrptComponent } from './module/customerprofitlossrpt/customerprofitlossrpt.component';
import { CostpervehiclerptComponent } from './module/costpervehiclerpt/costpervehiclerpt.component';
import { BrsreportComponent } from './module/brsreport/brsreport.component';
import { MonthlyperformancerptComponent } from './module/monthlyperformancerpt/monthlyperformancerpt.component';
import { LegderdetaillistComponent } from './module/ledgerdetaillist/legderdetaillist.component';
import { CashbookdetailComponent } from './module/cashbookdetail/cashbookdetail.component';
import { BankbookdetailComponent } from './module/bankbookdetail/bankbookdetail.component';
import { TrailballistComponent } from './module/trailballist/trailballist.component';
import { BpclcardrechargereqlistComponent } from './module/bpclcardrechargereq/bpclcardrechargereqlist/bpclcardrechargereqlist.component';
import { BpclcardrechargereqaddComponent } from './module/bpclcardrechargereq/bpclcardrechargereqadd/bpclcardrechargereqadd.component';
import { BpclcardrechargeappComponent } from './module/bpclcardrechargeapp/bpclcardrechargeapp.component';
import { BpclcardreturnlistComponent } from './module/bpclcardreturn/bpclcardreturnlist/bpclcardreturnlist.component';
import { BpclcardreturnaddComponent } from './module/bpclcardreturn/bpclcardreturnadd/bpclcardreturnadd.component';
import { ConsignmentlocalfrtupdateComponent } from './module/consignmentllp/consignmentlocalfrtupdate/consignmentlocalfrtupdate.component';
import { CreditnoteentrylistComponent } from './module/creditnoteentry/creditnoteentrylist/creditnoteentrylist.component';
import { CreditnoteentryaddComponent } from './module/creditnoteentry/creditnoteentryadd/creditnoteentryadd.component';
import { DebitnoteaddComponent } from './module/debitnoteentry/debitnoteadd/debitnoteadd.component';
import { DebitnotelistComponent } from './module/debitnoteentry/debitnotelist/debitnotelist.component';
import { DocumentmasteraddComponent } from './module/documentmaster/documentmasteradd/documentmasteradd.component';
import { DocumentmasterlistComponent } from './module/documentmaster/documentmasterlist/documentmasterlist.component';
import { LrwisecostinglprptComponent } from './module/lrwisecostinglprpt/lrwisecostinglprpt.component';
import { BillprintgsrComponent } from './module/billprintgsr/billprintgsr.component';
import { GstsalesregisterComponent } from './module/gstsalesregister/gstsalesregister.component';
import { JournalrptComponent } from './module/journalrpt/journalrpt.component';
import { ConfigfiscalyearaddComponent } from './module/configfiscalyear/configfiscalyearadd/configfiscalyearadd.component';
import { ConfigfiscalyearlistComponent } from './module/configfiscalyear/configfiscalyearlist/configfiscalyearlist.component';
import { DocumentreindexComponent } from './module/documentreindex/documentreindex.component';
import { ReconciletrialbalancerptComponent } from './module/reconciletrialbalancerpt/reconciletrialbalancerpt.component';
import { BillprintjcComponent } from './module/billprintjc/billprintjc.component';
import { OnacpaymentsaddComponent } from './module/onacpayments/onacpaymentsadd/onacpaymentsadd.component';
import { OnacpaymentslistComponent } from './module/onacpayments/onacpaymentslist/onacpaymentslist.component';
import { OnacpmtsettlelistComponent } from './module/onacpmtsettle/onacpmtsettlelist/onacpmtsettlelist.component';
import { OnacpmtsettleaddComponent } from './module/onacpmtsettle/onacpmtsettleadd/onacpmtsettleadd.component';
import { PandeclarationaddComponent } from './module/pandeclaration/pandeclarationadd/pandeclarationadd.component';
import { PandeclarationlistComponent } from './module/pandeclaration/pandeclarationlist/pandeclarationlist.component';
import { LrexpensesreportComponent } from './module/lrexpensesreport/lrexpensesreport.component';
import { PeriodicalbusirptComponent } from './module/periodicalbusirpt/periodicalbusirpt.component';
import { VendorduereportComponent } from './module/vendorduereport/vendorduereport.component';
import { UnbilledloadmemorptComponent } from './module/unbilledloadmemorpt/unbilledloadmemorpt.component';
import { MpayrequestrptComponent } from './module/mpayrequestrpt/mpayrequestrpt.component';
import { DeldocrptComponent } from './module/deldocrpt/deldocrpt.component';
import { LorryhireverifyComponent } from './module/lorryhireverify/lorryhireverify.component';
import { LorryhireapproveComponent } from './module/lorryhireapprove/lorryhireapprove.component';
import { LorryhirebankstatusupdateComponent } from './module/lorryhirebankstatusupdate/lorryhirebankstatusupdate.component';
import { LorryhirefinlinkComponent } from './module/lorryhirefinlink/lorryhirefinlink.component';
import { LoadmemoenquiryComponent } from './module/loadmemoenquiry/loadmemoenquiry.component';
import { VehiclestatuslistComponent } from './module/vehiclestatusupdate/vehiclestatuslist/vehiclestatuslist.component';
import { VehiclestatusupdateComponent } from './module/vehiclestatusupdate/vehiclestatusupdate/vehiclestatusupdate.component';
import { DailyvehiclestatusrptComponent } from './module/dailyvehiclestatusrpt/dailyvehiclestatusrpt.component';
import { LoadmemoregrptComponent } from './module/loadmemoregrpt/loadmemoregrpt.component';
import { DailybookdetailrptComponent } from './module/dailybookdetailrpt/dailybookdetailrpt.component';
import { TdsentrylistComponent } from './module/tdsentry/tdsentrylist/tdsentrylist.component';
import { TdsentryaddComponent } from './module/tdsentry/tdsentryadd/tdsentryadd.component';
import { FleetloadentryupdateComponent } from './module/fleetloadentry/fleetloadentryupdate/fleetloadentryupdate.component';
import { GdmentryaddComponent } from './module/gdmmaster/gdmentryadd/gdmentryadd.component';
import { GdmentrylistComponent } from './module/gdmmaster/gdmentrylist/gdmentrylist.component';
import { ConsignmentparceladdComponent } from './module/consignmentparcel/consignmentparceladd/consignmentparceladd.component';
import { ConsignmentparcellistComponent } from './module/consignmentparcel/consignmentparcellist/consignmentparcellist.component';
import { ChallanbtllistComponent } from './module/challanbtl/challanbtllist/challanbtllist.component';
import { ChallanbtladdComponent } from './module/challanbtl/challanbtladd/challanbtladd.component';
import { TarmasteraddComponent } from './module/tarmaster/tarmasteradd/tarmasteradd.component';
import { TarmasterlistComponent } from './module/tarmaster/tarmasterlist/tarmasterlist.component';


const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'userlist', component: UserlistComponent },
  { path: 'useradd', component: UseraddComponent },
  { path: 'useredit', component: UseraddComponent },
  { path: 'adddestination', component: AdddestinationComponent },
  { path: 'destinationedit', component: AdddestinationComponent },
  { path: 'destinationlist', component: DestinationlistComponent },
  { path: 'productgroupmasterlist', component: ProductmasterlistComponent },
  { path: 'addproductgroupmaster', component: AddproductgroupmasterComponent },
  { path: 'productgroupmasteredit', component: AddproductgroupmasterComponent },
  { path: 'addproductmaster', component: AddproductmasterComponent },
  { path: 'productmasteredit', component: AddproductmasterComponent },
  { path: 'productmasterlist', component: ProductmasterlistComponent },
  { path: 'brandmasterlist', component: BrandmasterlistComponent },
  { path: 'addbrandmaster', component: AddbrandmasterComponent },
  { path: 'brandmasteredit', component: AddbrandmasterComponent },
  { path: 'tyreposmasterlist', component: TyrepositionmasterlistComponent },
  { path: 'addtyrepositionmaster', component: AddtyrepositionmasterComponent },
  { path: 'tyrepositionmasteredit', component: AddtyrepositionmasterComponent  },
  { path: 'adddocrenewalmaster', component: AdddocrenewalmasterComponent },
  { path: 'docrenewalmasteredit', component: AdddocrenewalmasterComponent },
  { path: 'docrenewalmasterlist', component: DocrenewalmasterlistComponent },
  { path: 'docrenewalentrylist', component: DocrenewalentrylistComponent },
  { path: 'adddocrenewalentry', component: AdddocrenewalentryComponent },
  { path: 'docrenewalentryedit', component: AdddocrenewalentryComponent },
  { path: 'addratetypes', component: AddratetypesComponent },
  { path: 'ratetypesedit', component: AddratetypesComponent },
  { path: 'ratetypeslist', component: RatetypeslistComponent },
  { path: 'addroletype', component: AddroletypeComponent },
  { path: 'roletypeedit', component: AddroletypeComponent },
  { path: 'roletypelist', component: RoletypelistComponent },
  { path: 'addhrmaster', component: AddhrmasterComponent },
  { path: 'hrmasteredit', component: AddhrmasterComponent },
  { path: 'proftaxmstlist', component: PtslabmasterlistComponent },
  { path: 'addptslabmaster', component: AddptslabmasterComponent },
  { path: 'ptslabmasteredit', component: AddptslabmasterComponent },
  { path: 'hrmasterlist', component: HrmasterlistComponent },
  { path: 'addlrbillseries', component: AddlrbillseriesComponent },
  { path: 'lrbillseriesedit', component: AddlrbillseriesComponent },
  { path: 'lrbillseriesmaster', component: LrbillserieslistComponent },
  { path: 'addvehicletypemaster', component: AddvehicletypemasterComponent },
  { path: 'vehicletypemasteredit', component: AddvehicletypemasterComponent },
  { path: 'vehtypeslist', component: VehicletypemasterlistComponent },
  { path: 'consignmentlist', component: ConsignmentlistComponent },
  { path: 'consignmentadd', component: ConsignmentaddComponent },
  { path: 'consignmentedit', component: ConsignmentaddComponent },
  { path: 'branchmasterlist', component: BranchmasterlistComponent },
  { path: 'addbranchmaster', component: AddbranchmasterComponent },
  { path: 'fleetcardmasterlist', component: FleetcardmasterlistComponent },
  { path: 'addfleetcardmaster', component: AddfleetcardmasterComponent },
  { path: 'editfleetcardmaster', component: AddfleetcardmasterComponent },
  { path: 'branchmasteredit', component: AddbranchmasterComponent },
  { path: 'vehiclemasterlist', component: VehiclemasterlistComponent },
  { path: 'vehiclemasteradd', component: VehiclemasteraddComponent },
  { path: 'vehiclemasteredit', component: VehiclemasteraddComponent },
  { path: 'drivermasterlist', component: DrivermasterlistComponent },
  { path: 'drivermasteradd', component: DrivermasteraddComponent },
  { path: 'drivermasteredit', component: DrivermasteraddComponent },
  { path: 'trippaymentlist', component: TrippaymentslistComponent },
  { path: 'distancemasterfreightlist', component: DistancemasterfreightlistComponent },
  { path: 'distancemasterfreightadd', component: DistancemasterfreightaddComponent },
  { path: 'distancemasterfreightedit', component: DistancemasterfreightaddComponent },
  { path: 'distancemastertriplist', component: DistancemastertriplistComponent },
  { path: 'distancemastertripadd', component: DistancemastertripaddComponent },
  { path: 'distancemastertripedit', component: DistancemastertripaddComponent },
  { path: 'addtrippayments', component: AddtrippaymentsComponent },
  { path: 'trippaymentsedit', component: AddtrippaymentsComponent },
  { path: 'gstpurchaselist', component: GstpurchaselistComponent },
  { path: 'gstpurchaseadd', component: GstpurchaseaddComponent },
  { path: 'gstpurchaseedit', component: GstpurchaseaddComponent },
  { path: 'cashreceiptentrylist', component: CashreceiptentrylistComponent },
  { path: 'addcashreceiptentry', component: AddcashreceiptentryComponent },
  { path: 'cashreceiptentryedit', component: AddcashreceiptentryComponent },
  { path: 'bankreceiptentrylist', component: BankreceiptentrylistComponent },
  { path: 'addbankreceiptentry', component: AddbankreceiptentryComponent },
  { path: 'bankreceiptentryedit', component: AddbankreceiptentryComponent },
  { path: 'intermediatescreen', component: IntermediatescreenComponent },
  { path: 'tripsheetjetlist', component: TripsheetlistComponent },
  { path: 'tripsheetjetadd', component: TripsheetaddComponent },
  { path: 'tripsheetjetedit', component: TripsheetaddComponent },
  { path: 'bankcashcontralist', component:  BankcashcontralistComponent },
  { path: 'addbankcashcontra', component: AddbankcashcontraComponent },
  { path: 'bankcashcontraedit', component:  AddbankcashcontraComponent },
  { path: 'journalentrylist', component:  JournalentrylistComponent },
  { path: 'addjournalentry', component:  AddjournalentryComponent },
  { path: 'journalentryedit', component:  AddjournalentryComponent },
  { path: 'dieselstatementadd', component:  DieselstatementaddComponent },
  { path: 'dieselstatementedit', component:  DieselstatementaddComponent },
  { path: 'dieselstatementlist', component:  DieselstatementlistComponent },
  { path: 'driversalarystatementadd', component:  DriversalarystatementaddComponent },
  { path: 'driversalarystatementedit', component:  DriversalarystatementaddComponent },
  { path: 'driversalarystatementlist', component:  DriversalarystatementlistComponent },
  { path: 'fingrouplist', component:  FingrouplistComponent },
  { path: 'fingroupadd', component: FingroupaddComponent },
  { path: 'fingroupedit', component: FingroupaddComponent },
  { path: 'finaccountsmasterlist', component:  FinaccountsmasterlistComponent },
  { path: 'finaccountadd', component: FinaccountsmasteraddComponent },
  { path: 'finaccountedit', component: FinaccountsmasteraddComponent },
  { path: 'opbalancelist', component:  FinopenbalancelistComponent },
  { path: 'opbalanceadd', component: FinopenbalanceaddComponent },  
  { path: 'opbalanceedit', component: FinopenbalanceaddComponent },
  { path: 'opbankrecoentry', component:  OpbrsentrylistComponent },
  { path: 'addbrsentry', component: AddbrsentryComponent },
  { path: 'editbrsentry', component: AddbrsentryComponent },
  { path: 'bankreco', component: BankreconcilationComponent },
  { path: 'addeditdistfrt', component: DistancefreighteditComponent},
  { path: 'addeditdisttrip', component: DistancetripeditComponent},
  { path: 'ewaybillext',component:EwaybillextensionlistComponent},
  { path: 'ewaybillextedit',component:EwaybillextensionaddComponent},
  { path: 'roleprivileges',component:RoleprivilegesComponent},
  { path: 'changepassword', component: ChangepasswordComponent},
  { path: 'exparrivals', component: ExptruckarrivalreportComponent}, 
  { path: 'ewaybillextedit',component:EwaybillextensionaddComponent},
  // { path: 'cashbookrpt', component: CashbookreportComponent}, // old
   { path: 'cashbookrpt', component: CashbookrptComponent},
  { path: 'docrenewalrpt', component: DocrenewalrptComponent},
  { path: 'tripstatusrpt', component: TripstatusrptComponent},
  { path: 'distancemasterfrtrpt', component: DistancemasterfrtrptComponent},
  { path: 'distancemastertriprpt', component: DistancemastertriprptComponent},
  { path: 'trippaymentsrpt', component: TrippaymentsrptComponent},
  { path: 'driverlicrpt', component: DriverlicrptComponent},
  { path: 'employeemstlist', component:  EmpmasterlistComponent },
  { path: 'employeemstadd', component: EmpmasteraddComponent },  
  { path: 'employeemstedit', component:  EmpmasteraddComponent },
  { path: 'paysheetlist', component:  EmppaygenerationlistComponent },  
  { path: 'paysheetrpt', component:EmppaysheetrptComponent},
  { path: 'empsalmstlist', component:  EmpsalarylistComponent },
  { path: 'empsalmstadd', component: EmpsalaryaddComponent },  
  { path: 'empsalmstedit', component:  EmpsalaryaddComponent },
  { path: 'loansentrylist', component:  EmploanlistComponent },
  { path: 'loansentryadd', component: EmploanaddComponent },  
  { path: 'loansentryedit', component:  EmploanaddComponent },
  { path: 'loansrepaylist', component:  EmploanrepaylistComponent },
  { path: 'loansrepayadd', component: EmploanrepayaddComponent },  
  { path: 'loansrepayedit', component:  EmploanrepayaddComponent },
  { path: 'happaystatementlist', component:  HappaystatementlistComponent },
  { path: 'happaystatementadd', component: HappaystatementaddComponent },  
  { path: 'happaystatementedit', component:  HappaystatementaddComponent },
  { path: 'changebranch', component:  ChangebranchComponent },
  { path: 'salcalclist', component:  EmpsalcalculationlistComponent },
  { path: 'salcalcadd', component: EmpsalcalculationaddComponent },  
  { path: 'salcalcedd', component:  EmpsalcalculationaddComponent },
  { path: 'customwizard', component: CustwizardaddComponent },  
  { path: 'custwizardedit', component: CustwizardaddComponent }, 
  { path: 'dailyloadrpt', component:  DailyloadingrptComponent },
  //{ path: 'acledgerrpt', component:  LedgerrptComponent },   //old
  { path: 'acledgerrpt', component:  LedgerreportComponent },    
  { path: 'bankbookrpt', component:  BankbookrptComponent },  
  { path: 'consopbalances', component:  ConsolidatedopenbalComponent },  
  { path: 'ewaybillexprpt', component:  EwaybillexprptComponent },   
  { path: 'dprindentlist', component:  DrpmasterlistComponent },    
  { path: 'dprindentadd', component:  DrpmasteraddComponent },   
  { path: 'dprindentedit', component:  DrpmasteraddComponent },
  { path: 'mkttrucklist', component:  TruckmasterlistComponent },    
  { path: 'addtruckmaster', component:  AddtruckmasterComponent },   
  { path: 'truckmasteredit', component:  AddtruckmasterComponent },
  { path: 'mkttrucklist', component:  TruckmasterlistComponent },    
  { path: 'addtruckmaster', component:  AddtruckmasterComponent },   
  { path: 'truckmasteredit', component:  AddtruckmasterComponent },
  { path: 'transportmstlist', component:  TransportmasterlistComponent },    
  { path: 'addtransportmaster', component:  AddtransportmasterComponent },   
  { path: 'transportmasteredit', component:  AddtransportmasterComponent },
  { path: 'classmasterlist', component:  ClassificationmasterlistComponent },    
  { path: 'classificationmasteradd', component:  ClassificationmasteraddComponent },   
  { path: 'classificationmasteredit', component:  ClassificationmasteraddComponent },
  { path: 'dprvehplacedlist', component:   DprvehiplacedlistComponent},
  { path: 'dprvehplacedadd', component: DprvehiplacedaddComponent },
  { path: 'dprvehplacededit', component:  DprvehiplacededitComponent },
  { path: 'dprtempgclist', component:   GeneratetempgclistComponent},
  { path: 'dprtempgcadd', component: GeneratetempgcaddComponent },
  { path: 'dprtempgcedit', component: GeneratetempgceditComponent },
  { path: 'challanlist', component:  ChallanmasterlistComponent },
  { path: 'challanadd', component:  ChallanmasteraddComponent },
  { path: 'challanedit', component:  ChallanmasteraddComponent },
  { path: 'billstatementlist', component:  BillsmasterlistComponent },
  { path: 'billsmasteradd', component:  BillsmasteraddComponent },
  { path: 'billsmasteredit', component:  BillsmasteraddComponent },
  { path: 'fleetbill', component:  FleetBillsmasterlistComponent },
  { path: 'fleetbillsmasteradd', component:  FleetBillsmasteraddComponent },
  { path: 'fleetbillsmasteredit', component:  FleetBillsmasteraddComponent },
  { path: 'delacklist', component:  DeliveryackpodlistComponent },
  { path: 'delackadd', component:  DeliveryackpodaddComponent },
  { path: 'delackedit', component:  DeliveryackpodaddComponent },
  { path: 'docallotlist', component:  Documentallottmentlistcomponent },
  { path: 'docallotadd', component:  AdddocumentallottmentComponent },
  { path: 'docallotedit', component:  AdddocumentallottmentComponent },
  { path: 'billtypeslist', component:  BilltypelistComponent },
  { path: 'billtypeadd', component:  BilltypeaddComponent },
  { path: 'billtypeedit', component:  BilltypeaddComponent },
  { path: 'updatecnforbill', component:  ConsignmentupdateComponent },
  { path: 'sparesmasterlist', component:  SpareslubesmasterlistComponent },
  { path: 'spareslubesmasteradd', component:  SpareslubesmasteraddComponent },
  { path: 'spareslubesmasteredit', component:  SpareslubesmasteraddComponent },
  { path: 'tyremodmasterlist', component:  TyremodellistComponent },
  { path: 'tyremodelmasteradd', component:  TyremodeladdComponent },
  { path: 'tyremodelmasteredit', component:  TyremodeladdComponent },
  { path: 'maintmasterlist', component:  MaintanencemasterlistComponent },
  { path: 'maintanencemasteradd', component:  MaintanencemasteraddComponent },
  { path: 'maintanencemasteredit', component:  MaintanencemasteraddComponent },
  { path: 'lhpmtlist', component:  LorryhirepmtlistComponent },
  { path: 'lhpmtadd', component:  LorryhirepmtaddComponent },
  { path: 'lhpmtedit', component:  LorryhirepmtaddComponent },
  { path: 'lhextrapmtreqlist', component:  LorryhirepmtreqlistComponent },
  { path: 'lhextrapmtreqadd', component:  LorryhirepmtreqaddComponent },
  { path: 'lhextrapmtreqedit', component:  LorryhirepmtreqaddComponent },
  { path: 'lhextrapmtapprlist', component:  LorryhirepmtaprvlistComponent },
  { path: 'lhextrapmtappradd', component:  LorryhirepmtaprvaddComponent },
  { path: 'lhextrapmtappredit', component:  LorryhirepmtaprvaddComponent },
  { path: 'emimasterlist', component:   VehicleinstschedulelistComponent},
  { path: 'emimasteradd', component:  VehicleinstscheduleaddComponent },
  { path: 'emimasteredit', component:  VehicleinstscheduleaddComponent },
  { path: 'tbplbsrpt', component: BalanacerptComponent},
  { path: 'companyinfo', component: CompanyinfoaddComponent},
  { path: 'mrentrylist', component: MrlistComponent},
  { path: 'mrentryadd', component: MraddComponent },
  { path: 'mrentryedit', component: MraddComponent },
  { path: 'companyinfo', component:  CompanyinfoaddComponent},
  { path: 'emipmtlist', component:  VehicleinstpmtlistComponent},
  { path: 'vehicleinstpmtadd', component:  VehicleinstpmtaddComponent},
  { path: 'vehicleinstpmtedit', component:  VehicleinstpmtaddComponent},
  { path: 'tyrepurchaselist', component:  TyrepurchasemasterlistComponent },
  { path: 'tyrepurchaseadd', component:  TyrepurchasemasteraddComponent },
  { path: 'tyrepurchaseedit', component:  TyrepurchasemasteraddComponent }, 
  { path: 'tyreactivatelist', component:  TyreativatelistComponent },
  { path: 'tyreactivateadd', component:  TyreativateaddComponent },
  { path: 'tyreactivateedit', component:  TyreativateaddComponent }, 
  { path: 'tyredeactlist', component:   TyredeativatelistComponent},
  { path: 'tyredeactadd', component:  TyredeativateaddComponent },
  { path: 'tyredeactedit', component:  TyredeativateaddComponent }, 
  { path: 'tyrerethreadisslist', component:  TyreregroupissuelistComponent}, 
  { path: 'tyrerethreadissadd', component:  TyreregroupissueaddComponent }, 
  { path: 'tyrerethreadissedit', component:  TyreregroupissueaddComponent }, 
  { path: 'tyrerethreadrecvlist', component:  TyreregrouprecdlistComponent }, 
  { path: 'tyrerethreadrecvadd', component:  TyreregrouprecdaddComponent }, 
  { path: 'tyrerethreadrecvedit', component:  TyreregrouprecdaddComponent }, 
  { path: 'fleetloadentryadd', component:  FleetloadentryaddComponent},
  { path: 'fleetloadentryedit', component:  FleetloadentryaddComponent},
  { path: 'loadmemolist', component:  FleetloadentrylistComponent},
  { path: 'dieselimplist', component: DieselstmtlistComponent}, 
  { path: 'dieselimpadd', component: DieselstmtaddComponent }, 
  { path: 'dieselimpedit', component: DieselstmtaddComponent }, 
  { path: 'tyresalelist', component:TyresaleslistComponent},
  { path: 'tyresaleadd', component:TyresalesaddComponent },
  { path: 'tyresaleedit', component:TyresalesaddComponent },
  { path: 'lhpmslabmasteradd', component: LhpmslabmasteraddComponent }, 
  { path: 'lhpmslabmasteredit', component: LhpmslabmasteraddComponent }, 
  { path: 'lhpmslablist', component: LhpmslabmasterlistComponent }, 
  { path: 'custgstlocations', component: FinaccountmastergstComponent },   
  { path: 'tripexptypemasteradd', component: TripexptypemasteraddComponent }, 
  { path: 'tripexptypemasteredit', component: TripexptypemasteraddComponent }, 
  { path: 'tripexpmasterlist', component: TripexptypemasterlistComponent }, 
  { path: 'bookingreg', component: BookingregisterComponent }, 
  { path: 'cnnotdispatch', component: LrwithoutchallanrptComponent },
  { path: 'unbilledrpt', component: UnbilledrptComponent },
  { path: 'cnenquiry', component: CnenquiryComponent }, 
  { path: 'sparespurchasemasteradd', component: SparespurchasemasteraddComponent }, 
  { path: 'sparespurchasemasteredit', component: SparespurchasemasteraddComponent }, 
  { path: 'sparespurchaselist', component: SparespurchasemasterlistComponent },  
  { path: 'tyrepurchrpt', component: TyrepurchaserptComponent },   
  { path: 'tyrestockrpt', component: TyrestockrptComponent },   
  { path: 'tyrehistory', component: TyrehistoryrptComponent }, 
  { path: 'tyreactivelist', component: TyreactiverptComponent }, 
  { path: 'tyreactrpt', component: TyreactivatedrptComponent }, 
  { path: 'tyredeactrpt', component: TyredeactivatedrptComponent },   
  { path: 'tyreissrgp', component: TyreregroupissrptComponent },   
  { path: 'tyrerecvrgp', component: TyreregrouprcvdrptComponent },  
  { path: 'vehiclerepmaintadd', component: VehiclerepmaintaddComponent }, 
  { path: 'vehiclerepmaintmasteredit', component: VehiclerepmaintaddComponent }, 
  { path: 'vehiclerepairslist', component: VehiclerepmaintlistComponent },  
  { path: 'vehicleadvbalreceiptadd', component: VehicleadvbalreceiptaddComponent }, 
  { path: 'Vehicleadvbalreceiptedit', component: VehicleadvbalreceiptaddComponent }, 
  { path: 'vehicleadvballist', component: VehicleadvbalreceiptlistComponent },
  { path: 'challanreg', component: ChallanregisterrptComponent },  
  { path: 'lhpayablerpt', component: LhpayablestatusrptComponent },  
  { path: 'sparepurchrpt', component: SparespurchaserptComponent },  
  { path: 'vehiclereprpt', component: VehiclerepairsrptComponent },
  { path: 'billreg', component: BillregisterrptComponent },
  { path: 'lhpmvarrpt', component: LhpmvariancerptComponent },
  { path: 'gstpurchaseRpt', component: GstregisterrptComponent },
  { path: 'benmasterlist', component: BenificiarymasterlistComponent },
  { path: 'benificiarymasteradd', component: BenificiarymasteraddComponent },
  { path: 'benificiarymasteredit', component: BenificiarymasteraddComponent },
  { path: 'cnorcneemasteradd', component: CnorcneemasteraddComponent },
  { path: 'cnorcneemasteredit', component: CnorcneemasteraddComponent },
  { path: 'budgetexp', component: ExpensebudgetsaddComponent },
  { path: 'cnorcneegstadd', component: CnorcneegstaddComponent},
  { path: 'cnorcneegstedit', component: CnorcneegstaddComponent},
  { path: 'cnorcneegst', component: CnorcneegstaddComponent},
  { path: 'monthlystmt', component: MonthlystatementrptComponent },
  { path: 'partygroupadd', component:  PartygroupmasteraddComponent },
  { path: 'partygroupedit', component:  PartygroupmasteraddComponent },
  { path: 'partygrouplist', component:  PartygroupmasterlistComponent },
  { path: 'dslstmtrpt', component: DieselstmtrptComponent },
  { path: 'searchcnorcnee', component: CnorcneemasterlistComponent },
  { path: 'vehiclefrtoutrpt', component: VehiclefrtoutstandingrptComponent },
  { path: 'lhextrapmtreconrpt', component: LhextrapmtreconrptComponent },
  { path: 'partygrpmst', component:  PartygroupmasterlistComponent },
  { path: 'subledgermasteradd', component:  SubledgermasteraddComponent },
  { path: 'subledgermasteredit', component:  SubledgermasteraddComponent },
  { path: 'subledgerlist', component:  SubledgermasterlistComponent },
  { path: 'tripoutstnd', component:  TripoutstandingrptComponent },
  { path: 'billentrysuppadd', component:  BillsuppliaddComponent },
  { path: 'billentrysuppedit', component:  BillsuppliaddComponent },
  { path: 'billentrysupplist', component:  BillsupplilistComponent },  
  { path: 'billsubmitmasteradd', component:  BillsubmitmasteraddComponent },
  { path: 'billsubmitmasteredit', component:  BillsubmitmasteraddComponent },
  { path: 'billsubmitist', component:  BillsubmitmasterlistComponent },  
  { path: 'additionalcostrecmasteradd', component:  AdditionalcostrecmasteraddComponent },
  { path: 'additionalcostrecmasteredit', component:  AdditionalcostrecmasteraddComponent },
  { path: 'addcostrecmst', component:  AdditionalcostrecmasterlistComponent },  
  { path: 'billentrysupplist', component: BillsupplilistComponent },  
  { path: 'billoutstndrpt', component: BilloutstandingrptComponent },  
  { path: 'lrcosting', component: LrcostingrptComponent },
  { path: 'tripvehsum', component: TripsummaryrptComponent },
  { path: 'onacmrstratus', component: OnaccountmrstatusrptComponent },  
  { path: 'mrreg', component: MrregisterrptComponent },
  { path: 'addcostrecrpt', component: AddcostrecorveryrptComponent },
  { path: 'fastagimport', component: FasttaglistComponent },
  { path: 'fasttagimpadd', component: FasttagaddComponent },
  { path: 'fasttagimpedit', component: FasttagaddComponent },
  { path: 'addcostentrylist', component: AddcostrecentrylistComponent },
  { path: 'addcostentryadd', component: AddcostrecentryaddComponent },
  { path: 'addcostentryedit', component: AddcostrecentryaddComponent },
  { path: 'tripexpbycomp', component: TripenroutebycompanylistComponent},
  { path: 'tripenroutebycompanyadd', component: TripenroutebycompanyaddComponent },
  { path: 'tripenroutebycompanyedit', component: TripenroutebycompanyaddComponent },
  { path: 'chlnenquiry', component: ChallanenquiryComponent },
  { path: 'mrenquiry', component: MrenquiryComponent },
  { path: 'billenquiry', component: BillenquiryComponent},
  { path: 'challanrelease', component: ChallanreleaselistComponent },
  { path: 'challanreleaseadd', component: ChallanreleaseaddComponent },
  { path: 'challanreleaseedit', component: ChallanreleaseaddComponent },
  { path: 'busisummlr', component: BusinesssummrptComponent },
  { path: 'rechargeentry', component: FastagdslrechargeentrylistComponent },
  { path: 'rechargeentryadd', component: FastagdslrechargeentryaddComponent },
  { path: 'rechargeentryedit', component: FastagdslrechargeentryaddComponent },
  { path: 'tripsheetlist', component: TripmasterlistComponent },
  { path: 'tripsheetadd', component: TripmasteraddComponent },
  { path: 'tripsheetedit', component: TripmasteraddComponent },
  { path: 'sparesstockrpt', component: SparesstockrptComponent }, 
  { path: 'spareshostoryrpt', component: SpareshistoryrptComponent },   
  { path: 'panwisetdsrate', component: PanwisetdsratelistComponent },
  { path: 'panwisetdsrateadd', component: PanwisetdsrateaddComponent },
  { path: 'panwisetdsrateedit', component: PanwisetdsrateaddComponent },
  { path: 'osanalysis', component: OutstandinganalysisrptComponent }, 
  { path: 'pendingdelack', component: PendingdelvackrptComponent }, 
  { path: 'dprdashboard', component: DprdashboardComponent }, 
  { path: 'banklistmst', component: BenbanklistComponent },
  { path: 'benbanklistadd', component: BenbanklistaddComponent },
  { path: 'benbanklistedit', component: BenbanklistaddComponent }, 
  { path: 'vehsumrpt', component: VehiclesummmonthlyrptComponent },
  { path: 'ewaybillbulkext', component: EwaybillextensionbulkComponent },
  { path: 'lhpmtsummary', component: LhpaymentsummrptComponent },    
  { path: 'doentrylist', component: DoentrylistComponent },
  { path: 'doentryadd', component: DoentryaddComponent },
  { path: 'doentryedit', component: DoentryaddComponent },
  { path: 'dovehplacedlist', component:  DovehiplacedlistComponent },
  { path: 'dovehplacedadd', component: DovehiplacedaddComponent  },
  { path: 'dovehplacededit', component: DovehiplacededitComponent },
  { path: 'vehicleadvbalrpt', component: VehicleadvbalrptComponent },
  { path: 'detentionrpt', component: DetentionrptComponent },
  { path: 'deductionrpt', component: DeductionrptComponent },
  { path: 'definegstpct', component: GstpctvalueslistComponent },
  { path: 'gstpctvaluesadd', component: GstpctvaluesaddComponent },
  { path: 'gstpctvaluesedit', component: GstpctvaluesaddComponent },
  { path: 'missingdocrpt', component: MissingdocrptComponent },
  { path: 'dashboardncc', component: DashboardnccComponent },
  { path: 'dovehiclein', component: DovehicleinlistComponent },
  { path: 'dovehicleinadd', component: DovehicleinaddComponent },
  { path: 'dovehicleinedit', component: DovehicleineditComponent },  
  { path: 'ratesmasternewadd', component: RatesmasternewaddComponent },
  { path: 'ratesmasternewedit', component: RatesmasternewaddComponent },
  { path: 'ratesmasterlist', component: RatesmasternewlistComponent },
  { path: 'chcosttypesadd', component: ChcosttypesaddComponent },
  { path: 'chcosttypesedit', component: ChcosttypesaddComponent },
  { path: 'chcosttypes', component: ChcosttypeslistComponent },  
  { path: 'dotempgclist', component: DotempgclistComponent },
  { path: 'dotempgcadd', component: DotempgcaddComponent },
  { path: 'dotempgcedit', component: DotempgceditComponent },
  { path: 'freightgstmaster', component: FreightgstmasterlistComponent },
  { path: 'freightgstmasteradd', component: FreightgstmasteraddComponent },
  { path: 'freightgstmasteredit', component: FreightgstmasteraddComponent },  
  { path: 'dotempgcedit', component: DotempgceditComponent },  
  { path: 'docallotllp', component: DocallotmentllplistComponent },
  { path: 'docallotllpadd', component: DocallotmentllpaddComponent },
  { path: 'docallotllpedit', component: DocallotmentllpaddComponent },
  { path: 'consignmentllp', component: ConsignmentllplistComponent },
  { path: 'consignmentllpadd', component: ConsignmentllpaddComponent },
  { path: 'consignmentllpedit', component: ConsignmentllpaddComponent },
  { path: 'updatellpcnforbill', component:  ConsignmentllpupdateComponent },  
  { path: 'ccinvoicelist', component: CciinvoicemstlistComponent },
  { path: 'cciinvmstadd', component: CciinvoicemstaddComponent },
  { path: 'cciinvmstedit', component: CciinvoicemstaddComponent },
  { path: 'challan_llplist', component:  ChallanmasterlistllpComponent },
  { path: 'challanaddllp', component:  ChallanmasterllpaddComponent },
  { path: 'challaneditllp', component:  ChallanmasterllpaddComponent },
  { path: 'billmainlistLLP', component:  BillsmasterlistllpComponent },
  { path: 'billsmasteraddllp', component:  BillsmasteraddllpComponent },
  { path: 'billsmastereditllp', component:  BillsmasteraddllpComponent },
  { path: 'billentrysuppaddllp', component:  BillsuppliaddllpComponent },
  { path: 'billentrysuppeditllp', component:  BillsuppliaddllpComponent },
  { path: 'billsupplist_LLP', component:  BillsupplilistllpComponent },  
  { path: 'disputelist', component: DeliverydisputeentrylistComponent },
  { path: 'deliverydisputeentryadd', component: DeliverydisputeentryaddComponent },
  { path: 'deliverydisputeentryedit', component: DeliverydisputeentryaddComponent },
  { path: 'vehicleengagementrpt', component: VehicleengagementrptComponent },
  { path: 'branchcusttarget', component: BranchcustomertarmstlistComponent },
  { path: 'branchcustomertargeteadd', component: BranchcustomermstaddComponent },
  { path: 'branchcustomertargetedit', component: BranchcustomermstaddComponent },
  { path: 'adminexpgrplist', component: AdminmastergrouplistComponent },
  { path: 'admingroupmasteradd', component: AdminmastergroupaddComponent },
  { path: 'admingroupmasteredit', component: AdminmastergroupaddComponent },
  { path: 'billprintllp',component: BillprintllpComponent},
  { path: 'gstregbill',component: BillgstrptComponent},
  { path: 'gtsreg',component: GstsalesregisterComponent},
  { path: 'trippaymentlistllp',component: TrippaymentsllplistComponent},
  { path: 'trippaymentllpadd',component: TrippaymentsllpaddComponent },
  { path: 'trippaymentllpedit',component: TrippaymentsllpaddComponent },
  { path: 'emipmtllpadd',component: VehicleinstpmtllpaddComponent },
  { path: 'emipmtllpedit',component: VehicleinstpmtllpaddComponent },
  { path: 'emipmtllplist',component: VehicleinstpmtllplistComponent},
  { path: 'suppchallanlist',component: ChallansupplilistComponent},
  { path: 'suppchallanadd',component: ChallansuppliaddComponent },
  { path: 'suppchallanedit',component: ChallansuppliaddComponent },
  { path: 'brokeradvpmtadd',component: BrokeradvancepmtaddComponent },
  { path: 'brokeradvpmtedit',component: BrokeradvancepmtaddComponent },
  { path: 'brokeradvlist',component: BrokeradvancepmtlistComponent},
  { path: 'deldisputerpt',component: DeliverydisputerptComponent },
  { path: 'partymisrpt',component: PartymisrptComponent },  
  { path: 'partymislocadd',component: PartymislocationsaddComponent },
  { path: 'partymislocedit',component: PartymislocationsaddComponent },
  { path: 'partymisloc',component: PartymislocationlistComponent},
  { path: 'billintloss',component: BillinterestlossrptComponent},
  { path: 'brokerledger',component: BrokerledgerprtComponent},
  { path: 'carryopbal',component: OpeningbalupdateComponent},
  { path: 'directbankdload',component: DirectpmtdownloadComponent},
  { path: 'updatedirectbank',component: DirectpmtupdateComponent },
  { path: 'unbilledprovisionadd',component: UnbilledprovisionmstaddComponent},
  { path: 'unbilledprovisionedit',component: UnbilledprovisionmstaddComponent},
  { path: 'unbillprovision',component: UnbilledprovisionmstlistComponent},
  { path: 'multiledgerrpt',component: MultipleledgerreportComponent},
  { path: 'annexurerpt',component: AnnexurereportComponent},
  { path: 'lhpmtlistllp', component:  LorryhirepmtllplistComponent },
  { path: 'lhpmtaddllp', component:  LorryhirepmtllpaddComponent },
  { path: 'lhpmteditllp', component:  LorryhirepmtllpaddComponent },
  { path: 'vehicleadvbalreceiptllpadd', component: VehicleadvreceiptllpaddComponent }, 
  { path: 'Vehicleadvbalreceiptllpedit', component: VehicleadvreceiptllpaddComponent }, 
  { path: 'vehicleadvballistbrpl', component: VehicleadvreceiptllplistComponent },
  { path: 'suppchallanlistllp',component: ChallansupplilistllpComponent},
  { path: 'suppchallanaddllp',component: ChallansuppliaddllpComponent },
  { path: 'suppchallaneditllp',component: ChallansuppliaddllpComponent },
  { path: 'tripoutstndbrpl', component:  TripoutstandingrptbrplComponent },
  { path: 'challantdsrpt', component:  ChallantdsstmtrptComponent },
  { path: 'dashboardbrpl', component:  DashboardbrplComponent },  
  { path: 'vendorpmtlist', component: VendorpmtlistComponent},  
  { path: 'vendorpmtadd', component: VendorpmtaddComponent },   
  { path: 'vendorpmtedit', component: VendorpmtaddComponent },  
  { path: 'vendorduerptlist', component: VendorduereportComponent },  
  { path: 'driversallist', component:  DriversalaryentrylistComponent },
  { path: 'driversalaryentryadd', component:  DriversalaryentryaddComponent },
  { path: 'driversalaryentryedit', component:  DriversalaryentryaddComponent },
  { path: 'tripsheetllplist', component:  TripmasterllplistComponent },
  { path: 'tripsheetllpadd', component:  TripmasterllpaddComponent },
  { path: 'tripsheetllpedit', component:  TripmasterllpaddComponent }, 
  { path: 'tripmarginsumrpt', component:  TripmarginsummaryrptComponent }, 
  { path: 'vehicleplstmt', component:  VehicleprofitlossstatementrptComponent }, 
  { path: 'fleetgrouplist',component: FleetgroupmasterlistComponent },
  { path: 'fleetgroupadd', component: FleetgroupmasteraddComponent },
  { path: 'fleetgroupedit', component: FleetgroupmasteraddComponent },
  { path: 'vehiclemfrmasterlist',component: VehiclemfrmasterlistComponent },
  { path: 'vehmfrmasteradd', component: VehiclemfrmasteraddComponent },
  { path: 'vehmfrmasteredit', component: VehiclemfrmasteraddComponent },
  { path: 'vehiclefincomplist',component: VehiclefincompmasterlistComponent },
  { path: 'vehfincompmasteradd', component: VehiclefincompmasteraddComponent },
  { path: 'vehfincompmasteredit', component: VehiclefincompmasteraddComponent },
  { path: 'flttypemasteradd',component: FlttypegroupmstaddComponent },
  { path: 'flttypemasteredit',component: FlttypegroupmstaddComponent },
  { path: 'fltvehicletype',component: FlttypegroupmstlistComponent},
  { path: 'countdocrpt',component:CountofdocenteredrptComponent},
  { path: 'fleetlastentry',component:VehiclelasttransdaterptComponent},
  { path: 'tripsheetgsafe',component: TripsheetgsafelistComponent },
  { path: 'tripsheetgsafeadd', component: TripsheetgsafeaddComponent },
  { path: 'tripsheetgsafeedit', component: TripsheetgsafeaddComponent },
  { path: 'bpclcardrechargereq', component: BpclcardrechargereqlistComponent },
  { path: 'bpclcardrechargereqadd', component: BpclcardrechargereqaddComponent },
  { path: 'bpclcardrechargereqedit', component: BpclcardrechargereqaddComponent },
  { path: 'bpclcardrechargeapp', component: BpclcardrechargeappComponent },
  { path: 'pltransfer', component: PltransferComponent },
  { path: 'fltgodownlist', component: FleetgodownmasterlistComponent },
  { path: 'fltgodownlistadd', component: FleetgodownmasteraddComponent },
  { path: 'fltgodownlistedit', component: FleetgodownmasteraddComponent },
  { path: 'sparestockentry', component: GodownstockentryComponent },
  { path: 'dashboardcust', component: DashboardcustComponent }, 
  { path: 'trippaymentlistbrpl', component: TrippaymentsbrpllistComponent }, 
  { path: 'trippaymentlistbrpladd', component: TrippaymentsbrpladdComponent }, 
  { path: 'trippaymentlistbrpledit', component: TrippaymentsbrpladdComponent }, 
  { path: 'bpcldieselimplist', component: DieselstmtbpcllistComponent }, 
  { path: 'bpcldieselimpadd', component: DieselstmtbpcladdComponent }, 
  { path: 'bpcldieselimpedit', component: DieselstmtbpcladdComponent }, 
  { path: 'custprofitlossrpt', component: CustomerprofitlossrptComponent },  
  { path: 'costpervehiclerpt', component: CostpervehiclerptComponent }, 
  { path: 'bankrecorpt', component: BrsreportComponent }, 
  { path: 'monthlyperrpt', component: MonthlyperformancerptComponent },  
  { path: 'acledgersum', component: LegderdetaillistComponent },  
  { path: 'cashbooksum', component: CashbookdetailComponent }, 
  { path: 'bankbooksum', component: BankbookdetailComponent }, 
  { path: 'trailbalsum', component: TrailballistComponent }, 
  { path: 'bpclcardamtreturn', component: BpclcardreturnlistComponent }, 
  { path: 'bpclcardamtreturnadd', component: BpclcardreturnaddComponent }, 
  { path: 'bpclcardamtreturnedit', component: BpclcardreturnaddComponent }, 
  { path: 'updatelocalfrt', component: ConsignmentlocalfrtupdateComponent }, 
  { path: 'creditnotelist', component: CreditnoteentrylistComponent }, 
  { path: 'creditnoteadd', component: CreditnoteentryaddComponent }, 
  { path: 'creditnoteedit', component: CreditnoteentryaddComponent }, 
  { path: 'debitnotelist', component: DebitnotelistComponent }, 
  { path: 'debitnoteadd', component: DebitnoteaddComponent }, 
  { path: 'debititnoteedit', component: DebitnoteaddComponent }, 
  { path: 'docsetting', component: DocumentmasterlistComponent }, 
  { path: 'docmasteredit', component: DocumentmasteraddComponent }, 
  { path: 'llpcosting', component: LrwisecostinglprptComponent }, 
  { path: 'geoprintdoc', component: BillprintgsrComponent }, 
  { path: 'journalrpt', component: JournalrptComponent }, 
  { path: 'configyears', component: ConfigfiscalyearlistComponent }, 
  { path: 'configyearsedit', component: ConfigfiscalyearaddComponent },  
  { path: 'reindex', component: DocumentreindexComponent },
  { path: 'trialbalreco', component: ReconciletrialbalancerptComponent },    
  { path: 'billprintjc', component: BillprintjcComponent },   
  { path: 'OnAcPmt', component: OnacpaymentslistComponent }, 
  { path: 'OnAcPmtAdd', component: OnacpaymentsaddComponent }, 
  { path: 'OnAcPmtEdit', component: OnacpaymentsaddComponent }, 
  { path: 'OnAcSettle', component: OnacpmtsettlelistComponent }, 
  { path: 'OnAcSettleAdd', component: OnacpmtsettleaddComponent }, 
  { path: 'OnAcSettleEdit', component: OnacpmtsettleaddComponent },
  { path: 'pandeclare', component: PandeclarationlistComponent },
  { path: 'pandeclareAdd', component: PandeclarationaddComponent },
  { path: 'pandeclareEdit', component: PandeclarationaddComponent },
  { path: 'TripPmtLrExpRpt', component: LrexpensesreportComponent },  
  { path: 'businessrpt', component: PeriodicalbusirptComponent},
  { path: 'unbilledloadmemo', component: UnbilledloadmemorptComponent},
  { path: 'mpayreqrpt', component: MpayrequestrptComponent},  
  { path: 'deleteddata', component: DeldocrptComponent},  
  { path: 'lhpmtverify', component: LorryhireverifyComponent},     
  { path: 'lhpmtapprove', component: LorryhireapproveComponent}, 
  { path: 'lhpmtupdatebank', component: LorryhirebankstatusupdateComponent},
  { path: 'lhpmtfinlink', component: LorryhirefinlinkComponent},
  { path: 'lhpmtapprove', component: LorryhireapproveComponent},
  { path: 'vehstatus', component: VehiclestatuslistComponent},
  { path: 'vehstatusadd', component: VehiclestatusupdateComponent},
  { path: 'vehstatusedit', component: VehiclestatusupdateComponent},
  { path: 'loadmemoenq', component: LoadmemoenquiryComponent},
  { path: 'dailyvehrpt', component: DailyvehiclestatusrptComponent},
  { path: 'loadmemoreg', component: LoadmemoregrptComponent},
  { path: 'daybookdet', component: DailybookdetailrptComponent},
  { path: 'tdsentry', component: TdsentrylistComponent},
  { path: 'tdsentryadd', component: TdsentryaddComponent },
  { path: 'tdsentryedit', component: TdsentryaddComponent },
  { path: 'loadmemoupdate', component: FleetloadentryupdateComponent},
  { path: 'gdmmasteradd', component: GdmentryaddComponent },
  { path: 'gdmmasteredit', component: GdmentryaddComponent },
  { path: 'gdmentrylist', component: GdmentrylistComponent },
  { path: 'cntabadd', component: ConsignmentparceladdComponent },
  { path: 'cntabedit', component: ConsignmentparceladdComponent },
  { path: 'cntablist', component: ConsignmentparcellistComponent },
  { path: 'challanbtladd', component: ChallanbtladdComponent },
  { path: 'challanbtledit', component: ChallanbtladdComponent },
  { path: 'challanbtl', component: ChallanbtllistComponent },
    { path: 'tarmasteradd', component:TarmasteraddComponent },
  { path: 'tarmasteredit', component: TarmasteraddComponent },
  { path: 'tarentrylist', component: TarmasterlistComponent },
     
   
];


@NgModule({
  imports: [RouterModule.forRoot(routes ,{ useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
