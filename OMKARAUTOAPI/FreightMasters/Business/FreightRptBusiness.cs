using DocumentFormat.OpenXml.Office2016.Excel;
using FreightMasters.Models;
using FreightMasters.Repository;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightMasters.Business
{
    public class FreightRptBusiness : IFreightRptBusiness
    {
        readonly IFreightRptRepository freightRptRepository;
        public FreightRptBusiness(IFreightRptRepository _freightRptRepository)
        {
            freightRptRepository = _freightRptRepository;
        }
      
        public async Task<DistanceMasterFrtRptListModel> GetDistanceMasterFrtRptList(ReportRequestModel request)
        {
            return await freightRptRepository.GetDistanceMasterFrtRptList(request);
        }
        public async Task<ResponseModel> ExcelDistanceMasterFrtRptList(ReportRequestModel request)
        {
            return await freightRptRepository.ExcelDistanceMasterFrtRptList(request);
        }

        public async Task<DistanceMasterTripRptListModel> GetDistanceMasterTripRptList(ReportRequestModel request)
        {
            return await freightRptRepository.GetDistanceMasterTripRptList(request);
        }
        public async Task<ResponseModel> ExcelDistanceMasterTripRptList(ReportRequestModel request)
        {
            return await freightRptRepository.ExcelDistanceMasterTripRptList(request);
        }

        public async Task<MRRegisterRptListModel> GetMRRegisterRptList(ReportRequestModel request)
        {
            return await freightRptRepository.GetMRRegisterRptList(request);
        }
        public async Task<ResponseModel> GetMRRegisterRptExcel(ReportRequestModel request)
        {
            return await freightRptRepository.GetMRRegisterRptExcel(request);
        }

        public async Task<OnAccountMRStatusRptListModel> GetOnAccountMRStatusRptList(ReportRequestModel request)
        {
            return await freightRptRepository.GetOnAccountMRStatusRptList(request);
        }
        public async Task<ResponseModel> GetOnAccountMRStatusRptExcel(ReportRequestModel request)
        {
            return await freightRptRepository.GetOnAccountMRStatusRptExcel(request);
        }
       
    }
}
