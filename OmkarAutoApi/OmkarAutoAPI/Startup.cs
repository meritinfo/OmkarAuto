using AdminMasters.Business;
using AdminMasters.Repository;
using FleetMasters.Business;
using FleetMasters.Repository;
using FleetTrans.Business;
using FleetTrans.Repository;
using Consignment.Business;
using Consignment.Repository;
using FinanceMasters.Business;
using FinanceMasters.Repository;
using HRMasters.Business;
using HRMasters.Repository;
using FinTrans.Business;
using FinTrans.Repository;
using FreightMasters.Business;
using FreightMasters.Repository;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Shared.Business;
using Shared.Repository;
using SqlHelper.Models;
using System.Text;
using AdminMasters.Models;
using FinanceMaster.Repository;
using FinanceMaster.Business;

namespace OmkarAutoAPI
{
    public class Startup
    {
        public Startup(IConfiguration configuration)
        {
            Configuration = configuration;
        }

        public IConfiguration Configuration { get; }

        // This method gets called by the runtime. Use this method to add services to the container.
        public void ConfigureServices(IServiceCollection services)
        {

            services.AddCors();
            services.AddControllers();
            services.Configure<DBModel>(Configuration.GetSection("ConnectionStrings"));
            services.Configure<GSTConfigurationModel>(Configuration.GetSection("GSTConfiguration"));
            services.AddScoped<ISharedBusiness, SharedBusiness>();
            services.AddScoped<ISharedRepository, SharedRepository>();
            services.AddScoped<IDestinationMasterBusiness, DestinationMasterBusiness>();
            services.AddScoped<IDestinationMasterRepository, DestinationMasterRepository>();
            services.AddScoped<IFinAccountsMasterBusiness, FinAccountsMasterBusiness>();
            services.AddScoped<IFinAccountsMasterRepository, FinAccountsMasterRepository>();
            services.AddScoped<IFinGroupMasterBusiness, FinGroupMasterBusiness>();
            services.AddScoped<IFinGroupMasterRepository, FinGroupMasterRepository>();
            services.AddScoped<IOpBrsEntryBusiness, OpBrsEntryBusiness>();
            services.AddScoped<IOpBrsEntryRepository, OpBrsEntryRepository>();
            services.AddScoped<IOpeningBalanceMasterBusiness, OpeningBalanceMasterBusiness>();
            services.AddScoped<IOpeningBalanceMasterRepository, OpeningBalanceMasterRepository>();
            services.AddScoped<IConsignmentBusiness, ConsignmentBusiness>();
            services.AddScoped<IConsignmentRepository, ConsignmentRepository>();
            services.AddScoped<IChequeAllotmentDtlBusiness, ChequeAllotmentDtlBusiness>();
            services.AddScoped<IChequeAllotmentDtlRepository, ChequeAllotmentDtlRepository>();
            services.AddScoped<IChequeAllotmentMstBusiness, ChequeAllotmentMstBusiness>();
            services.AddScoped<IChequeAllotmentMstRepository, ChequeAllotmentMstRepository>();
            services.AddScoped<IDocRenewalMasterBusiness, DocRenewalMasterBusiness>();
            services.AddScoped<IDocRenewalMasterRepository, DocRenewalMasterRepository>();
            services.AddScoped<IBrandMasterBusiness, BrandMasterBusiness>();
            services.AddScoped<IBrandMasterRepository, BrandMasterRepository>();
            services.AddScoped<IFreightRatesMstBusiness, FreightRatesMstBusiness>();
            services.AddScoped<IFreightRatesMstRepository, FreightRatesMstRepository>();
            services.AddScoped<IDistanceMasterFrtRepository, DistanceMasterFrtRepository>();
            services.AddScoped<IDistanceMasterFrtBusiness, DistanceMasterFrtBusiness>();
            services.AddScoped<IDistanceMasterTripRepository, DistanceMasterTripRepository>();
            services.AddScoped<IDistanceMasterTripBusiness, DistanceMasterTripBusiness>();
            services.AddScoped<ICashReceiptPaymentsBusiness, CashReceiptPaymentsBusiness>();
            services.AddScoped<ICashReceiptPaymentsRepository, CashReceiptPaymentsRepository>();
            services.AddScoped<IGstPurchaseMstRepository, GstPurchaseMstRepository>();
            services.AddScoped<IGstPurchaseMstBusiness, GstPurchaseMstBusiness>();
            services.AddScoped<IBankReconcilationRepository, BankReconcilationRepository>();
            services.AddScoped<IBankReconcilationBusiness, BankReconcilationBusiness>();
            services.AddScoped<IBillsTypeRepository, BillsTypeRepository>();
            services.AddScoped<IBillsTypeBusiness, BillsTypeBusiness>();
            services.AddScoped<ISparesLubesMasterRepository, SparesLubesMasterRepository>();
            services.AddScoped<ISparesLubesMasterBusiness, SparesLubesMasterBusiness>();
            services.AddScoped<ITyreModelRepository, TyreModelRepository>();
            services.AddScoped<ITyreModelBusiness, TyreModelBusiness>();
            services.AddScoped<IRoleMasterBusiness, RoleMasterBusiness>();
            services.AddScoped<IRoleMasterRepository, RoleMasterRepository>();
            services.AddScoped<IHrMasterBusiness, HrMasterBusiness>();
            services.AddScoped<IHrMasterRepository, HrMasterRepository>();
            services.AddScoped<IPtSlabMasterBusiness, PtSlabMasterBusiness>();
            services.AddScoped<IPtSlabmasterRepository, PtSlabmasterRepository>();
            services.AddScoped<IMenuFormTypesBusiness, MenuFormTypesBusiness>();
            services.AddScoped<IMenuFormTypesRepository, MenuFormTypesRepository>();
            services.AddScoped<IEmpMasterBusiness, EmpMasterBusiness>();
            services.AddScoped<IEmpMasterRepository, EmpMasterRepository>();
            services.AddScoped<IFinScheduleMasterBusiness, FinScheduleMasterBusiness>();
            services.AddScoped<IFinScheduleMasterRepository, FinScheduleMasterRepository>();
            services.AddScoped<IProductGroupMasterRepository, ProductGroupMasterRepository>();
            services.AddScoped<IBranchMasterBusiness, BranchMasterBusiness>();
            services.AddScoped<IBranchMasterRepository, BranchMasterRepository>();
            services.AddScoped<IProductGroupMasterBusiness, ProductGroupMasterBusiness>();
            services.AddScoped<IProductMasterRepository, ProductMasterRepository>();
            services.AddScoped<IProductMasterBusiness, ProductMasterBusiness>();
            services.AddScoped<IClassificationMasterRepository, ClassificationMasterRepository>();
            services.AddScoped<IClassificationMasterBusiness, ClassificationMasterBusiness>();
            services.AddScoped<IUserRepository, UserRepository>();
            services.AddScoped<IUserBusiness, UserBusiness>();
            services.AddScoped<ITyrePositionMasterRepository, TyrePositionMasterRepository>();
            services.AddScoped<ITyrePositionMasterBusiness, TyrePositionMasterBusiness>();
            services.AddScoped<IRatetypesRepository, RatetypesRepository>();
            services.AddScoped<IRatetypesBusiness, RatetypesBusiness>();
            services.AddScoped<IConsigneeMasterRepository, ConsigneeMasterRepository>();
            services.AddScoped<IConsigneeMasterBusiness, ConsigneeMasterBusiness>();
            services.AddScoped<ICustWizardRepository, CustWizardRepository>();
            services.AddScoped<ICustWizardBusiness, CustWizardBusiness>();
            services.AddScoped<IDocRenewalEntryRepository, DocRenewalEntryRepository>();
            services.AddScoped<IDocRenewalEntryBusiness, DocRenewalEntryBusiness>();
            services.AddScoped<IRolePrivilegesRepository, RolePrivilegesRepository>();
            services.AddScoped<IRolePrivilegesBusiness, RolePrivilegesBusiness>();
            services.AddScoped<IEmpSalaryBusiness, EmpSalaryBusiness>();
            services.AddScoped<IEmpSalaryRepository, EmpSalaryRepository>();
            services.AddScoped<ILoanBusiness, LoanBusiness>();
            services.AddScoped<ILoanRepository, LoanRepository>();
            services.AddScoped<IEmpSalaryCalcBusiness, EmpSalaryCalcBusiness>();
            services.AddScoped<IEmpSalaryCalcRepository, EmpSalaryCalcRepository>();        
            services.AddScoped<IFinRptBusiness, FinRptBusiness>();
            services.AddScoped<IFinRptRepository, FinRptRepository>();
            services.AddScoped<IPayGenerationBusiness, PayGenerationBusiness>();
            services.AddScoped<IPayGenerationRepository, PayGenerationRepository>();
            services.AddScoped<IPaySheetRptBusiness, PaySheetRptBusiness>();
            services.AddScoped<IPaySheetRptRepository, PaySheetRptRepository>();
            services.AddScoped<IDocumentAllotmentBusiness, DocumentAllotmentBusiness>();
            services.AddScoped<IDocumentAllotmentRepository, DocumentAllotmentRepository>();
            services.AddScoped<IMaintanenceMasterBusiness, MaintanenceMasterBusiness>();
            services.AddScoped<IMaintanenceMasterRepository, MaintanenceMasterRepository>();
            services.AddScoped<ITyrePurchaseMasterBusiness, TyrePurchaseMasterBusiness>();
            services.AddScoped<ITyrePurchaseMasterRepository, TyrePurchaseMasterRepository>();
            services.AddScoped<ITyreActivateMasterBusiness, TyreActivateMasterBusiness>();
            services.AddScoped<ITyreActivateMasterRepository, TyreActivateMasterRepository>();
            services.AddScoped<ITyreDeActivateMasterBusiness, TyreDeActivateMasterBusiness>();
            services.AddScoped<ITyreDeActivateMasterRepository, TyreDeActivateMasterRepository>();
            services.AddScoped<ITyreRegroupIssueMasterBusiness, TyreRegroupIssueMasterBusiness>();
            services.AddScoped<ITyreRegroupIssueMasterRepository, TyreRegroupIssueMasterRepository>();
            services.AddScoped<ITyreRegroupRecdMasterBusiness, TyreRegroupRecdMasterBusiness>();
            services.AddScoped<ITyreRegroupRecdMasterRepository, TyreRegroupRecdMasterRepository>();
            services.AddScoped<IBalanceBusiness, BalanceBusiness>();
            services.AddScoped<IBalanceRepository, BalanceRepository>();
            services.AddScoped<ICompanyInfoBusiness, CompanyInfoBusiness>();
            services.AddScoped<ICompanyInfoRepository, CompanyInfoRepository>();
            services.AddScoped<IMrBusiness, MrBusiness>();
            services.AddScoped<IMrRepository, MrRepository>();
            services.AddScoped<ITyreSalesMasterBusiness, TyreSalesMasterBusiness>();
            services.AddScoped<ITyreSalesMasterRepository, TyreSalesMasterRepository>();
            services.AddScoped<IVehicleRepMaintMasterBusiness, VehicleRepMaintMasterBusiness>();
            services.AddScoped<IVehicleRepMaintMasterRepository, VehicleRepMaintMasterRepository>();
            services.AddScoped<ISparesPurchaseMasterBusiness, SparesPurchaseMasterBusiness>();
            services.AddScoped<ISparesPurchaseMasterRepository, SparesPurchaseMasterRepository>();
            services.AddScoped<IBeneficiaryMasterBusiness, BeneficiaryMasterBusiness>();
            services.AddScoped<IBeneficiaryMasterRepository, BeneficiaryMasterRepository>();
            services.AddScoped<ICnorCneeGstBusiness, CnorCneeGstBusiness>();
            services.AddScoped<ICnorCneeGstRepository, CnorCneeGstRepository>();         
            services.AddScoped<IExpenseBudgetsBusiness, ExpenseBudgetsBusiness>();
            services.AddScoped<IExpenseBudgetsRepository, ExpenseBudgetsRepository>();
            services.AddScoped<IPartyGroupMasterBusiness, PartyGroupMasterBusiness>();
            services.AddScoped<IPartyGroupMasterRepository, PartyGroupMasterRepository>();  
            services.AddScoped<ISubLedgerMasterBusiness, SubLedgerMasterBusiness>();
            services.AddScoped<ISubLedgerMasterRepository, SubLedgerMasterRepository>();    
            services.AddScoped<IFleetRptRepository, FleetRptRepository>();
            services.AddScoped<IFleetRptBusiness, FleetRptBusiness>();
            services.AddScoped<IPanWiseTdsRateRepository, PanWiseTdsRateRepository>();
            services.AddScoped<IPanWiseTdsRateBusiness, PanWiseTdsRateBusiness>();
            services.AddScoped<IFreightRptBusiness, FreightRptBusiness>();
            services.AddScoped<IFreightRptRepository, FreightRptRepository>();
            services.AddScoped<IFreightRptBusiness, FreightRptBusiness>();
            services.AddScoped<IBenBankListRepository, BenBankListRepository>();
            services.AddScoped<IBenBankListBusiness, BenBankListBusiness>();
            services.AddScoped<IGstPctValuesRepository, GstPctValuesRepository>();
            services.AddScoped<IGstPctValuesBusiness, GstPctValuesBusiness>();
            services.AddScoped<IChCostTypesBusiness, ChCostTypesBusiness>();
            services.AddScoped<IChCostTypesRepository, ChCostTypesRepository>();
            services.AddScoped<IRatesMasterNewBusiness, RatesMasterNewBusiness>();
            services.AddScoped<IRatesMasterNewRepository, RatesMasterNewRepository>();
            services.AddScoped<ILRBillSeriesBusiness, LRBillSeriesBusiness>();
            services.AddScoped<ILRBillSeriesRepository, LRBillSeriesRepository>();
            services.AddScoped<IAdminGroupMasterBusiness, AdminGroupMasterBusiness>();
            services.AddScoped<IAdminGroupMasterRepository, AdminGroupMasterRepository>();
            services.AddScoped<IBranchCustomerTargetBusiness, BranchCustomerTargetBusiness>();
            services.AddScoped<IBranchCustomerTargetRepository, BranchCustomerTargetRepository>();
            services.AddScoped<IVendorPmtBusiness, VendorPmtBusiness>();
            services.AddScoped<IVendorPmtRepository, VendorPmtRepository>();
            services.AddScoped<IPlTransferBusiness, PlTransferBusiness>();
            services.AddScoped<IPlTransferRepository, PlTransferRepository>();
            services.AddScoped<IFleetGodownMasterBusiness, FleetGodownMasterBusiness>();
            services.AddScoped<IFleetGodownMasterRepository, FleetGodownMasterRepository>();
            services.AddScoped<IGodownStockBusiness, GodownStockBusiness>();
            services.AddScoped<IGodownStockRepository,GodownStockRepository>();
            services.AddScoped<ICreditNoteEntryBusiness, CreditNoteEntryBusiness>();
            services.AddScoped<ICreditNoteEntryRepository, CreditNoteEntryRepository>();
            services.AddScoped<IDebitNoteEntryBusiness, DebitNoteEntryBusiness>();
            services.AddScoped<IDebitNoteEntryRepository, DebitNoteEntryRepository>();
            services.AddScoped<IDocumentMasterBusiness, DocumentMasterBusiness>();
            services.AddScoped<IDocumentMasterRepository, DocumentMasterRepository>();
            services.AddScoped<IOnAcPaymentsRepository, OnAcPaymentsRepository>();
            services.AddScoped<IOnAcPaymentsBusiness, OnAcPaymentsBusiness>();
            services.AddScoped<IPanDeclarationRepository, PanDeclarationRepository>();
            services.AddScoped<IPanDeclarationBusiness, PanDeclarationBusiness>();
            services.AddScoped<IICICIApiBusiness, ICICIApiBusiness>();
            services.AddScoped<IICICIApiRepository, ICICIApiRepository>();
            services.AddScoped<ITdsPayableEntryBusiness, TdsPayableEntryBusiness>();
            services.AddScoped<ITdsPayableEntryRepository, TdsPayableEntryRepository>();

            services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(options =>
            {
                options.RequireHttpsMetadata = false;
                options.SaveToken = true;
                options.TokenValidationParameters = new TokenValidationParameters()
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidAudience = Configuration["Jwt:Audience"],
                    ValidIssuer = Configuration["Jwt:Issuer"],
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Configuration["Jwt:Key"]))
                };
            });
            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "OmkarAutoAPI", Version = "v1" });
                c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
                {
                    In = ParameterLocation.Header,
                    Description = "Please enter a valid token",
                    Name = "Authorization",
                    Type = SecuritySchemeType.Http,
                    BearerFormat = "JWT",
                    Scheme = "Bearer"
                });
                c.AddSecurityRequirement(new OpenApiSecurityRequirement
                {
                    {
                        new OpenApiSecurityScheme
                        {
                            Reference = new OpenApiReference
                            {
                                Type=ReferenceType.SecurityScheme,
                                Id="Bearer"
                            }
                        },
                        new string[]{}
                    }
                });
            });
        }

        // This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            //if (env.IsDevelopment())
            //{
                app.UseDeveloperExceptionPage();
                app.UseSwagger();
                app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "OmkarAutoAPI v1"));
            //}

            app.UseCors(builder => builder
            .AllowAnyHeader()
            .AllowAnyMethod()
            .SetIsOriginAllowed((host) => true)
            .AllowCredentials());

            app.UseHttpsRedirection();

            app.UseRouting();
            app.UseAuthentication();
            app.UseAuthorization();

            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllers();
            });
        }
    }
}
