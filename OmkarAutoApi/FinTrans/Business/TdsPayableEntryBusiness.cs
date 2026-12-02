

using FinTrans.Models;
using FinTrans.Repository;
using Org.BouncyCastle.Asn1.Ocsp;
using Shared.Models;

namespace FinTrans.Business
{
    public class TdsPayableEntryBusiness : ITdsPayableEntryBusiness
    {
        readonly ITdsPayableEntryRepository tdsPayableEntryRepository;
        public TdsPayableEntryBusiness(ITdsPayableEntryRepository _tdsPayableEntryRepository)
        {
            tdsPayableEntryRepository = _tdsPayableEntryRepository;
        }
        public async Task<TdsPayableEntryListModel> GetTdsDedEntryList(ReportRequestModel request)
        {
            return await tdsPayableEntryRepository.GetTdsDedEntryList(request);
        }
        public async Task<TdsPayableEntryModel> GetTdsDedEntryInnerGridList(RequestModel req)
        {
            return await tdsPayableEntryRepository.GetTdsDedEntryInnerGridList(req);
        }
        public async Task<ResponseModel> TdsDedEntrySave(TdsPayableEntryModel tdsPayableEntry)
        {
            return await tdsPayableEntryRepository.TdsDedEntrySave(tdsPayableEntry);
        }
        public async Task<ResponseModel> TdsDedEntryDelete(RequestModel request)
        {
            return await tdsPayableEntryRepository.TdsDedEntryDelete(request);
        }
        public async Task<List<DropDownListModel>> GetTdsSectionList()
        {
            return await tdsPayableEntryRepository.GetTdsSectionList();
        }
    }
}
