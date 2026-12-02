using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightMasters.Models
{
    public class ConfigFiscalYearModel
    {
        public string? YearID {  get; set; }
        public string? YearDesc {  get; set; }
        public string? YearLockedHO {  get; set; }
        public string? YearLockedBranch {  get; set; }
        public string? LockOpBal {  get; set; }
        public string? LockCarryForward {  get; set; }
    }
}
