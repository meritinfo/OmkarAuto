using DocumentFormat.OpenXml.Office2016.Excel;
using FleetMasters.Models;
using FleetMasters.Repository;
using Shared.Models;

namespace FleetMasters.Business
{
    public class VehicleFltMasterBusiness : IVehicleFltMasterBusiness
    {
        readonly IVehicleFltMasterRepository vehicleFltMasterRepository;
        public VehicleFltMasterBusiness(IVehicleFltMasterRepository _vehicleFltMasterRepository)
        {
            vehicleFltMasterRepository = _vehicleFltMasterRepository;
        }

        /// <summary>
        /// Business method for save vehicle type group master details
        /// </summary>
        /// <param name="vehicleTypeMasterModel"></param>
        public async Task<ResponseModel> VehicleFltMasterSave(VehicleFltMasterModel vehicleFltMasterModel)
        {
            return await vehicleFltMasterRepository.VehicleFltMasterSave(vehicleFltMasterModel);
        }
        public async Task<VehicleFltMasterList> GetVehicleFltMasterList(PageRequest request)
        {
            return await vehicleFltMasterRepository.GetVehicleFltMasterList(request);
        }
        public async Task<ResponseModel> VehicalMasterDetailsDelete(RequestModel req)
        {
            return await vehicleFltMasterRepository.VehicalMasterDetailsDelete(req);
        }
        public async Task<List<DropDownListModel>> GetVehicalTypeList()
        {
            return await vehicleFltMasterRepository.GetVehicalTypeList();
        }
        public async Task<List<DropDownListModel>> GetVehicalTypeGroupList()
        {
            return await vehicleFltMasterRepository.GetVehicalTypeGroupList();
        }
       
        public async Task<List<DropDownListModel>> GetFinCompName()
        {
            return await vehicleFltMasterRepository.GetFinCompName();
        }
        public async Task<List<DropDownListModel>> GetVehicalLedgerAccountList()
        {
            return await vehicleFltMasterRepository.GetVehicalLedgerAccountList();
        }
        public async Task<List<DropDownListModel>> GetVehicalAssetAccountList()
        {
            return await vehicleFltMasterRepository.GetVehicalAssetAccountList();
        }
        public async Task<List<DropDownListModel>> GetVehicalMfrList()
        {
            return await vehicleFltMasterRepository.GetVehicalMfrList();
        }
        public async Task<ResponseModel> ChkVehicalNoExist(RequestModel req)
        {
            return await vehicleFltMasterRepository.ChkVehicalNoExist(req);
        }
        public async Task<VehicleFltMasterModel> GetVehicleFltInnerGridList(RequestModel req)
        {
            return await vehicleFltMasterRepository.GetVehicleFltInnerGridList(req);
        }
        public async Task<List<DropDownListModel>> GetVehicalTypeFltGroupList()
        {
            return await vehicleFltMasterRepository.GetVehicalTypeFltGroupList();
        }
        public async Task<List<DropDownListModel>> GetLoanLedgerAccountList()
        {
            return await vehicleFltMasterRepository.GetLoanLedgerAccountList();
        }
        public async Task<ResponseModel> GetVehicleMasterExcel(ReportRequestModel request)
        {
            return await vehicleFltMasterRepository.GetVehicleMasterExcel(request);
        }
        public async Task<VehicleStatusUpdateModel> GetVehicleStatusInnerGridList(RequestModel request)
        {
            return await vehicleFltMasterRepository.GetVehicleStatusInnerGridList(request);
        }
    }
}
