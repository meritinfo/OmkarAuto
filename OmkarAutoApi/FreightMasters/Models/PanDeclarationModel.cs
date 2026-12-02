using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FreightMasters.Models
{
    public class PanDeclarationModel
    {
        public string? PanId { get; set; }
        public string? YearId { get; set; }
        public string? PanNo { get; set; }
        public string? PanOwner { get; set; }
        public string? Attach1 { get; set; }
        public string? ActiveYN { get; set; }
        public string? Remarks { get; set; }
        public string? LoggedInUser { get; set; }
    }
}
