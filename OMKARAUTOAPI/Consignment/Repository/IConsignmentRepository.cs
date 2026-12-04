using Consignment.Models;
using Shared.Models;

namespace Consignment.Repository
{
    public interface IConsignmentRepository
    {
        Task<ResponseModel> ChkMandatoryRequired(RequestModel request);
        Task<ResponseModel> GetDefaultValues(RequestModel request);
        Task<ResponseModel> CheckVehicleNo(RequestModel request);
        Task<List<DropDownListModel>> GetRateList();
        Task<List<DropDownListModel>> GetLocationList();
        Task<List<DropDownListModel>> GetContentList();
        Task<List<DropDownListModel>> GetVehicleNoList();
        Task<List<DropDownListModel>> GetVehicleIdList();
        Task<List<DropDownListModel>> GetClassList();
        Task<List<DropDownListModel>> GetGstByList();
        Task<List<DropDownListModel>> GetFreightList();
        Task<ResponseModel> GetFcmRcmConfig();
        Task<ResponseModel> GetGstLrConfig();
        Task<List<DropDownListModel>> GetTransTypeList();
        Task<ResponseModel> GetDocAutoGenNo(RequestModel req);
        Task<ResponseModel> CheckDuplicateDocNo(RequestModel req);
        Task<ResponseModel> CheckTruckNo(RequestModel request);
        Task<ResponseModel> GetTruckMasterMandatoryYN();
        Task<ResponseModel> GetVehicleApiDataYN();
        Task<ResponseModel> GetPanValidationYn();
        Task<ResponseModel> GetTdsCalcYn();
        Task<ResponseModel> GetDefineRate(ReportRequestModel cn);
        Task<List<DropDownListModel>> GetDeliveryType();


    }
}
