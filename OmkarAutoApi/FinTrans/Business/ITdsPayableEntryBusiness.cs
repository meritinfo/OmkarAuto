using FinTrans.Models;
using Shared.Models;

namespace FinTrans.Business
{
    /// <summary>
    /// Finance Account business interface methods
    /// </summary>
    public interface ITdsPayableEntryBusiness
    {
        Task<TdsPayableEntryListModel> GetTdsDedEntryList(ReportRequestModel request);
        Task<TdsPayableEntryModel> GetTdsDedEntryInnerGridList(RequestModel req);
        Task<ResponseModel> TdsDedEntrySave(TdsPayableEntryModel tdsPayableEntry);
        Task<ResponseModel> TdsDedEntryDelete(RequestModel request);
        Task<List<DropDownListModel>> GetTdsSectionList();
    }

}