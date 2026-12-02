using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Models
{
    public class TarMasterModel
    {

        public string? TarMasterID { get; set; }
        public string? TarBranch { get; set; }
        public string? SlNo { get; set; }
        public string? Alpha { get; set; }
        public string? TarNo { get; set; }
        public string? TarDateTime { get; set; }
        public string? CancelYN { get; set; }
        public string? ChallanYear { get; set; }
        public string? ChallanBranch { get; set; }
        public string? ChallanNo { get; set; }
        public string? ChallanId { get; set; }
        public string? TruckNo { get; set; }
        public string? TotalLoadPkgs { get; set; }
        public string? TotalRecdPkgs { get; set; }
        public string? TotalShortPkgs { get; set; }
        public string? TotalExcessPkgs { get; set; }
        public string? Remarks { get; set; }
        public string? YearID { get; set; }
        public string? branch { get; set; }

        public string? LoggedInUser { get; set; }

        public List<TarDetailModel> TarMasterListData { get; set; }
    }

    public class TarDetailModel
    {
        public string? TarMasterID { get; set; }
        public string? ChallanId { get; set; }
        public string? GdmHsMasterID { get; set; }
        public string? ConsignmentID { get; set; }
        public string? LoadPkgs { get; set; }
        public string? LoadWt { get; set; }
        public string? RecdPkgs { get; set; }
        public string? RecdWt { get; set; }
        public string? ShortPkgs { get; set; }
        public string? ShortWt { get; set; }
        public string? ExcessPkgs { get; set; }
        public string? ExcessWt { get; set; }
        public string? ArrivalStatus { get; set; }
        public string? DtlRemarks { get; set; }
        public string? GcNoteNo { get; set; }
    }


}

