using DocumentFormat.OpenXml.Office2016.Excel;
using FinanceMaster.Models;
using FinanceMaster.Repository;
using FinanceMasters.Repository;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinanceMaster.Business
{
    public class OnAcPaymentsBusiness : IOnAcPaymentsBusiness
    {
        readonly IOnAcPaymentsRepository onAcPaymentsRepository;
        public OnAcPaymentsBusiness(IOnAcPaymentsRepository _onAcPaymentsRepository)
        {
            onAcPaymentsRepository = _onAcPaymentsRepository;
        }

        public async Task<ResponseModel> OnAcPaymentsSave(OnAcPaymentsModel onAcPaymentsModel)
        {
            return await onAcPaymentsRepository.OnAcPaymentsSave(onAcPaymentsModel);
        }
        public async Task<ResponseModel> OnAcPaymentsDelete(RequestModel requestModel)
        {
            return await onAcPaymentsRepository.OnAcPaymentsDelete(requestModel);
        }

        public async Task<List<DropDownListModel>> GetSubLedgerList(RequestModel req)
        {
            return await onAcPaymentsRepository.GetSubLedgerList(req);
        }

        public async Task<OnAcPaymentsModelList> GetOnAcPaymentsList(ReportRequestModel request)
        {
            return await onAcPaymentsRepository.GetOnAcPaymentsList(request);
        }


        public async Task<ResponseModel> OnAcPmtSettleMstSave(OnAcPmtSettleMstModel onAcPmtSettleMstModel)
        {
            return await onAcPaymentsRepository.OnAcPmtSettleMstSave(onAcPmtSettleMstModel);

        }


        public async  Task<OnAcPaymentsModelList> GetOnAcPmtSettleSearchList(RequestModel request)
        {
            return await onAcPaymentsRepository.GetOnAcPmtSettleSearchList(request);
        }
        public async Task<OnAcPmtSettleMstList> GetOnAcPmtSettleMstList(ReportRequestModel request)
        {
            return await onAcPaymentsRepository.GetOnAcPmtSettleMstList(request);
        }

        public async Task<OnAcPmtSettleMstModel> GetOnAcPmtSettleInnerGrid(RequestModel request)
        {
            return await onAcPaymentsRepository.GetOnAcPmtSettleInnerGrid(request);
        }

        public async Task<OnAcPmtSettleMstModel> GetOnAcPmtSettleDtlInnerGrid(RequestModel request)
        {
            return await onAcPaymentsRepository.GetOnAcPmtSettleDtlInnerGrid(request);
        }


        public async Task<ResponseModel> OnAcPmtSettleMstDelete(RequestModel requestModel)
        {
            return await onAcPaymentsRepository.OnAcPmtSettleMstDelete(requestModel);
        }

       


    }
}
