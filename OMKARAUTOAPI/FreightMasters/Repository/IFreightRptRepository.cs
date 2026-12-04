using FreightMasters.Models;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightMasters.Repository
{
    public interface IFreightRptRepository
    {
        Task<DistanceMasterFrtRptListModel> GetDistanceMasterFrtRptList(ReportRequestModel request);
        Task<ResponseModel> ExcelDistanceMasterFrtRptList(ReportRequestModel request);
        Task<DistanceMasterTripRptListModel> GetDistanceMasterTripRptList(ReportRequestModel request);
        Task<ResponseModel> ExcelDistanceMasterTripRptList(ReportRequestModel request);
        Task<MRRegisterRptListModel> GetMRRegisterRptList(ReportRequestModel request);
        Task<ResponseModel> GetMRRegisterRptExcel(ReportRequestModel request);
        Task<OnAccountMRStatusRptListModel> GetOnAccountMRStatusRptList(ReportRequestModel request);
        Task<ResponseModel> GetOnAccountMRStatusRptExcel(ReportRequestModel request);

    }
}
