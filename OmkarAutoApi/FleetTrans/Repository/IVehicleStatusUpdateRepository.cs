using FleetTrans.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Shared.Models;

namespace FleetTrans.Repository
{
    public interface IVehicleStatusUpdateRepository
    {
        Task<VehicleStatusUpdateList> GetVehicleStatusUpdateList(PageFromDtToDtRequest request);
        Task<VehicleStatusUpdatemodel> GetVehicleStatusSearchList(RequestModel request);
        Task<VehicleStatusUpdatemodel> GetVehicleStatusInnerGridList(RequestModel request);
        Task<ResponseModel> VehicleStatusUpdateSave(VehicleStatusUpdatemodel vehicle);
        Task<ResponseModel> VehicleStatusUpdateDelete(RequestModel request);
        Task<List<DropDownListModel>> GetVehicalStatusList();
    }
}
