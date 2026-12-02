using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinanceMaster.Models
{
    public class OnAcPaymentsModel
    {
        public string? OnAcPmtId { get; set; }
        public string? PmtBranch { get; set; }
        public string? PmtNo { get; set; }
        public string? PmtDate { get; set; }
        public string? PmtType { get; set; }
        public string? CreditAc { get; set; }
        public string? PmtLedger { get; set; }
        public string? SubLedgerId { get; set; }
        public string? SubLedgerDesc { get; set; }
        public string? PmtAmount { get; set; }
        public string? PmtRemarks { get; set; }
        public string? NeftYN { get; set; }
        public string? ChequeNo { get; set; }
        public string? ChequeDate { get; set; }
        public string? Findocid { get; set; }
        public string? YearId { get; set; }
        public string? BranchName { get; set; }
        public string? PaymentType { get; set; }
        public string? PaymentFor { get; set; }
        public string? LoggedInUser { get; set; }
        public List<OnAcPaymentsModel>? OnAcPaymentsModelDtlList { get; set; }

    }
}
