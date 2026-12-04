using FleetMasters.Business;
using FleetMasters.Models;
using FleetTrans.Business;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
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
    public class FleetMastersController : ControllerBase
    {
        private readonly IOptions<DBModel> dbconnection;
        readonly IDocRenewalMasterBusiness docRenewalMasterBusiness;
        readonly IBrandMasterBusiness brandMasterBusiness;
        readonly ISparesLubesMasterBusiness sparesLubesMasterBusiness;
        readonly IMaintanenceMasterBusiness maintanenceMasterBusiness;
        readonly ITyreModelBusiness tyreModelBusiness;
        readonly ITyrePositionMasterBusiness tyrePositionMasterBusiness;
        readonly IFleetGodownMasterBusiness fleetGodownMasterBusiness;
        readonly IGodownStockBusiness godownStockBusiness;

        public FleetMastersController(IOptions<DBModel> _dbconnection,
            IDocRenewalMasterBusiness _docRenewalMasterBusiness,
            IBrandMasterBusiness _brandMasterBusiness,
            ITyreModelBusiness _tyreModelBusiness,
            IMaintanenceMasterBusiness _maintanenceMasterBusiness,
            ISparesLubesMasterBusiness _sparesLubesMasterBusiness,
            ITyrePositionMasterBusiness _tyrePositionMasterBusiness, 
            IFleetGodownMasterBusiness       _fleetGodownMasterBusiness,
            IGodownStockBusiness _godownStockBusiness)
        {
            dbconnection = _dbconnection;
            docRenewalMasterBusiness = _docRenewalMasterBusiness;
            brandMasterBusiness = _brandMasterBusiness;
            tyrePositionMasterBusiness = _tyrePositionMasterBusiness;          
            sparesLubesMasterBusiness = _sparesLubesMasterBusiness;
            maintanenceMasterBusiness = _maintanenceMasterBusiness;
            tyreModelBusiness = _tyreModelBusiness;
            fleetGodownMasterBusiness=_fleetGodownMasterBusiness;
            godownStockBusiness = _godownStockBusiness;
        }


        [HttpPost("GetDocRenewalMasterList")]
        public async Task<IActionResult> GetDocRenewalMasterList(PageRequest request)
        {
            try
            {
                var result = await docRenewalMasterBusiness.GetDocRenewalMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("DocRenewalMasterSave")]
        public async Task<IActionResult> DocRenewalMasterSave(DocRenewalMasterModel docRenewalMasterModel)
        {
            if (docRenewalMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await docRenewalMasterBusiness.DocRenewalMasterSave(docRenewalMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetDebitAcList")]
        public async Task<IActionResult> GetDebitAcList()
        {
            try
            {
                var result = await docRenewalMasterBusiness.GetDebitAcList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("DocRenewalMasterDetailsDelete")]
        public async Task<IActionResult> DocRenewalMasterDetailsDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await docRenewalMasterBusiness.DocRenewalMasterDetailsDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("ChkDocrenewalCode")]
        public async Task<IActionResult> ChkDocrenewalCode(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await docRenewalMasterBusiness.ChkDocrenewalCode(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("BrandMasterSave")]
        public async Task<IActionResult> BrandMasterSave(BrandMasterModel brandMasterModel)
        {
            if (brandMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await brandMasterBusiness.BrandMasterSave(brandMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetBrandMasterList")]
        public async Task<IActionResult> GetBrandMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await brandMasterBusiness.GetBrandMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("BrandMasterDelete")]
        public async Task<IActionResult> BrandMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await brandMasterBusiness.BrandMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateBrand")]
        public async Task<IActionResult> CheckDuplicateBrand(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await brandMasterBusiness.CheckDuplicateBrand(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetTyrePositionMasterList")]
        public async Task<IActionResult> GetTyrePositionMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePositionMasterBusiness.GetTyrePositionMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("TyrePositionMasterSave")]
        public async Task<IActionResult> TyrePositionMasterSave(TyrePositionMasterModel tyrePositionMasterModel)
        {
            if (tyrePositionMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await  tyrePositionMasterBusiness.TyrePositionMasterSave(tyrePositionMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicatePos")]
        public async Task<IActionResult> CheckDuplicatePos(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePositionMasterBusiness.CheckDuplicatePos(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("TyrePositionMasterDelete")]
        public async Task<IActionResult> TyrePositionMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyrePositionMasterBusiness.TyrePositionMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("SparesLubesMasterSave")]
        public async Task<IActionResult> SparesLubesMasterSave(SparesLubesMasterModel sparesLubesMasterModel)
        {
            if (sparesLubesMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesLubesMasterBusiness.SparesLubesMasterSave(sparesLubesMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetBrandList")]
        public async Task<IActionResult> GetBrandList()
        {
            try
            {
                var result = await sparesLubesMasterBusiness.GetBrandList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetSparesLubesMasterList")]
        public async Task<IActionResult> GetSparesLubesMasterList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesLubesMasterBusiness.GetSparesLubesMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateSpares")]
        public async Task<IActionResult> CheckDuplicateSpares(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesLubesMasterBusiness.CheckDuplicateSpares(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetSparesLubesInnerGridList")]
        public async Task<IActionResult> GetSparesLubesInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesLubesMasterBusiness.GetSparesLubesInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("SparesLubesMasterDelete")]
        public async Task<IActionResult> SparesLubesMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await sparesLubesMasterBusiness.SparesLubesMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("TyreModelSave")]
        public async Task<IActionResult> TyreModelSave(TyreModelMasterModel tyreModelMasterModel)
        {
            if (tyreModelMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreModelBusiness.TyreModelSave(tyreModelMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetTyreModelMasterList")]
        public async Task<IActionResult> GetTyreModelMasterList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreModelBusiness.GetTyreModelMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateTyre")]
        public async Task<IActionResult> CheckDuplicateTyre(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreModelBusiness.CheckDuplicateTyre(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("TyreModelMasterDelete")]
        public async Task<IActionResult> TyreModelMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await tyreModelBusiness.TyreModelMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("MaintanenceMasterSave")]
        public async Task<IActionResult> MaintanenceMasterSave(MaintanenceMasterModel maintanenceMasterModel)
        {
            if (maintanenceMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await maintanenceMasterBusiness.MaintanenceMasterSave(maintanenceMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetMaintanenceMasterList")]
        public async Task<IActionResult> GetMaintanenceMasterList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await maintanenceMasterBusiness.GetMaintanenceMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateMaintanence")]
        public async Task<IActionResult> CheckDuplicateMaintanence(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await maintanenceMasterBusiness.CheckDuplicateMaintanence(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("MaintanenceMasterDelete")]
        public async Task<IActionResult> MaintanenceMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await maintanenceMasterBusiness.MaintanenceMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetFleetGodownMaserList")]
        public async Task<IActionResult> GetFleetGodownMaserList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetGodownMasterBusiness.GetFleetGodownMaserList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("FleetGodownMaserSave")]
        public async Task<IActionResult> FleetGodownMaserSave(FleetGodownMasterModel fleetGodown)
        {
            if (fleetGodown == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetGodownMasterBusiness.FleetGodownMaserSave(fleetGodown);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("FleetGodownMasterDelete")]
        public async Task<IActionResult> FleetGodownMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetGodownMasterBusiness.FleetGodownMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckDuplicateGodownShortCode")]
        public async Task<IActionResult> CheckDuplicateGodownShortCode(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetGodownMasterBusiness.CheckDuplicateGodownShortCode(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckDuplicateGodownDesc")]
        public async Task<IActionResult> CheckDuplicateGodownDesc(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await fleetGodownMasterBusiness.CheckDuplicateGodownDesc(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GodownStockSave")]
        public async Task<IActionResult> GodownStockSave(GodownStockModel godownStockModel)
        {
            if (godownStockModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await godownStockBusiness.GodownStockSave(godownStockModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetFltGodownList")]
        public async Task<IActionResult> GetFltGodownList()
        {
            try
            {
                var result = await godownStockBusiness.GetFltGodownList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetSparesLubesStockInnergrid")]
        public async Task<IActionResult> GetSparesLubesStockInnergrid(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await godownStockBusiness.GetSparesLubesStockInnergrid(request);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
      

    }

}
