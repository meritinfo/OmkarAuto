using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Models
{
    public class GdmMasterModel
    {

        public string? GdmMasterID { get; set; }
        public string? GdmBranch { get; set; }
        public string? GdmSlNo { get; set; }
        public string? Alpha { get; set; }
        public string? GdmNo { get; set; }
        public string? GdmDate { get; set; }
        public string? GdmFromPlace { get; set; }
        public string? GdmToPlace { get; set; }
        public string? GdmStatus { get; set; }
        public string? TruckNo { get; set; }
        public string? TotalGdmPkgs { get; set; }
        public string? TotalGdmWt { get; set; }
        public string? DeliveryRemarks { get; set; }
        public string? Remarks { get; set; }
        public string? OwnerName { get; set; }
        public string? OwnerPan { get; set; }
        public string? EngineNo { get; set; }
        public string? ChasisNo { get; set; }
        public string? DriverName { get; set; }
        public string? DriverPhone { get; set; }
        public string? LicenseNo { get; set; }
        public string? LicValidUpto { get; set; }
        public string? YearID { get; set; }
        public string? Branch { get; set; }
        public string? Fplace { get; set; }
        public string? Tplace { get; set; }

        public string? LoggedInUser { get; set; }

        public List<GdmMasterDtlModel> GdmMasterListData { get; set; }


    }
    public class GdmMasterDtlModel
    {
        public string? GdmDetailID { get; set; }
        public string? GdmMasterID { get; set; }
        public string? GcYear { get; set; }
        public string? GcBook { get; set; }
        public string? GcNoteNo { get; set; }
        public string? ConsignmentID { get; set; }
        public string? CnPkgs { get; set; }
        public string? CnActWt { get; set; }
        public string? GdmPkgs { get; set; }
        public string? GdmWt { get; set; }
        public string? Remarks { get; set; }

    }


}
