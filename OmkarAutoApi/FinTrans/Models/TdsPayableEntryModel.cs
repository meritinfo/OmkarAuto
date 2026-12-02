

namespace FinTrans.Models
{
    public class TdsPayableEntryModel
    {
        public string? MasterId { get; set; }
        public string? BranchCode { get; set; }
        public string? DedDate { get; set; }
        public string? TdsSection { get; set; }
        public string? TdsLedgerAc { get; set; }
        public string? TotalGrossAmt { get; set; }
        public string? TotalTdsAmt { get; set; }
        public string? YearId { get; set; }
        public string? FtmidJV { get; set; }
        public string? Branch { get; set; }
        public string? TdsLedger { get; set; }
        public string? CreatedBy { get; set; }
        public string? CreatedDate { get; set; }
        public string? ModifiedBy { get; set; }
        public string? ModifiedDate { get; set; }
        public string? LoggedInUser { get; set; }
        public List<TdsPayableEntryDtlModel> TdsPayableEntryDtlList { get; set; }

    }

    public class TdsPayableEntryDtlModel
    {
        public string? MasterId { get; set; }
        public string? TdsOnAccountOf { get; set; }
        public string? Remarks { get; set; }
        public string? GrossAmt { get; set; }
        public string? DedPct { get; set; }
        public string? TdsAmt { get; set; }
    }
}
