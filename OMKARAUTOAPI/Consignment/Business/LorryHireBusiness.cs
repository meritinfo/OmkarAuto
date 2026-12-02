using Consignment.Models;
using Consignment.Repository;
using DocumentFormat.OpenXml.Office2016.Excel;
using Shared.Models;

namespace Consignment.Business
{
    public class LorryHireBusiness : ILorryHireBusiness
    {
        readonly ILorryHireRepository lorryHireRepository;
        public LorryHireBusiness(ILorryHireRepository _lorryHireRepository)
        {
            lorryHireRepository = _lorryHireRepository;
        }

        public async Task<LorryHireListModel> GetLorryHirePaymentList(ReportRequestModel request)
        {
            return await lorryHireRepository.GetLorryHirePaymentList(request);
        }
        public async Task<LorryHireMasterModel> GetLorryHireInnerGrid(RequestModel request)
        {
            return await lorryHireRepository.GetLorryHireInnerGrid(request);
        }
        public async Task<ResponseModel> ChkLHPMBrokerDisputeDetails(ReportRequestModel request)
        {
            return await lorryHireRepository.ChkLHPMBrokerDisputeDetails(request);
        }
        public async Task<ResponseModel> LorryHireMasterSave(LorryHireMasterModel lorryHire)
        {
            return await lorryHireRepository.LorryHireMasterSave(lorryHire);
        }
        public async Task<ResponseModel> LorryHireMasterDelete(RequestModel request)
        {
            return await lorryHireRepository.LorryHireMasterDelete(request);
        }
        public async Task<ResponseModel> DirectPmtRev(RequestModel requestModel)
        {
            return await lorryHireRepository.DirectPmtRev(requestModel);
        }
        public async Task<LorryHireMasterModel> GetChallanLorryhireDetails(ReportRequestModel request)
        {
            return await lorryHireRepository.GetChallanLorryhireDetails(request);
        }
        public async Task<LhpmChallanViewModel> GetLHChallanDetails(RequestModel request)
        {
            return await lorryHireRepository.GetLHChallanDetails(request);
        }
        public async Task<ResponseModel> GetLorryHirePmtNo(RequestModel requestModel)
        {
            return await lorryHireRepository.GetLorryHirePmtNo(requestModel);
        }
        public async Task<ResponseModel> CheckChallanNoExists(RequestModel requestModel)
        {
            return await lorryHireRepository.CheckChallanNoExists(requestModel);
        }
        public async Task<ResponseModel> GetLorryHirePrintPdf(RequestModel request)
        {
            return await lorryHireRepository.GetLorryHirePrintPdf(request);
        }
        public async Task<LorryHireMasterModel> GetLHVerifyDetails(ReportRequestModel request)
        {
            return await lorryHireRepository.GetLHVerifyDetails(request);
        }
        public async Task<ResponseModel> LHVerifySave(LorryHireMasterModel lorryHire)
        {
            return await lorryHireRepository.LHVerifySave(lorryHire);
        }
        public async Task<LorryHireMasterModel> GetLHApproveDetails(ReportRequestModel request)
        {
            return await lorryHireRepository.GetLHApproveDetails(request);
        }
        public async Task<ResponseModel> LHApproveSave(LorryHireMasterModel lorryHire)
        {
            return await lorryHireRepository.LHApproveSave(lorryHire);
        }
        public async Task<LorryHireMasterModel> GetLHBankStatusDetails(ReportRequestModel request)
        {
            return await lorryHireRepository.GetLHBankStatusDetails(request);
        }
        public async Task<ResponseModel> LHBankStatusSave(LorryHireMasterModel lorryHire)
        {
            return await lorryHireRepository.LHBankStatusSave(lorryHire);
        }
    }
}
