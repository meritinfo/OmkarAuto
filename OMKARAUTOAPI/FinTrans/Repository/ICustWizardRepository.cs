using FinTrans.Models;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinTrans.Repository
{
    public interface ICustWizardRepository
    {
        Task<ResponseModel> CustWizardSave(CustWizardModel custWizardModel);
        Task<CustWizardList> GetCustWizardList(PageRequest request);
        Task<CustWizardModel> GetCustWizardDetail();
        Task<ResponseModel> GetCustCreditAc(RequestModel requestModel);
    }
}
