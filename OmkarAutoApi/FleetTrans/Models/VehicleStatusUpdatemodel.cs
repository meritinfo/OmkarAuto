using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FleetTrans.Models
{
    public class VehicleStatusUpdatemodel
    {
        public string? StatusId { get; set; }
        public string? FleetGroupId { get; set; }
        public string? StatusDate { get; set; }
        public string? FleetGroup { get; set; }
        public string? LoggedInUser { get; set; }
        public List<VehicleStatusDetailModel> VehicleStatusDtl { get; set; }
    }
}
