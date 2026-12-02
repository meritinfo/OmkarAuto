using FinTrans.Models;
using FinTrans.Repository;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinTrans.Business
{
    public class ICICIApiBusiness: IICICIApiBusiness
    {
        readonly IICICIApiRepository iCICIApiRepository;
        public ICICIApiBusiness(IICICIApiRepository _iCICIApiRepository)
        {
            iCICIApiRepository = _iCICIApiRepository;
        }
        public async Task<List<DropDownListModel>> GetDataList()
        {
            return await iCICIApiRepository.GetDataList();
        }
    }
}
