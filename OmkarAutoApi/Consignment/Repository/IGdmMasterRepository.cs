using Consignment.Models;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Repository
{
    public interface IGdmMasterRepository
    {
        Task<ResponseModel> GdmMasterSave(GdmMasterModel gdmMasterModel);
        Task<GdmMasterListModel> GetGdmMasterList(ReportRequestModel request);
        Task<ResponseModel> GdmMasterDelete(RequestModel req);
        Task<GdmMasterModel> GetGdmMasterInnerGridList(RequestModel request);
        Task<GdmMasterModel> GetConsignmentIdGdm(RequestModel request);
        Task<ResponseModel> GetGdmSlNo(RequestModel requestModel);
        Task<ResponseModel> CheckGdmPrepForLr(RequestModel request);
        Task<ResponseModel> GetGdmManifestPrint(ReportRequestModel request);
    }
}
