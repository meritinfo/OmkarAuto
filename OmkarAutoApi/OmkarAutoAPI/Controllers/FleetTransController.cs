using FleetMasters.Business;
using FleetTrans.Business;
using FleetTrans.Models;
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
    public class FleetTransController : ControllerBase
    {
        private readonly IOptions<DBModel> dbconnection;
        readonly IDocRenewalEntryBusiness docRenewalEntryBusiness;
        readonly ITyrePurchaseMasterBusiness tyrePurchaseMasterBusiness;
        readonly ITyreActivateMasterBusiness tyreActivateMasterBusiness;
        readonly ITyreDeActivateMasterBusiness tyreDeActivateMasterBusiness;
        readonly ITyreRegroupIssueMasterBusiness tyreRegroupIssueMasterBusiness;
        readonly ITyreRegroupRecdMasterBusiness tyreRegroupRecdMasterBusiness;
        readonly ITyreSalesMasterBusiness tyreSalesMasterBusiness;
        readonly IVehicleRepMaintMasterBusiness vehicleRepMaintMasterBusiness;
        readonly ISparesPurchaseMasterBusiness sparesPurchaseMasterBusiness;   
        readonly IFleetRptBusiness fleetRptBusiness;
        readonly IVendorPmtBusiness vendorPmtBusiness;

        public FleetTransController(IOptions<DBModel> _dbconnection,
            IDocRenewalEntryBusiness _DocRenewalEntryBusiness,
            ITyrePurchaseMasterBusiness _tyrePurchaseMasterBusiness,
            ITyreActivateMasterBusiness _tyreActivateMasterBusiness,
            ITyreDeActivateMasterBusiness _tyreDeActivateMasterBusiness,
            ITyreRegroupIssueMasterBusiness _tyreRegroupIssueMasterBusiness,
            ITyreRegroupRecdMasterBusiness _tyreRegroupRecdMasterBusiness,
            ITyreSalesMasterBusiness _tyreSalesMasterBusiness,
            IVehicleRepMaintMasterBusiness _vehicleRepMaintMasterBusiness,
            ISparesPurchaseMasterBusiness _sparesPurchaseMasterBusiness,
            IFleetRptBusiness _fleetRptBusiness,
            IVendorPmtBusiness _vendorPmtBusiness,
            IGodownStockBusiness _godownStockBusiness)
        {
            dbconnection = _dbconnection;
            docRenewalEntryBusiness = _DocRenewalEntryBusiness;
            tyrePurchaseMasterBusiness = _tyrePurchaseMasterBusiness;
            tyreActivateMasterBusiness = _tyreActivateMasterBusiness;
            tyreDeActivateMasterBusiness = _tyreDeActivateMasterBusiness;
            tyreRegroupIssueMasterBusiness = _tyreRegroupIssueMasterBusiness;
        }


        [HttpPost("DocRenewalEntryDetailsSave")]
        public async Task<IActionResult> DocRenewalEntryDetailsSave()
        {
            try
            {
                var attach1 = HttpContext.Request.Form.Files["attach1"];
                var attach2 = HttpContext.Request.Form.Files["attach2"];

                DocRenewalEntryModel docRenewalEntryModel = JsonConvert.DeserializeObject<DocRenewalEntryModel>(HttpContext.Request.Form["datadetails"]);
                docRenewalEntryModel.Attach1 = "";
                docRenewalEntryModel.Attach2 = "";

                if (attach1 != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(attach1.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(attach1.FileName);
                    var pathToSave = Path.Combine(dbconnection.Value.UploadFolderPath, "upload/docrenewal/attach1");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await attach1.CopyToAsync(fileStream);
                        docRenewalEntryModel.Attach1 = imageName;
                    }
                }
                if (attach2 != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(attach2.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(attach2.FileName);
                    var pathToSave = Path.Combine(dbconnection.Value.UploadFolderPath, "upload/docrenewal/attach2");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await attach2.CopyToAsync(fileStream);
                        docRenewalEntryModel.Attach2 = imageName;
                    }
                }


                var result = await docRenewalEntryBusiness.DocRenewalEntryDetailsSave(docRenewalEntryModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("DocRenewalEntryDetailsDelete")]
        public async Task<IActionResult> DocRenewalEntryDetailsDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await docRenewalEntryBusiness.DocRenewalEntryDetailsDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDocRenewalEntryList")]
        public async Task<IActionResult> GetDocRenewalEntryList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await docRenewalEntryBusiness.GetDocRenewalEntryList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDocRenewalList")]
        public async Task<IActionResult> GetDocRenewalList()
        {
            try
            {
                var result = await docRenewalEntryBusiness.GetDocRenewalList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetPaymentCreditAcList")]
        public async Task<IActionResult> GetPaymentCreditAcList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await docRenewalEntryBusiness.GetPaymentCreditAcList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("ChkDocrenewalValidity")]
        public async Task<IActionResult> ChkDocrenewalValidity(DocRenewalEntryModel docRenewalEntryModel)
        {
            if (docRenewalEntryModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await docRenewalEntryBusiness.ChkDocrenewalValidity(docRenewalEntryModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDocRenewalRPTList")]
        public async Task<IActionResult> GetDocRenewalRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetDocRenewalRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ExcelDocRenewalRptList")]
        public async Task<IActionResult> ExcelDocRenewalRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.ExcelDocRenewalRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTripPaymentsCreditList")]
        public async Task<IActionResult> GetTripPaymentsCreditList()
        {
            try
            {
                var result = await fleetRptBusiness.GetTripPaymentsCreditList();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("TyrePurchaseMasterSave")]
        public async Task<IActionResult> TyrePurchaseMasterSave()
        {
            try
            {

                var refDocAttachedImage = HttpContext.Request.Form.Files["refDocAttachedImage"];

                TyrePurchaseMasterModel tyrePurchaseMasterModel = JsonConvert.DeserializeObject<TyrePurchaseMasterModel>(HttpContext.Request.Form["datadetails"]);
                tyrePurchaseMasterModel.RefDocAttachedImage = "";

                if (refDocAttachedImage != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(refDocAttachedImage.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(refDocAttachedImage.FileName);
                   
                    var pathToSave = System.IO.Path.Combine(dbconnection.Value.UploadFolderPath, "upload/tyrePurchase/refDocAttachedImage/");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await refDocAttachedImage.CopyToAsync(fileStream);
                        tyrePurchaseMasterModel.RefDocAttachedImage = imageName;
                    }
                }
                var result = await tyrePurchaseMasterBusiness.TyrePurchaseMasterSave(tyrePurchaseMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyrePurchaseMasterList")]
        public async Task<IActionResult> GetTyrePurchaseMasterList(PageFromDtToDtRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePurchaseMasterBusiness.GetTyrePurchaseMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("TyrePurchaseMasterDelete")]
        public async Task<IActionResult> TyrePurchaseMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePurchaseMasterBusiness.TyrePurchaseMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ChkTyreNoDuplicate")]
        public async Task<IActionResult> ChkTyreNoDuplicate(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePurchaseMasterBusiness.ChkTyreNoDuplicate(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyrePurchaseMasterInnerGridList")]
        public async Task<IActionResult> GetTyrePurchaseMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePurchaseMasterBusiness.GetTyrePurchaseMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreBrandList")]
        public async Task<IActionResult> GetTyreBrandList()
        {
            try
            {
                var result = await tyrePurchaseMasterBusiness.GetTyreBrandList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetSparesBrandList")]
        public async Task<IActionResult> GetSparesBrandList()
        {
            try
            {
                var result = await sparesPurchaseMasterBusiness.GetSparesBrandList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetSparesList")]
        public async Task<IActionResult> GetSparesList()
        {
            try
            {
                var result = await sparesPurchaseMasterBusiness.GetSparesList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetModelList")]
        public async Task<IActionResult> GetModelList()
        {
            try
            {
                var result = await tyrePurchaseMasterBusiness.GetModelList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetVendorList")]
        public async Task<IActionResult> GetVendorList()
        {
            try
            {
                var result = await tyrePurchaseMasterBusiness.GetVendorList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetVendorDetails")]
        public async Task<IActionResult> GetVendorDetails(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePurchaseMasterBusiness.GetVendorDetails(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("TyreActivateMasterSave")]
        public async Task<IActionResult> TyreActivateMasterSave(TyreActivateMasterModel tyreActivateMasterModel)
        {
            if (tyreActivateMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.TyreActivateMasterSave(tyreActivateMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreActivateMasterList")]
        public async Task<IActionResult> GetTyreActivateMasterList(PageFromDtToDtRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.GetTyreActivateMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("TyreActivateMasterDelete")]
        public async Task<IActionResult> TyreActivateMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.TyreActivateMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreActivateMasterInnerGridList")]
        public async Task<IActionResult> GetTyreActivateMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.GetTyreActivateMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyrePositionList")]
        public async Task<IActionResult> GetTyrePositionList()
        {
            try
            {
                var result = await tyreActivateMasterBusiness.GetTyrePositionList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleTyrePositionList")]
        public async Task<IActionResult> GetVehicleTyrePositionList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.GetVehicleTyrePositionList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleNoOfTyres")]
        public async Task<IActionResult> GetVehicleNoOfTyres(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.GetVehicleNoOfTyres(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetBrandTyreNoList")]
        public async Task<IActionResult> GetBrandTyreNoList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.GetBrandTyreNoList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreNoCostAmt")]
        public async Task<IActionResult> GetTyreNoCostAmt(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreActivateMasterBusiness.GetTyreNoCostAmt(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("TyreDeActivateMasterSave")]
        public async Task<IActionResult> TyreDeActivateMasterSave(TyreDeActivateMasterModel tyreDeActivateMasterModel)
        {
            if (tyreDeActivateMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreDeActivateMasterBusiness.TyreDeActivateMasterSave(tyreDeActivateMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreDeActivateMasterList")]
        public async Task<IActionResult> GetTyreDeActivateMasterList(PageFromDtToDtRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreDeActivateMasterBusiness.GetTyreDeActivateMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("TyreDeActivateMasterDelete")]
        public async Task<IActionResult> TyreDeActivateMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreDeActivateMasterBusiness.TyreDeActivateMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyredeactivateVehicleTyreList")]
        public async Task<IActionResult> GetTyredeactivateVehicleTyreList(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreDeActivateMasterBusiness.GetTyredeactivateVehicleTyreList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreDeActivateMasterInnerGridList")]
        public async Task<IActionResult> GetTyreDeActivateMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreDeActivateMasterBusiness.GetTyreDeActivateMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("TyreRegroupIssueMasterSave")]
        public async Task<IActionResult> TyreRegroupIssueMasterSave(TyreRegroupIssueMasterModel tyreRegroupIssueMasterModel)
        {
            if (tyreRegroupIssueMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreRegroupIssueMasterBusiness.TyreRegroupIssueMasterSave(tyreRegroupIssueMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreRegroupIssueMasterList")]
        public async Task<IActionResult> GetTyreRegroupIssueMasterList(PageFromDtToDtRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreRegroupIssueMasterBusiness.GetTyreRegroupIssueMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("TyreRegroupIssueMasterDelete")]
        public async Task<IActionResult> TyreRegroupIssueMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreRegroupIssueMasterBusiness.TyreRegroupIssueMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetRegroupIssueMasterInnerGridList")]
        public async Task<IActionResult> GetTyreRegroupIssueMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreRegroupIssueMasterBusiness.GetTyreRegroupIssueMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        ///////////////
        [HttpPost("TyreRegroupRecdMasterSave")]
        public async Task<IActionResult> TyreRegroupRecdMasterSave()
        {
            try
            {
                var attachConfirmDoc = HttpContext.Request.Form.Files["attatchFile"];

                TyreRegroupRecdMasterModel tyreRegroupRecdMasterModel = JsonConvert.DeserializeObject<TyreRegroupRecdMasterModel>(HttpContext.Request.Form["datadetails"]);

                if (attachConfirmDoc != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(attachConfirmDoc.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(attachConfirmDoc.FileName);
                    var pathToSave = Path.Combine(dbconnection.Value.UploadFolderPath, "upload/loadmemo");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await attachConfirmDoc.CopyToAsync(fileStream);
                        tyreRegroupRecdMasterModel.AttatchFile = imageName;
                    }
                }
                var result = await tyreRegroupRecdMasterBusiness.TyreRegroupRecdMasterSave(tyreRegroupRecdMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreRegroupRecdMasterList")]
        public async Task<IActionResult> GetTyreRegroupRecdMasterList(PageFromDtToDtRequest request)
        {
            try
            {
                var result = await tyreRegroupRecdMasterBusiness.GetTyreRegroupRecdMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }


        }
        [HttpPost("TyreRegroupRecdMasterDelete")]
        public async Task<IActionResult> TyreRegroupRecdMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreRegroupRecdMasterBusiness.TyreRegroupRecdMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreRegroupRecdMasterInnerGridList")]
        
        public async Task<IActionResult> GetTyreRegroupRecdMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreRegroupRecdMasterBusiness.GetTyreRegroupRecdMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreRegroupRecdMasterSearchList")]
        public async Task<IActionResult> GetTyreRegroupRecdMasterSearchList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreRegroupRecdMasterBusiness.GetTyreRegroupRecdMasterSearchList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("TyreSalesMasterSave")]
        public async Task<IActionResult> TyreSalesMasterSave(TyreSalesMasterModel tyreSalesMasterModel)
        {
            if (tyreSalesMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreSalesMasterBusiness.TyreSalesMasterSave(tyreSalesMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreSalesMasterList")]
        public async Task<IActionResult> GetTyreSalesMasterList(PageFromDtToDtRequest request)
        {
            try
            {
                var result = await tyreSalesMasterBusiness.GetTyreSalesMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }


        }
        [HttpPost("GetTyreSalesMasterInnerGridList")]
        public async Task<IActionResult> GetTyreSalesMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreSalesMasterBusiness.GetTyreSalesMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("TyreSalesMasterDelete")]
        public async Task<IActionResult> TyreSalesMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreSalesMasterBusiness.TyreSalesMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCustomerList")]
        public async Task<IActionResult> GetCustomerList()
        {
            try
            {
                var result = await tyreSalesMasterBusiness.GetCustomerList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCustomerDetailList")]
        public async Task<IActionResult> GetCustomerDetailList(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreSalesMasterBusiness.GetCustomerDetailList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("VehicleRepMaintMasterSave")]
        public async Task<IActionResult> VehicleRepMaintMasterSave()
        {
            try
            {
                var refDocAttachedImage = HttpContext.Request.Form.Files["refDocAttachedImage"];

                VehicleRepMaintMasterModel vehicleRepMaintMasterModel = JsonConvert.DeserializeObject<VehicleRepMaintMasterModel>(HttpContext.Request.Form["datadetails"]);
                vehicleRepMaintMasterModel.RefDocAttachedImage = "";

                if (refDocAttachedImage != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(refDocAttachedImage.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(refDocAttachedImage.FileName);

                    var pathToSave = System.IO.Path.Combine(dbconnection.Value.UploadFolderPath, "upload/vehicleRepair/refDocAttachedImage/");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }

                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await refDocAttachedImage.CopyToAsync(fileStream);
                        vehicleRepMaintMasterModel.RefDocAttachedImage = imageName;
                    }
                }
                var result = await vehicleRepMaintMasterBusiness.VehicleRepMaintMasterSave(vehicleRepMaintMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
       
        [HttpPost("GetMaintanenceList")]
        public async Task<IActionResult> GetMaintanenceList()
        {
            try
            {
                var result = await vehicleRepMaintMasterBusiness.GetMaintanenceList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleRepMaintMasterList")]
        public async Task<IActionResult> GetVehicleRepMaintMasterList(PageFromDtToDtRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vehicleRepMaintMasterBusiness.GetVehicleRepMaintMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleRepairPrintPdf")]
        public async Task<IActionResult> GetVehicleRepairPrintPdf(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vehicleRepMaintMasterBusiness.GetVehicleRepairPrintPdf(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetSpareStockAvailable")]
        public async Task<IActionResult> GetSpareStockAvailable(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vehicleRepMaintMasterBusiness.GetSpareStockAvailable(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }


        }

        [HttpPost("GetVehicleRepMaintMasterInnerGridList")]
        public async Task<IActionResult>  GetVehicleRepMaintMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vehicleRepMaintMasterBusiness.GetVehicleRepMaintMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("VehicleRepMaintMasterDelete")]
        public async Task<IActionResult> VehicleRepMaintMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vehicleRepMaintMasterBusiness.VehicleRepMaintMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetSparesPurchaseMasterList")]
        public async Task<IActionResult> GetSparesPurchaseMasterList(PageFromDtToDtRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesPurchaseMasterBusiness.GetSparesPurchaseMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetSparesPurchaseMasterInnerGridList")]
        public async Task<IActionResult> GetSparesPurchaseMasterInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesPurchaseMasterBusiness.GetSparesPurchaseMasterInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("SparesPurchaseMasterDelete")]
        public async Task<IActionResult> SparesPurchaseMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesPurchaseMasterBusiness.SparesPurchaseMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("SparesPurchaseMasterSave")]
        public async Task<IActionResult> SparesPurchaseMasterSave()
        {
           
            try
            {

                var refDocAttachedImage = HttpContext.Request.Form.Files["refDocAttachedImage"];

                SparesPurchaseMasterModel sparesPurchaseMasterModel = JsonConvert.DeserializeObject<SparesPurchaseMasterModel>(HttpContext.Request.Form["datadetails"]);
                sparesPurchaseMasterModel.RefDocAttachedImage = "";

                if (refDocAttachedImage != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(refDocAttachedImage.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(refDocAttachedImage.FileName);

                    var pathToSave = System.IO.Path.Combine(dbconnection.Value.UploadFolderPath, "upload/sparesPurchase/refDocAttachedImage/");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }

                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await refDocAttachedImage.CopyToAsync(fileStream);
                        sparesPurchaseMasterModel.RefDocAttachedImage = imageName;
                    }
                }
                var result = await sparesPurchaseMasterBusiness.SparesPurchaseMasterSave(sparesPurchaseMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetSparesStockRptList")]
        public async Task<IActionResult> GetSparesStockRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetSparesStockRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetSparesStockRptExcel")]
        public async Task<IActionResult> GetSparesStockRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetSparesStockRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetSparesUsageHistoryRptList")]
        public async Task<IActionResult> GetSparesUsageHistoryRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetSparesUsageHistoryRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetSparesUsageHistoryRptExcel")]
        public async Task<IActionResult> GetSparesUsageHistoryRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetSparesUsageHistoryRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetVehicleMonthlySummRptExcel")]
        public async Task<IActionResult> GetVehicleMonthlySummRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleMonthlySummRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetVehicleMonthlyLPRptExcel")]
        public async Task<IActionResult> GetVehicleMonthlyLPRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleMonthlyLPRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetVehicleEngagementRptList")]
        public async Task<IActionResult> GetVehicleEngagementRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleEngagementRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
       
        [HttpPost("GetVehicleEngagementRptExcel")]
        public async Task<IActionResult> GetVehicleEngagementRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleEngagementRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyrePurchaseRptExcel")]
        public async Task<IActionResult> GetTyrePurchaseRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyrePurchaseRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyrePurchaseRptList")]
        public async Task<IActionResult> GetTyrePurchaseRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyrePurchaseRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetTyreStockRptExcel")]
        public async Task<IActionResult> GetTyreStockRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreStockRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetTyreHistoryRptList")]
        public async Task<IActionResult> GetTyreHistoryRptList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreHistoryRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreHistoryRptExcel")]
        public async Task<IActionResult> GetTyreHistoryRptExcel(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreHistoryRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetActiveTyreRptList")]
        public async Task<IActionResult> GetActiveTyreRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetActiveTyreRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetActiveTyreRptExcel")]
        public async Task<IActionResult> GetActiveTyreRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetActiveTyreRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreActivatedRptList")]
        public async Task<IActionResult> GetTyreActivatedRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreActivatedRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreActivatedRptExcel")]
        public async Task<IActionResult> GetTyreActivatedRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreActivatedRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreDeActivatedRptList")]
        public async Task<IActionResult> GetTyreDeActivatedRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreDeActivatedRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreDeActivatedRptExcel")]
        public async Task<IActionResult> GetTyreDeActivatedRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreDeActivatedRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreReGroupIssRptList")]
        public async Task<IActionResult> GetTyreReGroupIssRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreReGroupIssRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreReGroupIssRptExcel")]
        public async Task<IActionResult> GetTyreReGroupIssRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreReGroupIssRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreReGroupRcvdRptList")]
        public async Task<IActionResult> GetTyreReGroupRcvdRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreReGroupRcvdRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyreReGroupRcvdRptExcel")]
        public async Task<IActionResult> GetTyreReGroupRcvdRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetTyreReGroupRcvdRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
       


        [HttpPost("GetSparesPurchaseRptList")]
        public async Task<IActionResult> GetSparesPurchaseRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetSparesPurchaseRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetSparesPurchaseRptExcel")]
        public async Task<IActionResult> GetSparesPurchaseRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetSparesPurchaseRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetVehicleRepairsRptList")]
        public async Task<IActionResult> GetVehicleRepairsRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleRepairsRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetVehicleRepairsRptExcel")]
        public async Task<IActionResult> GetVehicleRepairsRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleRepairsRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetVehicleFrtOutstandingRptList")]
        public async Task<IActionResult> GetVehicleFrtOutstandingRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleFrtOutstandingRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetVehicleFrtOutstandingRptExcel")]
        public async Task<IActionResult> GetVehicleFrtOutstandingRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleFrtOutstandingRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }



        [HttpPost("GetVendorPmtList")]
        public async Task<IActionResult> GetVendorPmtList(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vendorPmtBusiness.GetVendorPmtList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetVendorPmtSearchList")]
        public async Task<IActionResult> GetVendorPmtSearchList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vendorPmtBusiness.GetVendorPmtSearchList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetVendorPmtInnerGridList")]
        public async Task<IActionResult> GetVendorPmtInnerGridList(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vendorPmtBusiness.GetVendorPmtInnerGridList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("VendorPmtDetailsSave")]
        public async Task<IActionResult> VendorPmtDetailsSave(VendorPmtModel vendorPmt)
        {
            if (vendorPmt == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vendorPmtBusiness.VendorPmtDetailsSave(vendorPmt);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("VendorPmtDetailsDelete")]
        public async Task<IActionResult> VendorPmtDetailsDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await vendorPmtBusiness.VendorPmtDetailsDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetVendorPmtRptList")]
        public async Task<IActionResult> GetVendorPmtRptList(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVendorPmtRptList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetVendorPmtRptExcel")]
        public async Task<IActionResult> GetVendorPmtRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVendorPmtRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetVehicleMonthlyTripsRptExcel")]
        public async Task<IActionResult> GetVehicleMonthlyTripsRptExcel(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetVehicleMonthlyTripsRptExcel(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

             

        [HttpPost("GetCostPerVehicleRptExcel")]
        public async Task<IActionResult> GetCostPerVehicleRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetCostPerVehicleRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetExpensesRptExcel")]
        public async Task<IActionResult> GetExpensesRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetRptBusiness.GetExpensesRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
                

    }
}

