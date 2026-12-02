using FreightMasters.Models;
using Shared.Models;

namespace FreightMasters.Business
{
    /// <summary>
    /// Business interface methods
    /// </summary>
    public interface IDocumentAllotmentBusiness
    {
        Task<ResponseModel> DocumentallotmentSave(DocumentAllotmentModel documentAllotmentModel);
        Task<DocumentAllotmentListModel> GetDocumentAllotmentList(PageRequest request);
        Task<ResponseModel> DocumentAllotmentDelete(RequestModel requestModel);
        Task<ResponseModel> GetDocNumCode(RequestModel requestModel);
        Task<ResponseModel> CheckDocumentRange(ReportRequestModel req);

        Task<ResponseModel> CheckDocumentllpRange(ReportRequestModel req);
        Task<List<DropDownListModel>> GetRangeList(RequestModel req);
        Task<List<DropDownListModel>> GetSeriesllpList(RequestModel req);
        Task<ResponseModel> CheckIncSeries(RequestModel req);
        Task<List<DropDownListModel>> GetDocTypeList();


    }
}

