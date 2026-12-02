using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinTrans.Repository
{
    public interface IICICIApiRepository
    {
        Task<List<DropDownListModel>> GetDataList();
    }
}
