using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Shared.Models;

namespace FleetTrans.Models
{
    public class VehicleStatusUpdateList
    {
        public List<VehicleStatusUpdatemodel> vehiclestatusList { get; set; }
        public PaginationMetaData PageMetaData { get; set; }
    }
}
