using FreightMasters.Business;
using FreightMasters.Models;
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
    public class FreightMastersController : ControllerBase
    {
        private readonly IOptions<DBModel> dbconnection;
        readonly IPartyGroupMasterBusiness partyGroupMasterBusiness;
        readonly IDestinationMasterBusiness freightMastersBusiness;
        readonly IBranchMasterBusiness branchMastersBusiness;
        readonly IProductGroupMasterBusiness productGroupMastersBusiness;
        readonly IDocumentAllotmentBusiness documentAllotmentBusiness;
        readonly IProductMasterBusiness productMasterBusiness;
        readonly IClassificationMasterBusiness classificationMasterBusiness;
        readonly IBillsTypeBusiness billsTypeBusiness;
        readonly IRatetypesBusiness ratetypesBusiness;
        readonly IFreightRatesMstBusiness freightRatesMstBusiness;
        readonly IDistanceMasterFrtBusiness distanceMasterFrtBusiness;
        readonly IDistanceMasterTripBusiness distanceMasterTripBusiness;
        readonly IConsigneeMasterBusiness consigneeMasterBusiness;
        readonly ICompanyInfoBusiness companyInfoBusiness;
        readonly IPanWiseTdsRateBusiness panWiseTdsRateBusiness;
        readonly IFreightRptBusiness freightRptBusiness;
        readonly IGstPctValuesBusiness gstPctValuesBusiness;
        readonly IRatesMasterNewBusiness ratesMasterNewBusiness;
        readonly IChCostTypesBusiness chCostTypesBusiness;
        readonly ILRBillSeriesBusiness lrBillSeriesBusiness;
        readonly IAdminGroupMasterBusiness adminGroupMasterBusiness;
        readonly IBranchCustomerTargetBusiness branchCustomerTargetBusiness;
        readonly IDocumentMasterBusiness documentMasterBusiness;
        readonly IPanDeclarationBusiness  panDeclarationBusiness;


        public FreightMastersController(IOptions<DBModel> _dbconnection,
            IDestinationMasterBusiness _freightMastersBusiness,
            IBranchMasterBusiness _branchMastersBusiness,
            IProductGroupMasterBusiness _productGroupMasterBusiness,
            IDocumentAllotmentBusiness _documentAllotmentBusiness,
            IProductMasterBusiness _productMasterBusiness,
            IBillsTypeBusiness _billsTypeBusiness,
            IRatetypesBusiness _ratetypesBusiness,
            IClassificationMasterBusiness _classificationMasterBusiness,
            IFreightRatesMstBusiness _freightRatesMstBusiness,
            IDistanceMasterFrtBusiness _distanceMasterFrtBusiness,
            IDistanceMasterTripBusiness _distanceMasterTripBusiness,
            IConsigneeMasterBusiness _consigneeMasterBusiness,
            ICompanyInfoBusiness _companyInfoBusiness,
            IPartyGroupMasterBusiness _partyGroupMasterBusiness,
            IPanWiseTdsRateBusiness _panWiseTdsRateBusiness,
            IFreightRptBusiness _freightRptBusiness,
            IGstPctValuesBusiness _gstPctValuesBusiness,
            IRatesMasterNewBusiness _ratesMasterNewBusiness,
            IChCostTypesBusiness _chCostTypesBusiness,
            ILRBillSeriesBusiness _lrBillSeriesBusiness,
            IAdminGroupMasterBusiness _adminGroupMasterBusiness,
            IBranchCustomerTargetBusiness _branchCustomerTargetBusiness,
            IDocumentMasterBusiness _documentMasterBusiness,
            IPanDeclarationBusiness _panDeclarationBusiness)
        {
            dbconnection = _dbconnection;
            branchMastersBusiness = _branchMastersBusiness;
            freightMastersBusiness = _freightMastersBusiness;
            productGroupMastersBusiness = _productGroupMasterBusiness;
            productMasterBusiness = _productMasterBusiness;
            ratetypesBusiness = _ratetypesBusiness;
            classificationMasterBusiness = _classificationMasterBusiness;
            freightRatesMstBusiness = _freightRatesMstBusiness;
            distanceMasterFrtBusiness = _distanceMasterFrtBusiness;
            distanceMasterTripBusiness = _distanceMasterTripBusiness;
            consigneeMasterBusiness = _consigneeMasterBusiness;
            documentAllotmentBusiness = _documentAllotmentBusiness;
            billsTypeBusiness = _billsTypeBusiness;
            companyInfoBusiness = _companyInfoBusiness;
            partyGroupMasterBusiness = _partyGroupMasterBusiness;
            panWiseTdsRateBusiness = _panWiseTdsRateBusiness;
            freightRptBusiness = _freightRptBusiness;
            gstPctValuesBusiness = _gstPctValuesBusiness;
            ratesMasterNewBusiness = _ratesMasterNewBusiness;
            chCostTypesBusiness = _chCostTypesBusiness;
            lrBillSeriesBusiness = _lrBillSeriesBusiness;
            adminGroupMasterBusiness = _adminGroupMasterBusiness;
            branchCustomerTargetBusiness = _branchCustomerTargetBusiness;
            documentMasterBusiness = _documentMasterBusiness;
            panDeclarationBusiness=_panDeclarationBusiness;
        }

        /// <summary>
        /// Controller method for DESTINATION MASTER
        /// </summary>
        /// <param name="destinationMasterModel"></param>
        [HttpPost("DestinationMasterDetailsSave")]
        public async Task<IActionResult> DestinationMasterDetailsSave(DestinationMasterModel destinationMasterModel)
        {
            if (destinationMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightMastersBusiness.DestinationMasterDetailsSave(destinationMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDistanceMasterFrtRPTList")]
        public async Task<IActionResult> GetDistanceMasterFrtRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.GetDistanceMasterFrtRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ExcelDistanceMasterFrtRptList")]
        public async Task<IActionResult> ExcelDistanceMasterFrtRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.ExcelDistanceMasterFrtRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDistanceMasterTripRPTList")]
        public async Task<IActionResult> GetDistanceMasterTripRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.GetDistanceMasterTripRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ExcelDistanceMasterTripRptList")]
        public async Task<IActionResult> ExcelDistanceMasterTripRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.ExcelDistanceMasterTripRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
       

            
      
        [HttpPost("BranchMasterDetailsSave")]
        public async Task<IActionResult> BranchMasterDetailsSave(BranchMasterModel branchMasterModel)
        {
            if (branchMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchMastersBusiness.BranchMasterDetailsSave(branchMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("BranchMasterDetailsDelete")]
        public async Task<IActionResult> BranchMasterDetailsDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchMastersBusiness.BranchMasterDetailsDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("ChkCodeExits")]
        public async Task<IActionResult> ChkCodeExits(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchMastersBusiness.ChkCodeExits(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ChkBranchNameExits")]
        public async Task<IActionResult> ChkBranchNameExits(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchMastersBusiness.ChkBranchNameExits(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("ProductGroupMasterDetailsSave")]
        public async Task<IActionResult> ProductGroupMasterDetailsSave(ProductGroupMasterModel productGroupMasterModel)
        {
            if (productGroupMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await productGroupMastersBusiness.ProductGroupMasterDetailsSave(productGroupMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("ProductMasterSave")]
        public async Task<IActionResult> ProductMasterSave(ProductMasterModel productMasterModel)
        {
            if (productMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await productMasterBusiness.ProductMasterSave(productMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ClassificationMasterSave")]
        public async Task<IActionResult> ClassificationMasterSave(ClassificationMasterModel classificationasterModel)
        {
            if (classificationasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await classificationMasterBusiness.ClassificationMasterSave(classificationasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("DocumentallotmentSave")]
        public async Task<IActionResult> DocumentallotmentSave(DocumentAllotmentModel documentAllotmentModel)
        {
            if (documentAllotmentModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.DocumentallotmentSave(documentAllotmentModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDocTypeList")]
        public async Task<IActionResult> GetDocTypeList()
        {
            try
            {
                var result = await documentAllotmentBusiness.GetDocTypeList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDocumentAllotmentList")]
        public async Task<IActionResult> GetDocumentAllotmentList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.GetDocumentAllotmentList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDocumentNumcode")]
        public async Task<IActionResult> GetDocumentNumcode(RequestModel pageRequest)
        {
            if (pageRequest == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.GetDocNumCode(pageRequest);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("DocumentAllotmentDelete")]
        public async Task<IActionResult> DocumentAllotmentDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.DocumentAllotmentDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDocumentRange")]
        public async Task<IActionResult> CheckDocumentRange(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.CheckDocumentRange(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDocumentllpRange")]
        public async Task<IActionResult> CheckDocumentllpRange(ReportRequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.CheckDocumentllpRange(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetRangeList")]
        public async Task<IActionResult> GetRangeList(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.GetRangeList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetSeriesllpList")]
        public async Task<IActionResult> GetSeriesllpList(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.GetSeriesllpList(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckIncSeries")]
        public async Task<IActionResult> CheckIncSeries(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentAllotmentBusiness.CheckIncSeries(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetFinAcList")]
        public async Task<IActionResult> GetFinAcList()
        {
            try
            {
                var result = await billsTypeBusiness.GetFinAcList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetBillsTypeList")]
        public async Task<IActionResult> GetBillsTypeList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await billsTypeBusiness.GetBillsTypeList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("BillsTypeSave")]
        public async Task<IActionResult> BillsTypeSave(BillsTypeModel billsTypeModel)
        {
            if (billsTypeModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await billsTypeBusiness.BillsTypeSave(billsTypeModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("BillsTypeDelete")]
        public async Task<IActionResult> BillsTypeDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await billsTypeBusiness.BillsTypeDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("CheckDuplicateClass")]
        public async Task<IActionResult> CheckDuplicateClass(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await classificationMasterBusiness.CheckDuplicateClass(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateBillType")]
        public async Task<IActionResult> CheckDuplicateBillType(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await billsTypeBusiness.CheckDuplicateBillType(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetBillTypesList")]
        public async Task<IActionResult> GetBillTypesList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await billsTypeBusiness.GetBillTypesList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckDuplicateRateDesc")]
        public async Task<IActionResult> CheckDuplicateRateDesc(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratetypesBusiness.CheckDuplicateRateDesc(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateProduct")]
        public async Task<IActionResult> CheckDuplicateProduct(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await productMasterBusiness.CheckDuplicateProduct(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetClassificationMasterList")]
        public async Task<IActionResult> GetClassificationMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await classificationMasterBusiness.GetClassificationMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("classificationMasterDelete")]
        public async Task<IActionResult> ClassificationMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await classificationMasterBusiness.ClassificationMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("RateTypeDelete")]
        public async Task<IActionResult> RateTypeDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratetypesBusiness.RateTypeDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ProductMasterDelete")]
        public async Task<IActionResult> ProductMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await productMasterBusiness.ProductMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("DistanceMasterFrtSave")]
        public async Task<IActionResult> DistanceMasterFrtSave(DistanceMasterFrtModel distanceMasterFrtModel)
        {
            if (distanceMasterFrtModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.DistanceMasterFrtSave(distanceMasterFrtModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ChkdistanceFrtValidity")]
        public async Task<IActionResult> ChkdistanceFrtValidity(DistanceMasterFrtModel distanceMasterFrtModel)
        {
            if (distanceMasterFrtModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.ChkdistanceFrtValidity(distanceMasterFrtModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ChkdistanceTripValidity")]
        public async Task<IActionResult> ChkdistanceTripValidity(DistanceMasterTripModel distanceMasterTripModel)
        {
            if (distanceMasterTripModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.ChkdistanceTripValidity(distanceMasterTripModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("DistanceMasterTripSave")]
        public async Task<IActionResult> DistanceMasterTripSave(DistanceMasterTripModel distanceMasterTripModel)
        {
            if (distanceMasterTripModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.DistanceMasterTripSave(distanceMasterTripModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("DistanceMasterTripDelete")]
        public async Task<IActionResult> DistanceMasterTripDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.DistanceMasterTripDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("DistanceMasterFrtDelete")]
        public async Task<IActionResult> DistanceMasterFrtDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.DistanceMasterFrtDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetFreightTripInnerGridList")]
        public async Task<IActionResult> GetFreightTripInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.GetFreightTripInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetFreightRateInnerGridList")]
        public async Task<IActionResult> GetFreightRateInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRatesMstBusiness.GetFreightRateInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetFreightInnerGridList")]
        public async Task<IActionResult> GetFreightInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.GetFreightInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("FreightRatesMstSave")]
        public async Task<IActionResult> FreightRatesMstSave(FreightRatesMstModel freightRatesMstModel)
        {
            if (freightRatesMstModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRatesMstBusiness.FreightRatesMstSave(freightRatesMstModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetPartyList")]
        public async Task<IActionResult> GetPartyList()
        {
            try
            {
                var result = await freightRatesMstBusiness.GetPartyList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
                

        [HttpPost("GetRateTypeMethod")]
        public async Task<IActionResult> GetRateTypeMethod(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRatesMstBusiness.GetRateTypeMethod(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("ConsigneeMasterSave")]
        public async Task<IActionResult> ConsigneeMasterSave(ConsigneeMasterModel consigneeMasterModel)
        {
            if (consigneeMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consigneeMasterBusiness.ConsigneeMasterSave(consigneeMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckDuplicateCnorCneeName")]
        public async Task<IActionResult> CheckDuplicateCnorCneeName(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consigneeMasterBusiness.CheckDuplicateCnorCneeName(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        
        [HttpPost("GetConsigneeCnorList")]
        public async Task<IActionResult> GetConsigneeCnorList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consigneeMasterBusiness.GetConsigneeCnorList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ConsigneeCnorMasterDelete")]
        public async Task<IActionResult> ConsigneeCnorMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await consigneeMasterBusiness.ConsigneeCnorMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        /// <summary>
        /// Controller method for Branch List
        /// </summary>
        [HttpPost("GetBranchList")]
        public async Task<IActionResult> GetBranchList()
        {
            try
            {
                var result = await branchMastersBusiness.GetBranchList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetStateList")]
        public async Task<IActionResult> GetStateList()
        {
            try
            {
                var result = await freightMastersBusiness.GetStateList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetProductGroupList")]
        public async Task<IActionResult> GetProductGroupList()
        {
            try
            {
                var result = await productMasterBusiness.GetProductGroupList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }



        /// <summary>
        /// Controller method for PRODUCT GROUP MASTER
        /// </summary>
        /// <param name="ratetypesModel"></param>
        [HttpPost("RatetypesDetailsSave")]
        public async Task<IActionResult> RatetypesDetailsSave(RatetypesModel ratetypesModel)
        {
            if (ratetypesModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratetypesBusiness.RatetypesDetailsSave(ratetypesModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDestinationMasterList")]
        public async Task<IActionResult> GetDestinationMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightMastersBusiness.GetDestinationMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDistanceMasterFrtList")]
        public async Task<IActionResult> GetDistanceMasterFrtList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.GetDistanceMasterFrtList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetFreightRatesList")]
        public async Task<IActionResult> GetFreightRatesList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRatesMstBusiness.GetFreightRatesList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("FreightRatesMasterDetailsDelete")]
        public async Task<IActionResult> FreightRatesMasterDetailsDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRatesMstBusiness.FreightRatesMasterDetailsDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDistanceMasterTripList")]
        public async Task<IActionResult> GetDistanceMasterTripList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.GetDistanceMasterTripList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetBranchMasterList")]
        public async Task<IActionResult> GetBranchMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchMastersBusiness.GetBranchMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetproductMasterList")]
        public async Task<IActionResult> GetProductMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await productMasterBusiness.GetProductMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetProductGroupMasterList")]
        public async Task<IActionResult> GetProductGroupMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await productGroupMastersBusiness.GetProductGroupMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetRateTypesList")]
        public async Task<IActionResult> GetRateTypesList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratetypesBusiness.GetRateTypesList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDistancefrtFromLocationList")]
        public async Task<IActionResult> GetDistancefrtFromLocationList()
        {
            try
            {
                var result = await distanceMasterFrtBusiness.GetDistancefrtFromLocationList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDistanceFrtDtls")]
        public async Task<IActionResult> GetDistanceFrtDtls(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.GetDistanceFrtDtls(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDistanceFrtEditDetails")]
        public async Task<IActionResult> GetDistanceFrtEditDetails(DistanceFrtEditModel distanceFrtEdit)
        {
            if (distanceFrtEdit == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.GetDistanceFrtEditDetails(distanceFrtEdit);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("DistanceFrtEditDetailsSave")]
        public async Task<IActionResult> DistanceFrtEditDetailsSave(DistanceFrtEditModel distanceFrtEdit)
        {
            if (distanceFrtEdit == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterFrtBusiness.DistanceFrtEditDetailsSave(distanceFrtEdit);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }



        [HttpPost("GetDistanceTripFromLocationList")]
        public async Task<IActionResult> GetDistanceTripFromLocationList()
        {
            try
            {
                var result = await distanceMasterTripBusiness.GetDistanceTripFromLocationList();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDistanceTripDtls")]
        public async Task<IActionResult> GetDistanceTripDtls(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.GetDistanceTripDtls(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetDistanceTripEditDetails")]
        public async Task<IActionResult> GetDistanceTripEditDetails(DistanceTripEditModel distanceTripEdit)
        {
            if (distanceTripEdit == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.GetDistanceTripEditDetails(distanceTripEdit);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("DistanceTripEditDetailsSave")]
        public async Task<IActionResult> DistanceTripEditDetailsSave(DistanceTripEditModel distanceTripEdit)
        {
            if (distanceTripEdit == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await distanceMasterTripBusiness.DistanceTripEditDetailsSave(distanceTripEdit);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CompanyInfoSave")]
        public async Task<IActionResult> CompanyInfoSave(CompanyInfoModel companyInfoModel)
        {
            if (companyInfoModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await companyInfoBusiness.CompanyInfoSave(companyInfoModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetCompanyDetail")]
        public async Task<IActionResult> GetCompanyDetail()
        {

            try
            {
                var result = await companyInfoBusiness.GetCompanyDetail();

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


       
        [HttpPost("GetMRRegisterRptExcel")]
        public async Task<IActionResult> GetMRRegisterRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.GetMRRegisterRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetMRRegisterRptList")]
        public async Task<IActionResult> GetMRRegisterRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.GetMRRegisterRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("PartyGroupMasterSave")]
        public async Task<IActionResult> PartyGroupMasterSave(PartyGroupMasterModel partyGroupMasterModel)
        {
            if (partyGroupMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await partyGroupMasterBusiness.PartyGroupMasterSave(partyGroupMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetPartyGroupMasterlist")]
        public async Task<IActionResult> GetPartyGroupMasterlist(PageFromDtToDtRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await partyGroupMasterBusiness.GetPartyGroupMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetPartyGroupDetailInnergrid")]
        public async Task<IActionResult> GetPartyGroupDetailInnergrid(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await partyGroupMasterBusiness.GetPartyGroupDetailInnergrid(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("PartyGroupMasterDelete")]
        public async Task<IActionResult> PartyGroupMasterDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }

            try
            {
                var result = await partyGroupMasterBusiness.PartyGroupMasterDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }



        [HttpPost("GetOnAccountMRStatusRptExcel")]
        public async Task<IActionResult> GetOnAccountMRStatusRptExcel(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.GetOnAccountMRStatusRptExcel(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetOnAccountMRStatusRptList")]
        public async Task<IActionResult> GetOnAccountMRStatusRptList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await freightRptBusiness.GetOnAccountMRStatusRptList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("PanWiseTdsRateSave")]
        public async Task<IActionResult> PanWiseTdsRateSave()
        {
            try
            {
                // var driverPhoto = HttpContext.Request.Form.Files["driverPhoto"];
                var drivingLicense = HttpContext.Request.Form.Files["tdsCertUpload"];


                PanWiseTdsRateModel panWiseTdsRateModel = JsonConvert.DeserializeObject<PanWiseTdsRateModel>(HttpContext.Request.Form["datadetails"]);

                if (drivingLicense != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(drivingLicense.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(drivingLicense.FileName);
                    var pathToSave = Path.Combine(dbconnection.Value.UploadFolderPath, "upload/panwise");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await drivingLicense.CopyToAsync(fileStream);
                        panWiseTdsRateModel.TdsCertUpload = imageName;
                    }
                }

                var result = await panWiseTdsRateBusiness.PanWiseTdsRateSave(panWiseTdsRateModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetPanWiseTdsRateList")]
        public async Task<IActionResult> GetPanWiseTdsRateList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await panWiseTdsRateBusiness.GetPanWiseTdsRateList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("ChkPanDuplicate")]
        public async Task<IActionResult> ChkPanDuplicate(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await panWiseTdsRateBusiness.ChkPanDuplicate(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("PanWiseTdsRateDelete")]
        public async Task<IActionResult> PanWiseTdsRateDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await panWiseTdsRateBusiness.PanWiseTdsRateDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetGstPctValuesList")]
        public async Task<IActionResult> GetGstPctValuesList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await gstPctValuesBusiness.GetGstPctValuesList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetGstPctValuesDelete")]
        public async Task<IActionResult> GetGstPctValuesDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await gstPctValuesBusiness.GetGstPctValuesDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GstPctValuesSave")]
        public async Task<IActionResult> GstPctValuesSave(GstPctValuesModel gstPctValuesModel)
        {
            if (gstPctValuesModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await gstPctValuesBusiness.GstPctValuesSave(gstPctValuesModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetRatesMasterNewList")]
        public async Task<IActionResult> GetRatesMasterNewList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratesMasterNewBusiness.GetRatesMasterNewList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("RatesMasterNewSave")]
        public async Task<IActionResult> RatesMasterNewSave(RatesMasterNewModel ratesMasterNewModel)
        {
            if (ratesMasterNewModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratesMasterNewBusiness.RatesMasterNewSave(ratesMasterNewModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("RatesMasterNewDelete")]
        public async Task<IActionResult> RatesMasterNewDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratesMasterNewBusiness.RatesMasterNewDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetRatesMasterNewInnerGridList")]
        public async Task<IActionResult> GetRatesMasterNewInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await ratesMasterNewBusiness.GetRatesMasterNewInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ChCostTypesSave")]
        public async Task<IActionResult> ChCostTypesSave(ChCostTypesModel chCostTypesModel)
        {
            if (chCostTypesModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await chCostTypesBusiness.ChCostTypesSave(chCostTypesModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetChCostTypesList")]
        public async Task<IActionResult> GetChCostTypesList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await chCostTypesBusiness.GetChCostTypesList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("ChCostTypesDelete")]
        public async Task<IActionResult> ChCostTypesDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await chCostTypesBusiness.ChCostTypesDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("CheckDuplicateCostDesc")]
        public async Task<IActionResult> CheckDuplicateCostDesc(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await chCostTypesBusiness.CheckDuplicateCostDesc(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetAdminGroupMasterList")]
        public async Task<IActionResult> GetAdminGroupMasterList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await adminGroupMasterBusiness.GetAdminGroupMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("AdminGroupMasterDelete")]
        public async Task<IActionResult> AdminGroupMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await adminGroupMasterBusiness.AdminGroupMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("CheckDuplicateAdminGrpDesc")]
        public async Task<IActionResult> CheckDuplicateAdminGrpDesc(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await adminGroupMasterBusiness.CheckDuplicateAdminGrpDesc(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("AdminGroupMasterSave")]
        public async Task<IActionResult> AdminGroupMasterSave(AdminGroupMasterModel adminGroupMasterModel)
        {
            if (adminGroupMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await adminGroupMasterBusiness.AdminGroupMasterSave(adminGroupMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("GetAdminSortSlNo")]
        public async Task<IActionResult> GetAdminSortSlNo(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await adminGroupMasterBusiness.GetAdminSortSlNo(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetBranchCustomerTargetMstList")]
        public async Task<IActionResult> GetBranchCustomerTargetMstList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchCustomerTargetBusiness.GetBranchCustomerTargetMstList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("BranchCustomerTargetSave")]
        public async Task<IActionResult> BranchCustomerTargetSave(BranchCustomerTargetMstModel branchCustomerTargetMstModel)
        {
            if (branchCustomerTargetMstModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchCustomerTargetBusiness.BranchCustomerTargetSave(branchCustomerTargetMstModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("BranchCustomerTargetDelete")]
        public async Task<IActionResult> BranchCustomerTargetDelete(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchCustomerTargetBusiness.BranchCustomerTargetDelete(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("BranchCustomerTargetDtlInnerGridList")]
        public async Task<IActionResult> BranchCustomerTargetDtlInnerGridList(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await branchCustomerTargetBusiness.BranchCustomerTargetDtlInnerGridList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("DocumentMasterSave")]
        public async Task<IActionResult> DocumentMasterSave(DocumentMasterModel documentMasterModel)
        {
            if (documentMasterModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentMasterBusiness.DocumentMasterSave(documentMasterModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("GetDocumentMasterList")]
        public async Task<IActionResult> GetDocumentMasterList(PageRequest request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentMasterBusiness.GetDocumentMasterList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("DocumentMasterDelete")]
        public async Task<IActionResult> DocumentMasterDelete(RequestModel req)
        {
            if (req == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await documentMasterBusiness.DocumentMasterDelete(req);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }



        [HttpPost("PanDeclarationSave")]
        public async Task<IActionResult> PanDeclarationSave()
        {
            try
            {
                // var driverPhoto = HttpContext.Request.Form.Files["driverPhoto"];
                var drivingLicense = HttpContext.Request.Form.Files["attach1"];


                PanDeclarationModel panDeclarationModel = JsonConvert.DeserializeObject<PanDeclarationModel>(HttpContext.Request.Form["datadetails"]);

                if (drivingLicense != null)
                {
                    string imageName = new String(Path.GetFileNameWithoutExtension(drivingLicense.FileName)).Replace(" ", "-");
                    imageName = imageName + DateTime.Now.ToString("yymmssfff") + Path.GetExtension(drivingLicense.FileName);
                    var pathToSave = Path.Combine(dbconnection.Value.UploadFolderPath, "upload/pandeclare");
                    var filePath = System.IO.Path.Combine(pathToSave, imageName);
                    bool exists = System.IO.Directory.Exists(pathToSave);
                    if (!exists)
                    {
                        Directory.CreateDirectory(pathToSave);
                    }
                    using (Stream fileStream = new FileStream(filePath, FileMode.Create))
                    {
                        await drivingLicense.CopyToAsync(fileStream);
                        panDeclarationModel.Attach1 = imageName;
                    }
                }

                var result = await panDeclarationBusiness.PanDeclarationSave(panDeclarationModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("GetPanDeclarationList")]
        public async Task<IActionResult> GetPanDeclarationList(ReportRequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await panDeclarationBusiness.GetPanDeclarationList(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("PanDeclarationDelete")]
        public async Task<IActionResult> PanDeclarationDelete(RequestModel requestModel)
        {
            if (requestModel == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await panDeclarationBusiness.PanDeclarationDelete(requestModel);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPost("ChkDuplicatePanDeclaration")]
        public async Task<IActionResult> ChkDuplicatePanDeclaration(RequestModel request)
        {
            if (request == null)
            {
                return BadRequest("Invalid request data");
            }
            try
            {
                var result = await panDeclarationBusiness.ChkDuplicatePanDeclaration(request);

                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

    }

}
