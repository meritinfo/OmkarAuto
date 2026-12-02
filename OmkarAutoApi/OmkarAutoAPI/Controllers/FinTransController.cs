using FinTrans.Business;
using FinTrans.Models;
using FleetMasters.Business;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using Shared.Models;
using SqlHelper.Models;
using System;
using System.IO;
using System.Threading.Tasks;



namespace OmkarAutoAPI.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class FinTransController : ControllerBase
    {
        private readonly IOptions<DBModel> dbconnection;
        readonly ICashReceiptPaymentsBusiness cashReceiptPaymentsBusiness;
        readonly IGstPurchaseMstBusiness gstPurchaseMstBusiness;
        readonly IBankReconcilationBusiness bankReconcilationBusiness;
        readonly IOpBrsEntryBusiness opBrsEntryBusiness;
        readonly ICustWizardBusiness custWizardBusiness;
        readonly IFinRptBusiness ledgerRptBusiness;
        readonly IBalanceBusiness balanceBusiness;
        readonly IPlTransferBusiness plTransferBusiness;
        readonly IICICIApiBusiness iICICIApiBusiness;
        readonly ITdsPayableEntryBusiness tdsPayableEntryBusiness;


        public FinTransController(IOptions<DBModel> _dbconnection,
            ICashReceiptPaymentsBusiness _cashReceiptPaymentsBusiness,
            IGstPurchaseMstBusiness _gstPurchaseMstBusiness,
            IBankReconcilationBusiness _bankReconcilationBusiness,
            IOpBrsEntryBusiness _opBrsEntryBusiness, 
            ICustWizardBusiness _custWizardBusiness,
            IFinRptBusiness _ledgerRptBusiness,
            IBalanceBusiness _balanceBusiness,
            IPlTransferBusiness _plTransferBusiness,
            IICICIApiBusiness _iICICIApiBusiness,
            ITdsPayableEntryBusiness _tdsPayableEntryBusiness
            )
        {
            dbconnection = _dbconnection;
            cashReceiptPaymentsBusiness = _cashReceiptPaymentsBusiness;
            gstPurchaseMstBusiness= _gstPurchaseMstBusiness;
            bankReconcilationBusiness =_bankReconcilationBusiness;
            opBrsEntryBusiness = _opBrsEntryBusiness;
            custWizardBusiness = _custWizardBusiness;
            ledgerRptBusiness = _ledgerRptBusiness;
            balanceBusiness = _balanceBusiness;
            plTransferBusiness=_plTransferBusiness;
            iICICIApiBusiness = _iICICIApiBusiness;
            tdsPayableEntryBusiness = _tdsPayableEntryBusiness;
        }
        /// <summary>

        /// </summary>
        /// <param name="FinAccountsMasterModel"></param>
        [HttpPost("CashReceiptPaymentsSave")]
        public async Task<IActionResult> CashReceiptpaymentsSave(CashReceiptPaymentsModel cashReceiptPaymentsModel)
        {
            if (cashReceiptPaymentsModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.CashReceiptPaymentsSave(cashReceiptPaymentsModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetCashReceiptPaymentsList")]
        public async Task<IActionResult> GetCashReceiptPaymentsList(BankCashListFilterModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetCashReceiptPaymentsList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCashBookDetailList")]
        public async Task<IActionResult> GetCashBookDetailList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetCashBookDetailList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTrailBalDetailList")]
        public async Task<IActionResult> GetTrailBalDetailList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetTrailBalDetailList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("FinDocReIndexUpdate")]
        public async Task<IActionResult> FinDocReIndexUpdate(CashReceiptPaymentsModel cashReceiptPaymentsModel)
        {
            if (cashReceiptPaymentsModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.FinDocReIndexUpdate(cashReceiptPaymentsModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetFinDocSeries")]
        public async Task<IActionResult> GetFinDocSeries()
        {
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetFinDocSeries();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetFinDocType")]
        public async Task<IActionResult> GetFinDocType()
        {
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetFinDocType();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetBankBookDetailList")]
        public async Task<IActionResult> GetBankBookDetailList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetBankBookDetailList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetLedgerDetailList")]
        public async Task<IActionResult> GetLedgerDetailList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetLedgerDetailList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetFinRefTypes")]
        public async Task<IActionResult> GetFinRefTypes()
        {            
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetFinRefTypes();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
       

        [HttpPost("GetOpBrsEntryList")]
        public async Task<IActionResult> GetOpBrsEntryList(PageRequest request)
        {
            try
            {
                var result = await opBrsEntryBusiness.GetOpBrsEntryList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCustWizardList")]
        public async Task<IActionResult> GetCustWizardList(PageRequest request)
        {
            try
            {
                var result = await custWizardBusiness.GetCustWizardList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("OpBrsEntrySave")]
        public async Task<IActionResult> OpBrsEntrySave(BrsEntryModel brsEntryModel)
        {
            if (brsEntryModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await opBrsEntryBusiness.OpBrsEntrySave(brsEntryModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CustWizardSave")]
        public async Task<IActionResult> CustWizardSave(CustWizardModel custWizardModel)
        {
            if (custWizardModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await custWizardBusiness.CustWizardSave(custWizardModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCustWizardDetail")]
        public async Task<IActionResult> GetCustWizardDetail()
        {
            try
            {
                var result = await custWizardBusiness.GetCustWizardDetail();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetCustCreditAc")]
        public async Task<IActionResult> GetCustCreditAc(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await custWizardBusiness.GetCustCreditAc(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CashReceiptPaymentsDelete")]
        public async Task<IActionResult> CashReceiptPaymentsDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.CashReceiptPaymentsDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetCashReceiptPaymentInnerGridList")]
        public async Task<IActionResult> GetCashReceiptPaymentInnerGridList(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetCashReceiptPaymentInnerGridList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetCashBankAccountList")]
        public async Task<IActionResult> GetCashBankAccountList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetCashBankAccountList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetNextDocNo")]
        public async Task<IActionResult> GetNextDocNo(DocNoFilterModel docNoFilter)
        {
            if (docNoFilter == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetNextDocNo(docNoFilter);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GstPurchageDelete")]
        public async Task<IActionResult> GstPurchageDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await gstPurchaseMstBusiness.GstPurchageDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetGstPurchaseList")]
        public async Task<IActionResult> GetGstPurchaseList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await gstPurchaseMstBusiness.GetGstPurchaseList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        
        [HttpPost("GetGstPurchaseInnerGridList")]
        public async Task<IActionResult> GetGstPurchaseInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await gstPurchaseMstBusiness.GetGstPurchaseInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GstPurchaseMstSave")]
        public async Task<IActionResult> GstPurchaseMstSave()
        {
            try
            {
                var attatchFile1 = HttpContext.Request.Form.Files["attatchFile1"];
                var attatchFile2 = HttpContext.Request.Form.Files["attatchFile2"];

                GstPurchaseMstModel gstPurchaseMstModel = JsonConvert.DeserializeObject<GstPurchaseMstModel>(HttpContext.Request.Form["datadetails"]);
                gstPurchaseMstModel.AttatchFile1="";
                gstPurchaseMstModel.AttatchFile2="";

                if (attatchFile1 != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(attatchFile1.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(attatchFile1.FileName);
                    var pathToSave = Path.Combine(dbconnection.Value.UploadFolderPath, "upload/gstpurchase/attatchFile1");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await attatchFile1.CopyToAsync(fileStream);
                        gstPurchaseMstModel.AttatchFile1 = imageName;
                    }
                }
                if (attatchFile2 != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(attatchFile2.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(attatchFile2.FileName);
                    var pathToSave = Path.Combine(dbconnection.Value.UploadFolderPath, "upload/gstpurchase/attatchFile2");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await attatchFile2.CopyToAsync(fileStream);
                        gstPurchaseMstModel.AttatchFile2 = imageName;
                    }
                }

                var result = await gstPurchaseMstBusiness.GstPurchaseMstSave(gstPurchaseMstModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetGstVendorList")]
        public async Task<IActionResult> GetGstVendorList()
        {
            try
            {
                var result = await gstPurchaseMstBusiness.GetGstVendorList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetGstTdsAcList")]
        public async Task<IActionResult> GetGstTdsAcList()
        {
            try
            {
                var result = await gstPurchaseMstBusiness.GetGstTdsAcList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("BankReconcilationSave")]
        public async Task<IActionResult> BankReconcilationSave(BankReconcilationListModel bankRecListModel)
        {
            if (bankRecListModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await bankReconcilationBusiness.BankReconcilationSave(bankRecListModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetBankReconcileGridList")]
        public async Task<IActionResult> GetBankReconcileGridList(BankRecFilterModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await bankReconcilationBusiness.GetBankReconcileGridList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetBankAcList2")]
        public async Task<IActionResult> GetBankAcList()
        {
            try
            {
                var result = await opBrsEntryBusiness.GetBankAcList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("OpBrsEntryDelete")]
        public async Task<IActionResult> OpBrsEntryDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await opBrsEntryBusiness.OpBrsEntryDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
       
        [HttpPost("GetBankDebitAcList")]
        public async Task<IActionResult> GetBankDebitAcList()
        {
            try
            {
                var result = await opBrsEntryBusiness.GetBankDebitAcList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetBankacList")]
        public async Task<IActionResult> GetBankacList()
        {
            try
            {
                var result = await bankReconcilationBusiness.GetBankacList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CashBookReport")]
        public async Task<IActionResult> CashBookReport(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.CashBookReport(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetLedgerList")]
        public async Task<IActionResult> GetLedgerList()
        {
            try
            {
                var result = await ledgerRptBusiness.GetLedgerList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetGstSalesRegisterRptList")]
        public async Task<IActionResult> GetGstSalesRegisterRptList(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetGstSalesRegisterRptList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetGstSalesRegisterExcel")]
        public async Task<IActionResult> GetGstSalesRegisterRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetGstSalesRegisterRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetLedgerRptList")]
        public async Task<IActionResult> GetLedgerRptList(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetLedgerRptList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("BrokerLedgerPrint")]
        public async Task<IActionResult> BrokerLedgerPrint(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.BrokerLedgerPrint(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetLedgerRptExcel")]
        public async Task<IActionResult> GetLedgerRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetLedgerRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetLedgerRptNewExcel")]
        public async Task<IActionResult> GetLedgerRptNewExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetLedgerRptNewExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetMultipleLedgerRptExcel")]
        public async Task<IActionResult> GetMultipleLedgerRptExcel(RepReqModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetMultipleLedgerRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetAnnexureRptExcel")]
        public async Task<IActionResult> GetAnnexureRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetAnnexureRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetLedgerRptPdf")]
        public async Task<IActionResult> GetLedgerRptPdf(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetLedgerRptPdf(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetMultipleLedgerRptPdf")]
        public async Task<IActionResult> GetMultipleLedgerRptPdf(RepReqModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetMultipleLedgerRptPdf(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetAnnexureRptPdf")]
        public async Task<IActionResult> GetAnnexureRptPdf(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetAnnexureRptPdf(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetReportMenuList")]
        public async Task<IActionResult> GetReportMenuList()
        {

            try
            {
                var result = await ledgerRptBusiness.GetReportMenuList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetBankBookRptList")]
        public async Task<IActionResult> GetBankBookRptList(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetBankBookRptList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetBankBookRptExcel")]
        public async Task<IActionResult> GetBankBookRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetBankBookRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetBRSRptExcel")]
        public async Task<IActionResult> GetBRSRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetBRSRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetMonthlyPerformanceExcel")]
        public async Task<IActionResult> GetMonthlyPerformanceExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetMonthlyPerformanceExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetBalanceAsPerBooks")]
        public async Task<IActionResult> GetBalanceAsPerBooks(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetBalanceAsPerBooks(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("BankBookPrint")]
        public async Task<IActionResult> BankBookPrint(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.BankBookPrint(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetBankBookRptPdf")]
        public async Task<IActionResult> GetBankBookRptPdf(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetBankBookRptPdf(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetFinDocDetails")]
        public async Task<IActionResult> GetFinDocDetails(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetFinDocDetails(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckSubLedgerExists")]
        public async Task<IActionResult> CheckSubLedgerExists(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.CheckSubLedgerExists(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetCashReceiptPaymentsExcel")]
        public async Task<IActionResult> GetCashReceiptPaymentsExcel(BankCashListFilterModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetCashReceiptPaymentsExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("TrailBalancePrint")]
        public async Task<IActionResult> TrailBalancePrint(RepReqModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await balanceBusiness.TrailBalancePrint(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetOpeningBalanceExcel")]
        public async Task<IActionResult> GetOpeningBalanceExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await balanceBusiness.GetOpeningBalanceExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetAsOnDateExcel")]
        public async Task<IActionResult> GetAsOnDateExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await balanceBusiness.GetAsOnDateExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetAsOnDateDetailsExcel")]
        public async Task<IActionResult> GetAsOnDateDetailsExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await balanceBusiness.GetAsOnDateDetailsExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetAsOnDateDetailsGroupExcel")]
        public async Task<IActionResult> GetAsOnDateDetailsGroupExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await balanceBusiness.GetAsOnDateDetailsGroupExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetGivenPeriodExcel")]
        public async Task<IActionResult> GetGivenPeriodExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await balanceBusiness.GetGivenPeriodExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetMonthlyBookingRptExcel")]
        public async Task<IActionResult> GetMonthlyBookingRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetMonthlyBookingRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetMonthlyLorryHireRptExcel")]
        public async Task<IActionResult> GetMonthlyLorryHireRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetMonthlyLorryHireRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetMonthlyAdminExpRptExcel")]
        public async Task<IActionResult> GetMonthlyAdminExpRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetMonthlyAdminExpRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("PlTransferList")]
        public async Task<IActionResult> PlTransferList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await  plTransferBusiness.PlTransferList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("PLTransferSave")]
        public async Task<IActionResult> PLTransferSave(PlTransferModel plTransfer)
        {
            if (plTransfer == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await plTransferBusiness.PLTransferSave(plTransfer);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetJvPrintPdf")]
        public async Task<IActionResult> GetJvPrintPdf(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetJvPrintPdf(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDayBookDetailRptList")]
        public async Task<IActionResult> GetDayBookDetailRptList(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetDayBookDetailRptList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDayBookDetailRptExcel")]
        public async Task<IActionResult> GetDayBookDetailRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ledgerRptBusiness.GetDayBookDetailRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetReconTrialBalRptExcel")]
        public async Task<IActionResult> GetReconTrialBalRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await cashReceiptPaymentsBusiness.GetReconTrialBalRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDataList")]
        public async Task<IActionResult> GetDataList()
        {
            try
            {
                var result = await iICICIApiBusiness.GetDataList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTdsDedEntryList")]
        public async Task<IActionResult> GetTdsDedEntryList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tdsPayableEntryBusiness.GetTdsDedEntryList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTdsDedEntryInnerGridList")]
        public async Task<IActionResult> GetTdsDedEntryInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tdsPayableEntryBusiness.GetTdsDedEntryInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("TdsDedEntrySave")]
        public async Task<IActionResult> TdsDedEntrySave(TdsPayableEntryModel tdsPayableEntry)
        {
            if (tdsPayableEntry == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tdsPayableEntryBusiness.TdsDedEntrySave(tdsPayableEntry);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("TdsDedEntryDelete")]
        public async Task<IActionResult> TdsDedEntryDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tdsPayableEntryBusiness.TdsDedEntryDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTdsSectionList")]
        public async Task<IActionResult> GetTdsSectionList()
        {
            try
            {
                var result = await tdsPayableEntryBusiness.GetTdsSectionList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
    }
}

