using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FleetTrans.Models
{
    public class VehicleAdvBalReceiptMstLLPModel
    {
        public string? TransId { get; set; }
        public string? TransBranch { get; set; }
        public string? TransDate { get; set; }
        public string? TripsUptoDate { get; set; }
        public string? PartyId { get; set; }
        public string? CheqCashAmt { get; set; }
        public string? TripOnAcAdj { get; set; }
        public string? OnAcAdjAmt { get; set; }
        public string? AmtRecd { get; set; }
        public string? AmtDed { get; set; }
        public string? AmtTDS { get; set; }
        public string? AmtExtras { get; set; }
        public string? AmtCashDisc { get; set; }
        public string? AmtOtherDed { get; set; }
        public string? AmtExtras1 { get; set; }
        public string? AmtExtras2 { get; set; }
        public string? TotalAmtRecd { get; set; }
        public string? Remarks { get; set; }
        public string? ReceiptType { get; set; }
        public string? NeftYN { get; set; }
        public string? ChequeNo { get; set; }
        public string? ChequeDate { get; set; }
        public string? DebitAc { get; set; }
        public string? FinDocid { get; set; }
        public string? FinDocidJV { get; set; }
        public string? YearId { get; set; }
        public string? VehicleNo { get; set; }
        public string? BranchName { get; set; }
        public string? CreatedBy { get; set; }
        public string? CreatedDate { get; set; }
        public string? ModifiedBy { get; set; }
        public string? ModifiedDate { get; set; }

        public string? LoggedInUser { get; set; }
        public string? Party { get; set; }

        public List<VehicleAdvBalReceiptDtlListLLPmodel>? VehicleAdvBalReceiptDtlList { get; set; }

    }
    public class VehicleAdvBalReceiptDtlListLLPmodel
    {
        public string? LoadId { get; set; }
        public string? LoadBranch { get; set; }
        public string? LoadMemoNo { get; set; }
        public string? LoadDate { get; set; }
        public string? FromPlace { get; set; }
        public string? ToPlace { get; set; }
        public string? VehicleNo { get; set; }
        public string? TripNo { get; set; }
        public string? DueAmt { get; set; }
        public string? PaidAmt { get; set; }
        public string? Received { get; set; }
        public string? Deduction { get; set; }
        public string? TDS { get; set; }
        public string? Extras { get; set; }
        public string? CashDisc { get; set; }
        public string? OtherDed { get; set; }
        public string? Extras1 { get; set; }
        public string? Extras2 { get; set; }
        public string? DtlRemarks { get; set; }



    }
}
