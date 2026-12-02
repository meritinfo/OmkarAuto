namespace Consignment.Models
{
    public class DirectLhpmtFinLinkMstModel
    {
        public string? MasterId { get; set; }
        public string? PmtStation { get; set; }
        public string? AppFromDate { get; set; }
        public string? AppToDate { get; set; }
        public string? CbsDate { get; set; }
        public string? PmtType { get; set; }
        public string? BankAc { get; set; }
        public string? Remarks { get; set; }
        public string? YearId { get; set; }
        public string? LoggedInUserID { get; set; }
        public List<DirectLhpmtFinLinkDtlModel> DirectlhpmtfinlinkdtlList { get; set; }

    }
}
