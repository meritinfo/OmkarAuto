using Consignment.Models;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Business
{
    public interface ITarMasterBusiness
    
        {
        Task<ResponseModel> TarMasterSave(TarMasterModel tarMasterModel);
        Task<TarMasterModel> GetTarConsignmentChallan(RequestModel requestModel);
        Task<TarMasterList> GetTarMasterList(ReportRequestModel request);
        Task<TarMasterModel> GetTarMasterInnerGridList(RequestModel request);
        Task<ResponseModel> TarMasterDelete(RequestModel req);

    }
}
