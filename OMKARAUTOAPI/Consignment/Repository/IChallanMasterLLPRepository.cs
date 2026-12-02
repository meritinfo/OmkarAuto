using Consignment.Models;
using Shared.Models;

namespace Consignment.Repository
{
    public interface IChallanMasterLLPRepository
    {
        Task<ChallanListModelLLP> GetChallanMasterListLLP(ReportRequestModel request);
        Task<ChallanMasterModelLLP> GetChallanInnerGridListLLP(RequestModel request);
        Task<ResponseModel> ChallanMasterSaveLLP(ChallanMasterModelLLP challanModel);
        Task<ResponseModel> ChallanMasterDeleteLLP(RequestModel requestModel);
        Task<ResponseModel> GetChallanPrintPdfLLP(RequestModel request);
        Task<CciInvoiceDtlModel> GetCCIInviceDetailLLP(RequestModel requestModel);
        Task<ResponseModel> ChkPanDeclaration(RequestModel requestModel);
        Task<ChallanMasterModelLLP> GetBrokerPanDetailsllp(RequestModel request);
    }
}
