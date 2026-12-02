using FreightMasters.Models;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightMasters.Repository
{
    public interface  IPanDeclarationRepository
    {
        Task<ResponseModel> PanDeclarationSave(PanDeclarationModel panDeclarationModel);
        Task<PanDeclarationList> GetPanDeclarationList(ReportRequestModel request);
        Task<ResponseModel> PanDeclarationDelete(RequestModel requestModel);
        Task<ResponseModel> ChkDuplicatePanDeclaration(RequestModel req);
    }
}
