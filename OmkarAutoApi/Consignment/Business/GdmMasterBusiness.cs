using Consignment.Models;
using Consignment.Repository;
using DocumentFormat.OpenXml.Drawing;
using DocumentFormat.OpenXml.Office2016.Excel;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Business
{
    public class GdmMasterBusiness: IGdmMasterBusiness
    {
        readonly IGdmMasterRepository gdmRepository;
        public GdmMasterBusiness(IGdmMasterRepository _gdmRepository)
        {
            gdmRepository = _gdmRepository;
        }
        public async Task<GdmMasterListModel> GetGdmMasterList(ReportRequestModel request)
        {
            return await gdmRepository.GetGdmMasterList(request);
        }
        public async Task<ResponseModel> GdmMasterSave(GdmMasterModel gdmMasterModel)
        {
            return await gdmRepository.GdmMasterSave(gdmMasterModel);
        }
        public async Task<ResponseModel> GdmMasterDelete(RequestModel req)
        {
            return await gdmRepository.GdmMasterDelete(req);
        }
        public async Task<GdmMasterModel> GetGdmMasterInnerGridList(RequestModel request)
        {
            return await gdmRepository.GetGdmMasterInnerGridList(request);
        }
        public async  Task<GdmMasterModel> GetConsignmentIdGdm(RequestModel requestModel)
        {
            return await gdmRepository.GetConsignmentIdGdm(requestModel);
        }
        public async Task<ResponseModel> GetGdmSlNo(RequestModel requestModel)
        {
            return await gdmRepository.GetGdmSlNo(requestModel);
        }
        public async Task<ResponseModel> CheckGdmPrepForLr(RequestModel request)
        {
            return await gdmRepository.CheckGdmPrepForLr(request);
        }
        public async Task<ResponseModel> GetGdmManifestPrint(ReportRequestModel request)
        {
            return await gdmRepository.GetGdmManifestPrint(request);
        }

    }
}
