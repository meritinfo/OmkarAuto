using FreightMasters.Models;
using Shared.Models;

namespace FreightMasters.Repository
{
    public interface IConsigneeMasterRepository
    {
        Task<ResponseModel> ConsigneeMasterSave(ConsigneeMasterModel consigneeMasterModel);
        Task<ResponseModel> CheckDuplicateCnorCneeName(RequestModel requestModel);
        Task<ConsigneeCnorList> GetConsigneeCnorList(ReportRequestModel request);
        Task<ResponseModel> ConsigneeCnorMasterDelete(RequestModel requestModel);

    }
}
