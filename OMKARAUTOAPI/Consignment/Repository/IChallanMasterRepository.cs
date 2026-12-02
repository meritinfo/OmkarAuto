using Consignment.Models;
using Shared.Models;

namespace Consignment.Repository
{
    public interface IChallanMasterRepository
    {
        Task<ChallanListModel> GetChallanMasterList(ReportRequestModel request);
        Task<ChallanMasterModel> GetChallanInnerGridList(RequestModel request);
        Task<ResponseModel> ChallanMasterSave(ChallanMasterModel challanModel);
        Task<ResponseModel> ChallanMasterDelete(RequestModel requestModel);
        Task<ResponseModel> GetChallanNo(RequestModel requestModel);
        Task<ResponseModel> CheckDuplicateChallan(RequestModel requestModel);
        Task<ChallanMasterModel> GetConsignmentId(RequestModel requestModel);
        Task<ChallanMasterModel> GetChallanGdmSearchDetail(RequestModel requestModel);
        Task<ChallanMasterModel> GetChallanDetailsFromLR(RequestModel request);
        Task<PanApiResultModel> GetPanValidDetails(RequestModel request);
        Task<ResponseModel> CheckChallanPrepForLr(RequestModel request);
        Task<ResponseModel> CheckChallanPrepForGdm(RequestModel request);
        Task<ChallanMasterModel> GetChallanEnqDetails(RequestModel req);
        Task<ChallanMasterModel> GetChallanEnqInnerGridList(RequestModel request);
        Task<ResponseModel> GetChallanPrintPdf(RequestModel request);
        Task<ResponseModel> GetPanwiseTdsRate(RequestModel requestModel);
        Task<ReportRequestModel> GetLhPanTdsRate(RequestModel requestModel);
        Task<ResponseModel> GetBranchPanApiUse(RequestModel requestModel);
        Task<ChallanMasterModel> GetBrokerPanDetails(RequestModel request);
    }
}
