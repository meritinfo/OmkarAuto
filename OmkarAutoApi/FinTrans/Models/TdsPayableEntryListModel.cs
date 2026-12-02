
using Shared.Models;

namespace FinTrans.Models
{
    public class TdsPayableEntryListModel
    {
        public List<TdsPayableEntryModel> TdsPayableEntryList { get; set; }
        public PaginationMetaData PageMetaData { get; set; }

    }
}
