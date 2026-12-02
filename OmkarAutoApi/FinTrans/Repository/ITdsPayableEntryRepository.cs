using FinTrans.Models;
using Shared.Models;


namespace FinTrans.Repository
{
    public interface ITdsPayableEntryRepository
    {
        Task<TdsPayableEntryListModel> GetTdsDedEntryList(ReportRequestModel request);
        Task<TdsPayableEntryModel> GetTdsDedEntryInnerGridList(RequestModel req);
        Task<ResponseModel> TdsDedEntrySave(TdsPayableEntryModel tdsPayableEntry);
        Task<ResponseModel> TdsDedEntryDelete(RequestModel request);
        Task<List<DropDownListModel>> GetTdsSectionList();

    }
}
