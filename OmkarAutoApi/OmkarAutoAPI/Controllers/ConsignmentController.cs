using Consignment.Business;
using Microsoft.AspNetCore.Authorization;
using Consignment.Models;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System;
using Shared.Models;
using Newtonsoft.Json;
using System.IO;
using Microsoft.Extensions.Options;
using SqlHelper.Models;
using Microsoft.AspNetCore.Http;


namespace OmkarAutoAPI.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class ConsignmentController : ControllerBase
    {
        private readonly IOptions<DBModel> dbconnection;
        readonly IConsignmentBusiness consignmentBusiness;
        readonly IMrBusiness mrBusiness;
        readonly ICreditNoteEntryBusiness creditNoteEntryBusiness;
        readonly IDebitNoteEntryBusiness debitNoteEntryBusiness;
        public ConsignmentController(IOptions<DBModel> _dbconnection,
            IConsignmentBusiness _consignmentBusiness,
            IMrBusiness _mrBusiness,
            ICreditNoteEntryBusiness _creditNoteEntryBusiness,
            IDebitNoteEntryBusiness _debitNoteEntryBusiness)
        {
            dbconnection = _dbconnection;
            consignmentBusiness = _consignmentBusiness;
            mrBusiness = _mrBusiness;
            creditNoteEntryBusiness = _creditNoteEntryBusiness;
            debitNoteEntryBusiness = _debitNoteEntryBusiness;
        }

        [HttpPost("ChkMandatoryRequired")]
        public async Task<IActionResult> ChkMandatoryRequired(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consignmentBusiness.ChkMandatoryRequired(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDefaultValues")]
        public async Task<IActionResult> GetDefaultValues(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consignmentBusiness.GetDefaultValues(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckVehicleNo")]
        public async Task<IActionResult> CheckVehicleNo(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consignmentBusiness.CheckVehicleNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckTruckNo")]
        public async Task<IActionResult> CheckTruckNo(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consignmentBusiness.CheckTruckNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTruckMasterMandatoryYN")]
        public async Task<IActionResult> GetTruckMasterMandatoryYN()
        {
            try
            {
                var result = await consignmentBusiness.GetTruckMasterMandatoryYN();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleApiDataYN")]
        public async Task<IActionResult> GetVehicleApiDataYN()
        {
            try
            {
                var result = await consignmentBusiness.GetVehicleApiDataYN();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        /// </summary>
        [HttpPost("GetRateList")]
        public async Task<IActionResult> GetRateList()
        {
            try
            {
                var result = await consignmentBusiness.GetRateList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        /// </summary>
        [HttpPost("GetClassList")]
        public async Task<IActionResult> GetClassList()
        {
            try
            {
                var result = await consignmentBusiness.GetClassList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetContentList")]
        public async Task<IActionResult> GetContentList()
        {
            try
            {
                var result = await consignmentBusiness.GetContentList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDeliveryType")]
        public async Task<IActionResult> GetDeliveryType()
        {
            try
            {
                var result = await consignmentBusiness.GetDeliveryType();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleNoList")]
        public async Task<IActionResult> GetVehicleNoList()
        {
            try
            {
                var result = await consignmentBusiness.GetVehicleNoList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTransTypeList")]
        public async Task<IActionResult> GetTransTypeList()
        {
            try
            {
                var result = await consignmentBusiness.GetTransTypeList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleIdList")]
        public async Task<IActionResult> GetVehicleIdList()
        {
            try
            {
                var result = await consignmentBusiness.GetVehicleIdList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetLocationList")]
        public async Task<IActionResult> GetLocationList()
        {
            try
            {
                var result = await consignmentBusiness.GetLocationList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetPanValidationYn")]
        public async Task<IActionResult> GetPanValidationYn()
        {
            try
            {
                var result = await consignmentBusiness.GetPanValidationYn();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTdsCalcYn")]
        public async  Task<IActionResult> GetTdsCalcYn()
        {
            try
            {
                var result = await consignmentBusiness.GetTdsCalcYn();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDefineRate")]
        public async Task<IActionResult> GetDefineRate(ReportRequestModel cn)
        {
            if (cn == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consignmentBusiness.GetDefineRate(cn);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetGstByList")]
        public async Task<IActionResult> GetGstByList()
        {
            try
            {
                var result = await consignmentBusiness.GetGstByList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetFreightList")]
        public async Task<IActionResult> GetFreightList()
        {
            try
            {
                var result = await consignmentBusiness.GetFreightList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }       


        [HttpPost("GetMrMstList")]
        public async Task<IActionResult> GetMrMstList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await mrBusiness.GetMrMstList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetMrNo")]
        public async Task<IActionResult> GetMrNo(RequestModel request)
        {
            try
            {
                var result = await mrBusiness.GetMrNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetPartyGroupList")]
        public async Task<IActionResult> GetPartyGroupList()
        {
            try
            {
                var result = await mrBusiness.GetPartyGroupList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetOnAcMrSearchList")]
        public async Task<IActionResult> GetOnAcMrSearchList(DropDownListModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await mrBusiness.GetOnAcMrSearchList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetBillLRSearchDtls")]
        public async Task<IActionResult> GetBillLRSearchDtls(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await mrBusiness.GetBillLRSearchDtls(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetMrInnerGridList")]
        public async Task<IActionResult> GetMrInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await mrBusiness.GetMrInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("MrMstDelete")]
        public async Task<IActionResult> MrMstDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await mrBusiness.MrMstDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("MrMstSave")]
        public async Task<IActionResult> MrMstSave(MrModel mr)
        {
            if (mr == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await mrBusiness.MrMstSave(mr);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetFcmRcmConfig")]
        public async Task<IActionResult> GetFcmRcmConfig()
        {
            try
            {
                var result = await consignmentBusiness.GetFcmRcmConfig();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetGstLrConfig")]
        public async Task<IActionResult> GetGstLrConfig()
        {
            try
            {
                var result = await consignmentBusiness.GetGstLrConfig();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }     
        [HttpPost("GetCreditNoteList")]
        public async Task<IActionResult> GetCreditNoteList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await creditNoteEntryBusiness.GetCreditNoteList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CreditNoteEntrySave")]
        public async Task<IActionResult> CreditNoteEntrySave(CreditNoteEntryModel creditNoteEntryModel)
        {
            if (creditNoteEntryModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await creditNoteEntryBusiness.CreditNoteEntrySave(creditNoteEntryModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CreditNoteDelete")]
        public async Task<IActionResult> CreditNoteDelete(RequestModel requestModel)
        { 
            if (requestModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await creditNoteEntryBusiness.CreditNoteDelete(requestModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCreditNoteBillDetails")]
        public async Task<IActionResult> GetCreditNoteBillDetails(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await creditNoteEntryBusiness.GetCreditNoteBillDetails(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCreditNoteSlNo")]
        public async Task<IActionResult> GetCreditNoteSlNo(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await creditNoteEntryBusiness.GetCreditNoteSlNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDebitNoteList")]
        public async Task<IActionResult> GetDebitNoteList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await debitNoteEntryBusiness.GetDebitNoteList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("DebitNoteEntrySave")]
        public async Task<IActionResult> DebitNoteEntrySave(DebitNoteEntryModel debitNoteEntryModel)
        {
            if (debitNoteEntryModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await debitNoteEntryBusiness.DebitNoteEntrySave(debitNoteEntryModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("DebitNoteDelete")]
        public async Task<IActionResult> DebitNoteDelete(RequestModel requestModel)
        {
            if (requestModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await debitNoteEntryBusiness.DebitNoteDelete(requestModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDebitSlNo")]
        public async Task<IActionResult> GetDebitSlNo(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await debitNoteEntryBusiness.GetDebitSlNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDocAutoGenNo")]
        public async Task<IActionResult> GetDocAutoGenNo(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consignmentBusiness.GetDocAutoGenNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateDocNo")]
        public async Task<IActionResult> CheckDuplicateDocNo(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consignmentBusiness.CheckDuplicateDocNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

    }




}

