using DocumentFormat.OpenXml.Drawing;
using DocumentFormat.OpenXml.Office2016.Excel;
using FleetTrans.Business;
using FleetTrans.Models;
using FleetTrans.Repository;
using Shared.Models;

namespace FleetTrans.Business
{
    /// <summary>
    /// Business methods
    /// </summary>
    public class VehicleStatusUpdateBusiness : IVehicleStatusUpdateBusiness
    {
        readonly IVehicleStatusUpdateRepository vehicleStatusUpdateRepository;
        public VehicleStatusUpdateBusiness(IVehicleStatusUpdateRepository _vehicleStatusUpdateRepository)
        {
            vehicleStatusUpdateRepository = _vehicleStatusUpdateRepository;
        }

        public async Task<VehicleStatusUpdateList> GetVehicleStatusUpdateList(PageFromDtToDtRequest request)
        {
            return await vehicleStatusUpdateRepository.GetVehicleStatusUpdateList(request);
        }
        public async Task<VehicleStatusUpdatemodel> GetVehicleStatusSearchList(RequestModel request)
        {
            return await vehicleStatusUpdateRepository.GetVehicleStatusSearchList(request);
        }
        public async Task<VehicleStatusUpdatemodel> GetVehicleStatusInnerGridList(RequestModel request)
        {
            return await vehicleStatusUpdateRepository.GetVehicleStatusInnerGridList(request);
        }
        public async Task<ResponseModel> VehicleStatusUpdateSave(VehicleStatusUpdatemodel vehicle)
        {
            return await vehicleStatusUpdateRepository.VehicleStatusUpdateSave(vehicle);
        }
        public async Task<ResponseModel> VehicleStatusUpdateDelete(RequestModel request)
        {
            return await vehicleStatusUpdateRepository.VehicleStatusUpdateDelete(request);
        }
        public async Task<List<DropDownListModel>> GetVehicalStatusList()
        {
            return await vehicleStatusUpdateRepository.GetVehicalStatusList();
        }
    }
}
