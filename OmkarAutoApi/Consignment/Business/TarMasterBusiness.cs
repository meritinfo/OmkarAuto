using Consignment.Models;
using Consignment.Repository;
using DocumentFormat.OpenXml.Office2016.Excel;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Business
{
    public class TarMasterBusiness: ITarMasterBusiness
    {
        readonly ITarMasterRepository tarRepository;
        public TarMasterBusiness(ITarMasterRepository _tarRepository)
        {
            tarRepository = _tarRepository;
        }
        public async Task<TarMasterList> GetTarMasterList(ReportRequestModel request)
        {
            return await tarRepository.GetTarMasterList(request);
        }
        public async Task<ResponseModel> TarMasterSave(TarMasterModel tarMasterModel)
        {
            return await tarRepository.TarMasterSave(tarMasterModel);
        }
        public async Task<TarMasterModel> GetTarConsignmentChallan(RequestModel requestModel)
        {
            return await tarRepository.GetTarConsignmentChallan(requestModel);
        }
        public async Task<TarMasterModel> GetTarMasterInnerGridList(RequestModel request)
        {
            return await tarRepository.GetTarMasterInnerGridList(request);
        }    
        public async Task<ResponseModel> TarMasterDelete(RequestModel req)
        {
            return await tarRepository.TarMasterDelete(req);
        }

    }
}
