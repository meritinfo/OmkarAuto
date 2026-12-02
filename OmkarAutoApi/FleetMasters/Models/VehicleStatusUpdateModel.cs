using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FleetMasters.Models
{
    public class VehicleStatusUpdateModel
    {
        public string? MasterId { get; set; }

        public List<VehicleStatusDetail> DetailList { get; set; }
    }
    public class VehicleStatusDetail
    {
        public string? DetailId { get; set; }
        public string? MasterId { get; set; }
        public string? VehicleNo { get; set; }
        public string? Status { get; set; }
        public string? Remark { get; set; }

    }
}
