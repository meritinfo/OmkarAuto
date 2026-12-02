using FreightMasters.Models;
using FreightMasters.Repository;
using Shared.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightMasters.Business
{
    public class PanDeclarationBusiness: IPanDeclarationBusiness
    {
        readonly IPanDeclarationRepository panDeclarationRepository;

        public PanDeclarationBusiness(IPanDeclarationRepository _panDeclarationRepository)
        {
            panDeclarationRepository = _panDeclarationRepository;
        }
        public async   Task<ResponseModel> PanDeclarationSave(PanDeclarationModel panDeclarationModel)
        {
            return await panDeclarationRepository.PanDeclarationSave(panDeclarationModel);
        }
       public async Task<PanDeclarationList> GetPanDeclarationList(ReportRequestModel request)
        {
            return await panDeclarationRepository.GetPanDeclarationList(request);
        }
        public async Task<ResponseModel> PanDeclarationDelete(RequestModel requestModel)
        {
            return await panDeclarationRepository.PanDeclarationDelete(requestModel);
        }

        public async Task<ResponseModel> ChkDuplicatePanDeclaration(RequestModel req)
        {
            return await panDeclarationRepository.ChkDuplicatePanDeclaration(req);
        }

      
    }
}
