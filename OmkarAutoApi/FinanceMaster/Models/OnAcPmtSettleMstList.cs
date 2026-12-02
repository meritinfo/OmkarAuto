using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinanceMaster.Models
{
    public class OnAcPmtSettleMstList
    {
        
       public List<OnAcPmtSettleMstModel> OnAcPmtSettleMstLst { get; set; }
        public PaginationMetaData PageMetaData { get; set; }
    }
}
