using Consignment.Models;
using Consignment.Repository;
using Shared.Models;

namespace Consignment.Business
{
    public class ConsignmentBusiness : IConsignmentBusiness
    {
        readonly IConsignmentRepository consignmentRepository;
        public ConsignmentBusiness(IConsignmentRepository _consignmentRepository)
        {
           consignmentRepository = _consignmentRepository;
        }
        public async Task<ResponseModel> ChkMandatoryRequired(RequestModel request)
        {
            return await consignmentRepository.ChkMandatoryRequired(request);
        }
        public async Task<ResponseModel> GetDefaultValues(RequestModel request)
        {
            return await consignmentRepository.GetDefaultValues(request);
        }
        public async Task<ResponseModel> CheckVehicleNo(RequestModel request)
        {
            return await consignmentRepository.CheckVehicleNo(request);
        }
        public async Task<List<DropDownListModel>> GetRateList()
        {
            return await consignmentRepository.GetRateList();
        }
        public async Task<List<DropDownListModel>> GetContentList()
        {
            return await consignmentRepository.GetContentList();
        }
        public async Task<List<DropDownListModel>> GetLocationList()
        {
            return await consignmentRepository.GetLocationList();
        }
        public async Task<List<DropDownListModel>> GetClassList()
        {
            return await consignmentRepository.GetClassList();
        }
        public async Task<List<DropDownListModel>> GetVehicleNoList()
        {
            return await consignmentRepository.GetVehicleNoList();
        }
        public async Task<List<DropDownListModel>> GetVehicleIdList()
        {
            return await consignmentRepository.GetVehicleIdList();
        }
        public async Task<List<DropDownListModel>> GetGstByList()
        {
            return await consignmentRepository.GetGstByList();
        }
        public async Task<List<DropDownListModel>> GetFreightList()
        {
            return await consignmentRepository.GetFreightList();
        }
        public async Task<ResponseModel> GetFcmRcmConfig()
        {
            return await consignmentRepository.GetFcmRcmConfig();
        }
        public async Task<ResponseModel> GetGstLrConfig()
        {
            return await consignmentRepository.GetGstLrConfig();
        }
        public async Task<List<DropDownListModel>> GetTransTypeList()
        {
            return await consignmentRepository.GetTransTypeList();
        }
        public async Task<ResponseModel> GetDocAutoGenNo(RequestModel req)
        {
            return await consignmentRepository.GetDocAutoGenNo(req);
        }
        public async Task<ResponseModel> CheckDuplicateDocNo(RequestModel req)
        {
            return await consignmentRepository.CheckDuplicateDocNo(req);
        }
        public async Task<ResponseModel> CheckTruckNo(RequestModel request)
        {
            return await consignmentRepository.CheckTruckNo(request);
        }
        public async Task<ResponseModel> GetTruckMasterMandatoryYN()
        {
            return await consignmentRepository.GetTruckMasterMandatoryYN();
        }
        public async Task<ResponseModel> GetVehicleApiDataYN()
        {
            return await consignmentRepository.GetVehicleApiDataYN();
        }
        public async Task<ResponseModel> GetPanValidationYn()
        {
            return await consignmentRepository.GetPanValidationYn();
        }
        public async Task<ResponseModel> GetTdsCalcYn()
        {
            return await consignmentRepository.GetTdsCalcYn();
        }
        public async Task<ResponseModel> GetDefineRate(ReportRequestModel cn)
        {
            return await consignmentRepository.GetDefineRate(cn);
        }
        public async Task<List<DropDownListModel>> GetDeliveryType()
        {
            return await consignmentRepository.GetDeliveryType();
        }

    }
}
