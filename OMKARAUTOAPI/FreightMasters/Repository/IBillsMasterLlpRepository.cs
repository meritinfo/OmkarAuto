using FreightMasters.Models;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightMasters.Repository
{
    public interface IBillsMasterLlpRepository
    {
        Task<BillsListModelLLP> GetBillsMasterList(ReportRequestModel request);
        Task<BillsMasterSearchListModelLLP> GetBillsInnerGridList(RequestModel request);
        Task<ResponseModel> BillsMasterSaveLLP(BillsMasterModelLLP challanModel);
        Task<ResponseModel> BillsMasterDelete(RequestModel requestModel);
        Task<ResponseModel> LrBillUpdate(RequestModel reqmodel);
        Task<BillsMasterSearchListModelLLP> GetBillsMasterSearchList(RequestModel request);
        Task<List<DropDownListModel>> GetBillPartyGstLocationList(RequestModel requestModel);
        Task<ResponseModel> CheckDuplicateBillsNo(ReportRequestModel request);
        Task<ResponseModel> GetBillTypeSacHsn(RequestModel requestModel);
        Task<ResponseModel> GetBillPdfLlp(RepReqModel request);
        Task<ResponseModel> GetCreditNoteLlpPdf(RepReqModel request);
        Task<BillsMasterModelLLP> GetBillEnqDetails(RequestModel req);
        Task<BillsMasterModelLLP> GetBillEnqInnerGridList(RequestModel request);
        Task<ResponseModel> BillsMasterVehDtlUpdateLLP(BillsMasterModelLLP billsModel);
        Task<ResponseModel> GetBillNoLLP(RequestModel req);
        Task<BillsMasterModelLLP> GetBillsVehDetailInnerGridList(RequestModel request);


    }
}
