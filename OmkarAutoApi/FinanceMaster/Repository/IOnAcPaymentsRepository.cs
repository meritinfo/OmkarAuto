using FinanceMaster.Models;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinanceMaster.Repository
{
    public interface IOnAcPaymentsRepository
    {
        Task<ResponseModel> OnAcPaymentsSave(OnAcPaymentsModel onAcPaymentsModel);
        Task<ResponseModel> OnAcPaymentsDelete(RequestModel requestModel);
        Task<List<DropDownListModel>> GetSubLedgerList(RequestModel req);
        Task<OnAcPaymentsModelList> GetOnAcPaymentsList(ReportRequestModel request);
        Task<ResponseModel> OnAcPmtSettleMstSave(OnAcPmtSettleMstModel onAcPmtSettleMstModel);
        Task<OnAcPaymentsModelList> GetOnAcPmtSettleSearchList(RequestModel request);
        Task<OnAcPmtSettleMstList> GetOnAcPmtSettleMstList(ReportRequestModel request);
        Task<OnAcPmtSettleMstModel> GetOnAcPmtSettleInnerGrid(RequestModel request);
        Task<OnAcPmtSettleMstModel> GetOnAcPmtSettleDtlInnerGrid(RequestModel request);
        Task<ResponseModel> OnAcPmtSettleMstDelete(RequestModel requestModel);
    }
}
