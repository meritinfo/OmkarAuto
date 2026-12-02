using FinTrans.Models;
using Shared.Models;
using System.Data;

namespace FinTrans.Repository
{
    /// <summary>
    /// CashReceiptPayments service interface methods
    /// </summary>
    public interface ICashReceiptPaymentsRepository
    {
        Task<ResponseModel> CashReceiptPaymentsSave(CashReceiptPaymentsModel cashReceiptPaymentsSave);
        Task<CashReceiptPaymentsList> GetCashReceiptPaymentsList(BankCashListFilterModel request);
        Task<ResponseModel> GetNextDocNo(DocNoFilterModel docNoFilter);
        Task<ResponseModel> CashReceiptPaymentsDelete(RequestModel req);
        Task<CashReceiptPaymentsModel> GetCashReceiptPaymentInnerGridList(RequestModel req);
        Task<List<DropDownListModel>> GetCashBankAccountList(RequestModel request);
        Task<List<DropDownListModel>> GetFinRefTypes();
        Task<DataSet> CashBookReport(ReportRequestModel request);
        Task<ResponseModel> GetFinDocDetails(RequestModel request);
        Task<ResponseModel> CheckSubLedgerExists(RequestModel request);
        Task<ResponseModel> GetCashReceiptPaymentsExcel(BankCashListFilterModel request);
        Task<LedgerDetailList> GetLedgerDetailList(ReportRequestModel request);
        Task<LedgerDetailList> GetCashBookDetailList(ReportRequestModel request);
        Task<LedgerDetailList> GetBankBookDetailList(ReportRequestModel request);
        Task<TrailBalList> GetTrailBalDetailList(ReportRequestModel request);
        Task<ResponseModel> FinDocReIndexUpdate(CashReceiptPaymentsModel cashReceiptPaymentsModel);
        Task<List<DropDownListModel>> GetFinDocSeries();
        Task<List<DropDownListModel>> GetFinDocType();
        Task<ResponseModel> GetReconTrialBalRptExcel(ReportRequestModel request);
    }
}