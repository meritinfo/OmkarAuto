using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinanceMaster.Models
{
    public  class OnAcPmtSettleMstModel
    {
        public string? MasterId { get; set; }
        public string? SettleBranch { get; set; }
        public string? SettleNo { get; set; }
        public string? SettleDate { get; set; }
        public string? PmtLedger { get; set; }
        public string? SubLedgerId { get; set; }
        public string? SubLedgerDesc { get; set; }
        public string? TotalAmount { get; set; }
        public string? Remarks { get; set; }
        public string? YearId { get; set; }
        public string? LoggedInUser { get; set; }
        public string? BranchName { get; set; }
        public List<OnAcPmtDetailsForSettleModel>? OnAcPmtDetailsForSettleList { get; set; }
        public List<OnAcPmtSettleDtlModel>? OnAcPmtSettleDtlList { get; set; }

    }

    public class OnAcPmtDetailsForSettleModel
    {
        public string? DtlId { get; set; }
        public string? MasterId { get; set; }
        public string? OnAcPmtId { get; set; }
        public string? AmountToSettle { get; set; }
        public string? PmtAmount { get; set; }
        public string? PmtType { get; set; }
        public string? PmtDate { get; set; }

    }

    public class OnAcPmtSettleDtlModel
    {
        public string? DetailId { get; set; }
        public string? MasterId { get; set; }
        public string? SettleAgainstDoc { get; set; }
        public string? DocYear { get; set; }
        public string? DocBranch { get; set; }
        public string? DocNo { get; set; }
        public string? DebitAc { get; set; }
        public string? DtlRemarks { get; set; }
        public string? AmountPaid { get; set; }

    }
}
