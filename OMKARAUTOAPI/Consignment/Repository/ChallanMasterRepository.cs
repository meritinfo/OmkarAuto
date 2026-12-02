using Consignment.Models;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using Shared.Models;
using Shared.Repository;
using SqlHelper.Models;
using System.Data;
using System.Data.SqlClient;
using System.Net.Http.Headers;
using System.Net.Http.Json;

namespace Consignment.Repository
{
    public class ChallanMasterRepository : IChallanMasterRepository
    {
        private readonly IOptions<DBModel> dbconnection;
        private ISharedRepository sharedRepository;

        public ChallanMasterRepository(IOptions<DBModel> _dbconnection, ISharedRepository _sharedRepository)
        {
            dbconnection = _dbconnection;
            sharedRepository = _sharedRepository;
        }
        public async Task<ResponseModel> ChallanMasterSave(ChallanMasterModel challan)
        {
            ResponseModel responseModel = new();

            var connection = new SqlConnection(dbconnection.Value.DBConnection);
            connection.Open();
            SqlTransaction transaction;
            transaction = connection.BeginTransaction();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@ChallanId",              challan.ChallanId),
                            new SqlParameter("@ChallanBranch",          challan.ChallanBranch),
                            new SqlParameter("@ChallanNo",              challan.ChallanNo),
                            new SqlParameter("@ChallanDateTime",        challan.ChallanDateTime),
                            new SqlParameter("@ChStatus",               challan.ChStatus),
                            new SqlParameter("@ChSuppYN",               challan.ChSuppYN),
                            new SqlParameter("@ChallanFromStn",         challan.ChallanFromStn),
                            new SqlParameter("@ChallanToStn",           challan.ChallanToStn),
                            new SqlParameter("@DistanceKms",            challan.DistanceKms),
                            new SqlParameter("@ExpArrivalDate",         challan.ExpArrivalDate),
                            new SqlParameter("@MainChallanBranch",      challan.MainChallanBranch),
                            new SqlParameter("@MainChallanNo",          challan.MainChallanNo),
                            new SqlParameter("@BrokerId",               challan.BrokerId),
                            new SqlParameter("@BrokerMblNo",            challan.BrokerMblNo),
                            new SqlParameter("@OwnTruckYN",             challan.OwnTruckYN),
                            new SqlParameter("@TruckNo",                challan.TruckNo),
                            new SqlParameter("@VehicleType",            challan.VehicleType),
                            new SqlParameter("@VehicleMake",            challan.VehicleMake),
                            new SqlParameter("@VehicleModel",           challan.VehicleModel),
                            new SqlParameter("@EngineNo",               challan.EngineNo),
                            new SqlParameter("@ChassisNo",              challan.ChassisNo),
                            new SqlParameter("@VehicleOwnerName",       challan.VehicleOwnerName),
                            new SqlParameter("@VehicleOwnerAdd1",       challan.VehicleOwnerAdd1),
                            new SqlParameter("@VehicleOwnerAdd2",       challan.VehicleOwnerAdd2),
                            new SqlParameter("@VehicleOwnerPanNo",      challan.VehicleOwnerPanNo),
                            new SqlParameter("@PanValid",               challan.PanValid),
                            new SqlParameter("@AadharLinked",           challan.AadharLinked),
                            new SqlParameter("@ItFiled",                challan.ItFiled),
                            new SqlParameter("@VehicleOwnerMblNo",      challan.VehicleOwnerMblNo),
                            new SqlParameter("@VehicleInsDetails",      challan.VehicleInsDetails),
                            new SqlParameter("@PermitValid",            challan.PermitValid),
                            new SqlParameter("@DriverName",             challan.DriverName),
                            new SqlParameter("@DriverAddress",          challan.DriverAddress),
                            new SqlParameter("@DriverLicNo",            challan.DriverLicNo),
                            new SqlParameter("@DriverLicIssuedAt",      challan.DriverLicIssuedAt),
                            new SqlParameter("@DriverLicValid",         challan.DriverLicValid),
                            new SqlParameter("@DriverMblNo",            challan.DriverMblNo),
                            new SqlParameter("@EngagedBy",              challan.EngagedBy),
                            new SqlParameter("@LoadedBy",               challan.LoadedBy),
                            new SqlParameter("@UnLoadingBy",            challan.UnLoadingBy),
                            new SqlParameter("@DeclarationYN",          challan.DeclarationYN),
                            new SqlParameter("@DeclarationRecdBy",      challan.DeclarationRecdBy),
                            new SqlParameter("@OdcLength",              challan.OdcLength),
                            new SqlParameter("@OdcWidth",               challan.OdcWidth),
                            new SqlParameter("@OdcHeight",              challan.OdcHeight),
                            new SqlParameter("@OdcCFT",                 challan.OdcCFT),
                            new SqlParameter("@TotPkgs",                challan.TotPkgs),
                            new SqlParameter("@TotActWt",               challan.TotActWt),
                            new SqlParameter("@TotChrgWt",              challan.TotChrgWt),
                            new SqlParameter("@RatePerTon",             challan.RatePerTon),
                            new SqlParameter("@LorryHire",              challan.LorryHire),
                            new SqlParameter("@ExtraHire1",             challan.ExtraHire1),
                            new SqlParameter("@ExtraHire2",             challan.ExtraHire2),
                            new SqlParameter("@ExtraHire3",             challan.ExtraHire3),
                            new SqlParameter("@Deduction1",             challan.Deduction1),
                            new SqlParameter("@Deduction2",             challan.Deduction2),
                            new SqlParameter("@SubTotal",               challan.SubTotal),
                            new SqlParameter("@TdsPct",                 challan.TdsPct),
                            new SqlParameter("@TdsAmt",                 challan.TdsAmt),
                            new SqlParameter("@TotalHire",              challan.TotalHire),
                            new SqlParameter("@CashAdvance",            challan.CashAdvance),
                            new SqlParameter("@CardAdvance",            challan.CardAdvance),
                            new SqlParameter("@TotalAdvance",           challan.TotalAdvance),
                            new SqlParameter("@Balance",                challan.Balance),
                            new SqlParameter("@BalancePayAt",           challan.BalancePayAt),
                            new SqlParameter("@GeneralRemarks",         challan.GeneralRemarks),
                            new SqlParameter("@Photo1",                 challan.Photo1),
                            new SqlParameter("@Photo2",                 challan.Photo2),
                            new SqlParameter("@Photo3",                 challan.Photo3),
                            new SqlParameter("@TruckDriverImage",       challan.TruckDriverImage),
                            new SqlParameter("@YearId",                 challan.YearId),
                            new SqlParameter("@ModifyRemarks",          challan.ModifyRemarks),
                            new SqlParameter("@LoggedInUser",           challan.LoggedInUser)
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_ChallanMstSave", param);
                    var ChallanId = "0";

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        ChallanId = responseModel.Message;

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < challan.ChallanDtls.Count; i++)
                            {
                                challan.ChallanDtls[i].ChallanId = ChallanId.ToString();
                                responseModel = await ChallanMasterDtlSave(transaction, challan.ChallanDtls[i]);
                                if (!responseModel.Status)
                                {
                                    transaction.Rollback();
                                    i = challan.ChallanDtls.Count;
                                }
                            }
                            if (responseModel.Status)
                            {
                                for (int i = 0; i < challan.ChallanGdm.Count; i++)
                                {
                                    challan.ChallanGdm[i].ChallanId = ChallanId.ToString();
                                    responseModel = await ChallanGdmDtlSave(transaction, challan.ChallanGdm[i]);
                                    if (!responseModel.Status)
                                    {
                                        transaction.Rollback();
                                        i = challan.CnList.Count;
                                    }
                                }
                            }
                        }
                        if (responseModel.Status)
                        {
                            transaction.Commit();
                        }
                        else { transaction.Rollback(); }
                    }
                    else
                    {
                        responseModel.Status = false;
                        transaction.Rollback();
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<ResponseModel> ChallanMasterDtlSave(SqlTransaction transaction, ChallanDetailModel challanDtl)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@ChallanId",  challanDtl.ChallanId),
                            new SqlParameter("@GcYear", challanDtl.GcYear),
                            new SqlParameter("@GcBook", challanDtl.GcBook),
                            new SqlParameter("@GcNoteNo", challanDtl.GcNoteNo),
                            new SqlParameter("@ConsignmentId", challanDtl.ConsignmentId),
                            new SqlParameter("@ChallanFromStn", challanDtl.Fplace),
                            new SqlParameter("@ChallanToStn", challanDtl.Tplace),
                            new SqlParameter("@ChallanPkgs", challanDtl.ChallanPkgs),
                            new SqlParameter("@ChallanWT", challanDtl.ChallanWT),
                            new SqlParameter("@YearId", challanDtl.YearId),

                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_ChallanDtlsSave", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                    }
                    else
                    {
                        responseModel.Status = false;
                    }
                }
            }
            catch (Exception ex)
            {
                // Log exception on database
                //ExceptionModel exceptionModel = new()
                //{
                //    ExceptionMessage = Convert.ToString(ex.Message),
                //    ExceptionType = Convert.ToString(ex.GetType().Name),
                //    ExceptionSource = Convert.ToString(ex.StackTrace)
                //};

                //ExceptionRepository exception = new(dbconnection);
                //await exception.SaveExceptionDetails(exceptionModel);
            }
            return responseModel;
        }
        public async Task<ResponseModel> ChallanGdmDtlSave(SqlTransaction transaction, ChallanGdmDetailModel challanGdm)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@ChallanId",  challanGdm.ChallanId),
                            new SqlParameter("@GdmYear", challanGdm.GdmYear),
                            new SqlParameter("@GdmBook", challanGdm.GdmBook),
                            new SqlParameter("@GdmNo", challanGdm.GdmNo),
                            new SqlParameter("@GdmMasterID", challanGdm.GdmMasterID),
                            new SqlParameter("@GdmPkgs", challanGdm.GdmPkgs),
                            new SqlParameter("@GdmWt", challanGdm.GdmWt)

                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_ChallanGdmDtlSave", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                    }
                    else
                    {
                        responseModel.Status = false;
                    }
                }
            }
            catch (Exception ex)
            {
            }
            return responseModel;
        }
        public async Task<ChallanListModel> GetChallanMasterList(ReportRequestModel request)
        {
            ChallanListModel challanMasterList = new();
            List<ChallanMasterModel> challanList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PageNumber",     request.PageNumber),
                            new SqlParameter("@PageSize",       request.PageSize),
                            new SqlParameter("@SortColumn",     request.SortColumn),
                            new SqlParameter("@SortOrder",      request.SortOrder),
                            new SqlParameter("@Search",         request.Search),
                            new SqlParameter("@FromDate",       request.FromDate),
                            new SqlParameter("@ToDate",         request.ToDate),
                            new SqlParameter("@VehicleNo",      request.FilterStr),
                            new SqlParameter("@ChallanNo",      request.FilterStr1),
                            new SqlParameter("@LoginBranch",    request.FilterStr2),
                            new SqlParameter("@YearId",         request.FilterStr3),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getChallanMasterList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        decimal totalAmt = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalAmount"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            challanList.Add(new ChallanMasterModel
                            {
                                ChallanId = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanId"]),
                                ChallanBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanBranch"]),
                                ChallanNo = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanNo"]),
                                ChallanDateTime = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanDateTime"]),
                                ChStatus = Convert.ToString(dataSet.Tables[0].Rows[i]["ChStatus"]),
                                ChSuppYN = Convert.ToString(dataSet.Tables[0].Rows[i]["ChSuppYN"]),
                                ChallanFromStn = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanFromStn"]),
                                ChallanToStn = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanToStn"]),
                                DistanceKms = Convert.ToString(dataSet.Tables[0].Rows[i]["DistanceKms"]),
                                ExpArrivalDate = Convert.ToString(dataSet.Tables[0].Rows[i]["ExpArrivalDate"]),
                                MainChallanBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["MainChallanBranch"]),
                                MainChallanNo = Convert.ToString(dataSet.Tables[0].Rows[i]["MainChallanNo"]),
                                BrokerId = Convert.ToString(dataSet.Tables[0].Rows[i]["BrokerId"]),
                                BrokerMblNo = Convert.ToString(dataSet.Tables[0].Rows[i]["BrokerMblNo"]),
                                OwnTruckYN = Convert.ToString(dataSet.Tables[0].Rows[i]["OwnTruckYN"]),
                                TruckNo = Convert.ToString(dataSet.Tables[0].Rows[i]["TruckNo"]),
                                VehicleType = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleType"]),
                                VehicleMake = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleMake"]),
                                VehicleModel = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleModel"]),
                                EngineNo = Convert.ToString(dataSet.Tables[0].Rows[i]["EngineNo"]),
                                ChassisNo = Convert.ToString(dataSet.Tables[0].Rows[i]["ChassisNo"]),
                                VehicleOwnerName = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleOwnerName"]),
                                VehicleOwnerAdd1 = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleOwnerAdd1"]),
                                VehicleOwnerAdd2 = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleOwnerAdd2"]),
                                VehicleOwnerPanNo = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleOwnerPanNo"]),
                                PanValid = Convert.ToString(dataSet.Tables[0].Rows[i]["PanValid"]),
                                AadharLinked = Convert.ToString(dataSet.Tables[0].Rows[i]["AadharLinked"]),
                                ItFiled = Convert.ToString(dataSet.Tables[0].Rows[i]["ItFiled"]),
                                VehicleOwnerMblNo = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleOwnerMblNo"]),
                                VehicleInsDetails = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleInsDetails"]),
                                PermitValid = Convert.ToString(dataSet.Tables[0].Rows[i]["PermitValid"]),
                                DriverName= Convert.ToString(dataSet.Tables[0].Rows[i]["DriverName"]),
                                DriverAddress = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverAddress"]),
                                DriverLicNo = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverLicNo"]),
                                DriverLicIssuedAt = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverLicIssuedAt"]),
                                DriverLicValid = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverLicValid"]),
                                DriverMblNo = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverMblNo"]),
                                EngagedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["EngagedBy"]),
                                LoadedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadedBy"]),
                                UnLoadingBy = Convert.ToString(dataSet.Tables[0].Rows[i]["UnLoadingBy"]),
                                DeclarationYN = Convert.ToString(dataSet.Tables[0].Rows[i]["DeclarationYN"]),
                                DeclarationRecdBy = Convert.ToString(dataSet.Tables[0].Rows[i]["DeclarationRecdBy"]),
                                OdcLength = Convert.ToString(dataSet.Tables[0].Rows[i]["OdcLength"]),
                                OdcWidth = Convert.ToString(dataSet.Tables[0].Rows[i]["OdcLength"]),
                                OdcHeight = Convert.ToString(dataSet.Tables[0].Rows[i]["OdcHeight"]),
                                OdcCFT = Convert.ToString(dataSet.Tables[0].Rows[i]["OdcCFT"]),
                                TotActWt = Convert.ToString(dataSet.Tables[0].Rows[i]["TotActWt"]),
                                TotChrgWt = Convert.ToString(dataSet.Tables[0].Rows[i]["TotChrgWt"]),
                                RatePerTon = Convert.ToString(dataSet.Tables[0].Rows[i]["RatePerTon"]),
                                LorryHire= Convert.ToString(dataSet.Tables[0].Rows[i]["LorryHire"]),
                                ExtraHire1 = Convert.ToString(dataSet.Tables[0].Rows[i]["ExtraHire1"]),
                                ExtraHire2 = Convert.ToString(dataSet.Tables[0].Rows[i]["ExtraHire2"]),
                                ExtraHire3 = Convert.ToString(dataSet.Tables[0].Rows[i]["ExtraHire3"]),
                                Deduction1 = Convert.ToString(dataSet.Tables[0].Rows[i]["Deduction1"]),
                                Deduction2 = Convert.ToString(dataSet.Tables[0].Rows[i]["Deduction2"]),
                                SubTotal = Convert.ToString(dataSet.Tables[0].Rows[i]["SubTotal"]),
                                TdsPct = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsPct"]),
                                TdsAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsAmt"]),
                                TotalHire = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalHire"]),
                                CashAdvance = Convert.ToString(dataSet.Tables[0].Rows[i]["CashAdvance"]),
                                CardAdvance = Convert.ToString(dataSet.Tables[0].Rows[i]["CardAdvance"]),
                                TotalAdvance = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalAdvance"]),
                                Balance = Convert.ToString(dataSet.Tables[0].Rows[i]["Balance"]),
                                BalancePayAt = Convert.ToString(dataSet.Tables[0].Rows[i]["BalancePayAt"]),
                                GeneralRemarks = Convert.ToString(dataSet.Tables[0].Rows[i]["GeneralRemarks"]),
                                CreatedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedBy"]),
                                CreatedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedDate"]),
                                ModifiedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedBy"]),
                                ModifiedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedDate"]),
                                Ftmid = Convert.ToString(dataSet.Tables[0].Rows[i]["Ftmid"]),
                                Photo1 = Convert.ToString(dataSet.Tables[0].Rows[i]["Photo1"]),
                                Photo2 = Convert.ToString(dataSet.Tables[0].Rows[i]["Photo2"]),
                                Photo3 = Convert.ToString(dataSet.Tables[0].Rows[i]["Photo3"]),
                                TruckDriverImage = Convert.ToString(dataSet.Tables[0].Rows[i]["TruckDriverImage"]),
                                YearId = Convert.ToString(dataSet.Tables[0].Rows[i]["YearId"]),
                                Cbranch = Convert.ToString(dataSet.Tables[0].Rows[i]["Cbranch"]),
                                FPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["FPlace"]),
                                TPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["TPlace"]),
                                Broker = Convert.ToString(dataSet.Tables[0].Rows[i]["Broker"]),
                            });
                        }

                        challanMasterList.ChallanList = challanList;

                        challanMasterList.PageMetaData = new PaginationMetaData
                        {
                            TotalAmount = totalAmt,
                            TotalCount = totalRecords,
                            CurrentPage = request.PageNumber
                        };
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return challanMasterList;
        }
        public async Task<ChallanMasterModel> GetChallanInnerGridList(RequestModel request)
        {
            ChallanMasterModel challanModel = new()
            {
                ChallanDtls = new List<ChallanDetailModel>(),
                ChallanGdm = new List<ChallanGdmDetailModel>(),
                CnList = new List<ConsignmentModel>(),
                LhpmList = new List<ConsignmentLhpmModel>(),
            };

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                            new SqlParameter("@MasterId", request.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getChallanInnerGrid", param);

                    if (dataSet != null && (dataSet.Tables[0].Rows.Count > 0 || dataSet.Tables[1].Rows.Count > 0))
                    {
                        DataTable table1 = dataSet.Tables[0];
                        DataTable table2 = dataSet.Tables[1];

                        if (table1.Columns.Contains("GdmNo"))
                        {
                            dataSet.Tables.Remove(table1);
                            dataSet.Tables.Remove(table2);

                            dataSet.Tables.Add(table2);
                            dataSet.Tables.Add(table1);
                        }
                       
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            challanModel.ChallanDtls.Add(new ChallanDetailModel
                            {
                                ChallanId = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanId"]),
                                GcYear = Convert.ToString(dataSet.Tables[0].Rows[i]["GcYear"]),
                                GcBook = Convert.ToString(dataSet.Tables[0].Rows[i]["GcBook"]),
                                GcNoteNo = Convert.ToString(dataSet.Tables[0].Rows[i]["GcNoteNo"]),
                                ConsignmentId = Convert.ToString(dataSet.Tables[0].Rows[i]["ConsignmentId"]),
                                Fplace = Convert.ToString(dataSet.Tables[0].Rows[i]["Fplace"]),
                                Tplace = Convert.ToString(dataSet.Tables[0].Rows[i]["Tplace"]),
                                BookingDate = Convert.ToString(dataSet.Tables[0].Rows[i]["BookingDate"]),
                                ChallanPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanPkgs"]),
                                ChallanWT = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanWT"]),
                            });
                        }
                        for (int i = 0; i < dataSet.Tables[1].Rows.Count; i++)
                        {
                            challanModel.ChallanGdm.Add(new ChallanGdmDetailModel
                            {
                                ChallanId = Convert.ToString(dataSet.Tables[1].Rows[i]["ChallanId"]),
                                GdmYear = Convert.ToString(dataSet.Tables[1].Rows[i]["GdmYear"]),
                                GdmBook = Convert.ToString(dataSet.Tables[1].Rows[i]["GdmBook"]),
                                GdmNo = Convert.ToString(dataSet.Tables[1].Rows[i]["GdmNo"]),
                                GdmMasterID = Convert.ToString(dataSet.Tables[1].Rows[i]["GdmMasterID"]),
                                Fplace = Convert.ToString(dataSet.Tables[1].Rows[i]["Fplace"]),
                                Tplace = Convert.ToString(dataSet.Tables[1].Rows[i]["Tplace"]),
                                GdmDate = Convert.ToString(dataSet.Tables[1].Rows[i]["GdmDate"]),
                                GdmPkgs = Convert.ToString(dataSet.Tables[1].Rows[i]["GdmPkgs"]),
                                GdmWt = Convert.ToString(dataSet.Tables[1].Rows[i]["GdmWt"]),
                            });
                        }
                        
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return challanModel;
        }
        public async Task<ResponseModel> ChallanMasterDelete(RequestModel requestModel)
        {
            ResponseModel responseModel = new();

            var connection = new SqlConnection(dbconnection.Value.DBConnection);
            connection.Open();
            SqlTransaction transaction;
            transaction = connection.BeginTransaction();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@ChallanId", requestModel.strRequest),
                            new SqlParameter("@LoggedInUser",  requestModel.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_ChallanMstDelete", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        if (responseModel.Status) { transaction.Commit(); }
                        else { transaction.Rollback(); }
                    }
                    else
                    {
                        responseModel.Status = false;
                        transaction.Rollback();
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<ResponseModel> GetChallanNo(RequestModel requestModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@Branch", requestModel.strRequest),
                            new SqlParameter("@YearId", requestModel.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getChallanNo", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                    }
                    else
                    {
                        responseModel.Status = false;
                    }
                }
            }
            catch (Exception ex)
            {
                responseModel.Status = false;
            }
            return responseModel;
        }
        public async Task<ResponseModel> CheckDuplicateChallan(RequestModel requestModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@Branch", requestModel.strRequest),
                            new SqlParameter("@ChallanNo", requestModel.strRequest1),
                            new SqlParameter("@YearId", requestModel.strRequest2),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_ChkDuplicateChallan", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);                        
                    }
                }
            }
            catch (Exception ex)
            {
            }
            return responseModel;
        }
        public async Task<ChallanMasterModel> GetConsignmentId(RequestModel requestModel)
        {
            ChallanMasterModel challanModel = new()
            {
                ChallanDtls = new List<ChallanDetailModel>(),
            };

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                        new SqlParameter("@GcYear", requestModel.strRequest),
                        new SqlParameter("@GcBook",requestModel.strRequest1),
                        new SqlParameter("@GCNoteNo",requestModel.strRequest2),
                    };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getConsignmentId", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        challanModel.ChallanDtls.Add(new ChallanDetailModel
                        {
                            ChallanId ="",
                            GcYear = Convert.ToString(dataSet.Tables[0].Rows[0]["GcYear"]),
                            GcBook = Convert.ToString(dataSet.Tables[0].Rows[0]["GcBook"]),
                            GcNoteNo = Convert.ToString(dataSet.Tables[0].Rows[0]["GcNoteNo"]),
                            ConsignmentId = Convert.ToString(dataSet.Tables[0].Rows[0]["ConsignmentId"]),
                            Fplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Fplace"]),
                            Tplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Tplace"]),
                            BookingDate = Convert.ToString(dataSet.Tables[0].Rows[0]["BookingDate"]),
                            ChallanPkgs = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanPkgs"]),
                            ChallanWT = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanWT"]),
                        });
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return challanModel;
        }
        public async Task<ChallanMasterModel> GetChallanGdmSearchDetail(RequestModel requestModel)
        {
            ChallanMasterModel challanModel = new()
            {
                ChallanDtls = new List<ChallanDetailModel>(),
                ChallanGdm = new List<ChallanGdmDetailModel>(),
            };

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                        new SqlParameter("@GdmYear", requestModel.strRequest),
                        new SqlParameter("@GdmBook",requestModel.strRequest1),
                        new SqlParameter("@GdmNo",requestModel.strRequest2),
                    };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getChallanGdmSearchDetail", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        challanModel.ChallanGdm.Add(new ChallanGdmDetailModel
                        {
                            GdmYear = Convert.ToString(dataSet.Tables[0].Rows[0]["YearId"]),
                            GdmBook = Convert.ToString(dataSet.Tables[0].Rows[0]["GdmBranch"]),
                            GdmNo = Convert.ToString(dataSet.Tables[0].Rows[0]["GdmNo"]),
                            GdmMasterID = Convert.ToString(dataSet.Tables[0].Rows[0]["GdmMasterID"]),
                            Fplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Fplace"]),
                            Tplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Tplace"]),
                            GdmDate = Convert.ToString(dataSet.Tables[0].Rows[0]["GdmDate"]),
                            GdmPkgs = Convert.ToString(dataSet.Tables[0].Rows[0]["TotalGdmPkgs"]),
                            GdmWt = Convert.ToString(dataSet.Tables[0].Rows[0]["TotalGdmWt"]),
                            TruckNo = Convert.ToString(dataSet.Tables[0].Rows[0]["TruckNo"]),
                        });
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return challanModel;
        }
        public async Task<ChallanMasterModel> GetChallanDetailsFromLR(RequestModel request)
        {
            ChallanMasterModel challanModel = new()
            {
                ChallanDtls = new List<ChallanDetailModel>(),
            };

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@GCNoteNo", request.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getChallanDetailsFromLR", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        challanModel.ChallanFromStn     = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanFromStn"]);
                        challanModel.ChallanToStn       = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanToStn"]);
                        challanModel.DistanceKms        = Convert.ToString(dataSet.Tables[0].Rows[0]["DistanceKms"]);
                        challanModel.BrokerId           = Convert.ToString(dataSet.Tables[0].Rows[0]["BrokerId"]);
                        challanModel.OwnTruckYN         = Convert.ToString(dataSet.Tables[0].Rows[0]["OwnTruckYN"]);
                        challanModel.TruckNo            = Convert.ToString(dataSet.Tables[0].Rows[0]["TruckNo"]);
                        challanModel.VehicleType        = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleType"]);
                        challanModel.VehicleOwnerName   = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerName"]);
                        challanModel.VehicleOwnerAdd1   = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerAdd1"]);
                        challanModel.VehicleOwnerAdd2   = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerAdd2"]);
                        challanModel.VehicleOwnerPanNo  = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerPanNo"]);
                        challanModel.VehicleOwnerMblNo  = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerMblNo"]);
                        challanModel.DriverLicNo        = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverLicNo"]);
                        challanModel.DriverLicValid     = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverLicValid"]);
                        challanModel.DriverMblNo        = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverMblNo"]);
                        challanModel.OdcCFT             = Convert.ToString(dataSet.Tables[0].Rows[0]["OdcCFT"]);
                        challanModel.TotPkgs            = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanPkgs"]);
                        challanModel.TotActWt           = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanWT"]);
                        challanModel.RatePerTon         = Convert.ToString(dataSet.Tables[0].Rows[0]["RatePerTon"]);
                        challanModel.LorryHire          = Convert.ToString(dataSet.Tables[0].Rows[0]["LorryHire"]);
                        challanModel.SubTotal           = Convert.ToString(dataSet.Tables[0].Rows[0]["SubTotal"]);
                        challanModel.CashAdvance        = Convert.ToString(dataSet.Tables[0].Rows[0]["cashAdvance"]);
                        challanModel.Balance            = Convert.ToString(dataSet.Tables[0].Rows[0]["Balance"]);
                        challanModel.VehicleModel       = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleModel"]);
                        challanModel.EngineNo           = Convert.ToString(dataSet.Tables[0].Rows[0]["EngineNo"]);
                        challanModel.ChassisNo          = Convert.ToString(dataSet.Tables[0].Rows[0]["ChassisNo"]);
                        challanModel.EngagedBy          = Convert.ToString(dataSet.Tables[0].Rows[0]["EngagedBy"]);
                        challanModel.LoadedBy           = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadedBy"]);
                        challanModel.Photo1             = Convert.ToString(dataSet.Tables[0].Rows[0]["Advance1"]);
                        challanModel.Photo2             = Convert.ToString(dataSet.Tables[0].Rows[0]["Advance2"]);
                        challanModel.Photo3             = Convert.ToString(dataSet.Tables[0].Rows[0]["Advance3"]);

                        challanModel.ChallanDtls.Add(new ChallanDetailModel
                        {
                            GcYear = Convert.ToString(dataSet.Tables[0].Rows[0]["GcYear"]),
                            GcBook = Convert.ToString(dataSet.Tables[0].Rows[0]["GcBook"]),
                            GcNoteNo = Convert.ToString(dataSet.Tables[0].Rows[0]["GcNoteNo"]),
                            ConsignmentId = Convert.ToString(dataSet.Tables[0].Rows[0]["ConsignmentId"]),
                            Fplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Fplace"]),
                            Tplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Tplace"]),
                            BookingDate = Convert.ToString(dataSet.Tables[0].Rows[0]["BookingDate"]),
                            ChallanPkgs = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanPkgs"]),
                            ChallanWT = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanWT"]),
                        });
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return challanModel;
        }
        public async Task<PanApiResultModel> GetPanValidDetails(RequestModel request)
        {
            PanApiResultModel panresult = new();
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PanNo", request.strRequest),
                            new SqlParameter("@YearId", request.strRequest2),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getPanUsedDetails", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        Reslt res = new();
                        res.number = Convert.ToString(statusData.Tables[0].Rows[0]["PanNo"]);
                        res.name = Convert.ToString(statusData.Tables[0].Rows[0]["OwnerName"]);
                        res.isValid = Convert.ToString(statusData.Tables[0].Rows[0]["ValidYN"])=="Y" ? true : false;
                        res.aadhaarSeedingStatusCode = Convert.ToString(statusData.Tables[0].Rows[0]["AadharYN"]);
                        res.panStatusCode = Convert.ToString(statusData.Tables[0].Rows[0]["DeclarationYN"]);

                        panresult.result = res;
                    }
                    else
                    {
                        var panNo = request.strRequest;
                        //string URL = "http://www.fcube.net/panapi/api.php";

                        //string urlParameters = "?pan=" + request.strRequest;

                        //HttpClient client = new()
                        //{
                        //    BaseAddress = new Uri(URL)
                        //};

                        //client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

                        //HttpResponseMessage response = client.GetAsync(urlParameters).Result;
                        var req = await sharedRepository.GetCompanyShortCode();
                        if (req != null)
                        {
                            request.strRequest2 = req.Message;
                        }

                        var baseurl = await sharedRepository.GetMisApiUrl();
                        string URL = baseurl.Message + "/GetPanApiDetails";
                        using HttpClient client = new HttpClient();

                        HttpResponseMessage response = await client.PostAsJsonAsync(URL, request);

                        if (response.IsSuccessStatusCode)
                        {
                            var result = await response.Content.ReadAsStringAsync();

                            if (result.Contains("number"))
                            {
                                var root = JsonConvert.DeserializeObject<ApiRoot>(result);

                                panresult.result = root.result;

                                if (panresult.result.isValid==true)
                                {
                                    if (panNo.Substring(3, 1)== "P" || panNo.Substring(3, 1) == "H")
                                    {
                                        if (panresult.result.aadhaarSeedingStatusCode=="Y")
                                        {
                                            responseModel = await PanDtlSave(request, panresult.result);
                                        }
                                    }
                                    else
                                    {
                                        responseModel = await PanDtlSave(request, panresult.result);
                                    }
                                }

                            }
                            else {
                                responseModel.Status = false;
                                responseModel.Message = result;
                            }
                            client.Dispose();
                        }
                    }
                }

            }
            catch (Exception ex)
            {

            }
            return panresult;
        }
        public async Task<ResponseModel> PanDtlSave(RequestModel request, Reslt res)
        {
            ResponseModel responseModel = new();

            var connection = new SqlConnection(dbconnection.Value.DBConnection);
            connection.Open();
            SqlTransaction transaction;
            transaction = connection.BeginTransaction();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PanNo",          res.number),
                            new SqlParameter("@ValidYN",        res.isValid==true? "Y" : "N"),
                            new SqlParameter("@AadharYN",       res.aadhaarSeedingStatusCode),
                            new SqlParameter("@ItFiledYN",      "N"),
                            new SqlParameter("@OwnerName",      res.name),
                            new SqlParameter("@EntryThrough",   "A"),
                            new SqlParameter("@LoggedInUser",   request.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_PanUsedSave", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        if (responseModel.Status) { transaction.Commit(); }
                        else { transaction.Rollback(); }
                    }
                    else
                    {
                        responseModel.Status = false;
                        transaction.Rollback();
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<ResponseModel> CheckChallanPrepForLr(RequestModel request)
        {
            ResponseModel responseModel = new();

            var connection = new SqlConnection(dbconnection.Value.DBConnection);
            connection.Open();
            SqlTransaction transaction;
            transaction = connection.BeginTransaction();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@GcYear", request.strRequest),
                            new SqlParameter("@GcBook",request.strRequest1),
                            new SqlParameter("@GCNoteNo",request.strRequest2),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_ChkChallanPrepForLr", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        if (responseModel.Status) { transaction.Commit(); }
                        else { transaction.Rollback(); }
                    }
                    else
                    {
                        responseModel.Status = false;
                        transaction.Rollback();
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<ResponseModel> CheckChallanPrepForGdm(RequestModel request)
        {
            ResponseModel responseModel = new();

            var connection = new SqlConnection(dbconnection.Value.DBConnection);
            connection.Open();
            SqlTransaction transaction;
            transaction = connection.BeginTransaction();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@GdmYear", request.strRequest),
                            new SqlParameter("@GdmBook",request.strRequest1),
                            new SqlParameter("@GdmNo",request.strRequest2),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_ChkChallanPrepForGdm", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        if (responseModel.Status) { transaction.Commit(); }
                        else { transaction.Rollback(); }
                    }
                    else
                    {
                        responseModel.Status = false;
                        transaction.Rollback();
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<ResponseModel> GetChallanPrintPdf(RequestModel request)
        {
            ResponseModel responseModel = new();
            try
            {
                string baseUrl = dbconnection.Value.apiPath + "api/Challan/";

                string UrlParam = "?ChallanId=" + request.strRequest;
                HttpClient client = new HttpClient();
                client.BaseAddress = new Uri(baseUrl);
                client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));


                HttpResponseMessage response = client.GetAsync(UrlParam).Result;

                if (response.IsSuccessStatusCode)
                {
                    var result = await response.Content.ReadAsStringAsync();
                    dynamic data = JsonConvert.DeserializeObject(result);
                    if (data!="500")
                    {
                        responseModel.Status = true;
                        responseModel.Message = data;
                    }
                    else
                    {
                        responseModel.Status = false;
                        responseModel.Message = data;
                    }


                    client.Dispose();
                }
            }
            catch (Exception ex)
            {
                responseModel.Status = false;
                responseModel.Message = "Error Fetching Report";
            }
            return responseModel;
        }
        public async Task<ResponseModel> GetPanwiseTdsRate(RequestModel requestModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PanNo", requestModel.strRequest),
                            new SqlParameter("@Date", requestModel.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getPanWiseTdsRate", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                    }
                    else
                    {
                        responseModel.Status = false;
                    }
                }
            }
            catch (Exception ex)
            {
                responseModel.Status = false;
            }
            return responseModel;
        }
        public async Task<ReportRequestModel> GetLhPanTdsRate(RequestModel requestModel)
        {
            ReportRequestModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PanChar", requestModel.strRequest),
                            new SqlParameter("@TdsDt", requestModel.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getLhPanTdsRate", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.FilterStr = Convert.ToString(statusData.Tables[0].Rows[0]["TdsRate"]);
                        responseModel.FilterStr1 = Convert.ToString(statusData.Tables[0].Rows[0]["AadharYN"]);
                        responseModel.FilterStr2 = Convert.ToString(statusData.Tables[0].Rows[0]["DecApplicable"]);
                    }
                }
            }
            catch (Exception ex)
            {
            }
            return responseModel;
        }
        public async Task<ResponseModel> GetBranchPanApiUse(RequestModel requestModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@Branch", requestModel.strRequest),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getBranchPanApiUse", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        
                    }
                }
            }
            catch (Exception ex)
            {
            }
            return responseModel;
        }

        public async Task<ChallanMasterModel> GetChallanEnqDetails(RequestModel req)
        {
            ChallanMasterModel chlnmodel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@ChallanNo", req.strRequest),
                            new SqlParameter("@Branch", req.strRequest1),
                            new SqlParameter("@YearId", req.strRequest2),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getChallanEnqDetails", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        chlnmodel.ChallanId = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanId"]);
                        chlnmodel.ChallanBranch = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanBranch"]);
                        chlnmodel.ChallanNo = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanNo"]);
                        chlnmodel.ChallanDateTime = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanDateTime"]);
                        chlnmodel.ChStatus = Convert.ToString(dataSet.Tables[0].Rows[0]["ChStatus"]);
                        chlnmodel.ChSuppYN = Convert.ToString(dataSet.Tables[0].Rows[0]["ChSuppYN"]);
                        chlnmodel.ChallanFromStn = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanFromStn"]);
                        chlnmodel.ChallanToStn = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanToStn"]);
                        chlnmodel.DistanceKms = Convert.ToString(dataSet.Tables[0].Rows[0]["DistanceKms"]);
                        chlnmodel.ExpArrivalDate = Convert.ToString(dataSet.Tables[0].Rows[0]["ExpArrivalDate"]);
                        chlnmodel.MainChallanBranch = Convert.ToString(dataSet.Tables[0].Rows[0]["MainChallanBranch"]);
                        chlnmodel.MainChallanNo = Convert.ToString(dataSet.Tables[0].Rows[0]["MainChallanNo"]);
                        chlnmodel.BrokerId = Convert.ToString(dataSet.Tables[0].Rows[0]["BrokerId"]);
                        chlnmodel.BrokerMblNo = Convert.ToString(dataSet.Tables[0].Rows[0]["BrokerMblNo"]);
                        chlnmodel.OwnTruckYN = Convert.ToString(dataSet.Tables[0].Rows[0]["OwnTruckYN"]);
                        chlnmodel.TruckNo = Convert.ToString(dataSet.Tables[0].Rows[0]["TruckNo"]);
                        chlnmodel.VehicleType = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleType"]);
                        chlnmodel.VehicleMake = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleMake"]);
                        chlnmodel.VehicleModel = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleModel"]);
                        chlnmodel.EngineNo = Convert.ToString(dataSet.Tables[0].Rows[0]["EngineNo"]);
                        chlnmodel.ChassisNo = Convert.ToString(dataSet.Tables[0].Rows[0]["ChassisNo"]);
                        chlnmodel.VehicleOwnerName = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerName"]);
                        chlnmodel.VehicleOwnerAdd1 = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerAdd1"]);
                        chlnmodel.VehicleOwnerAdd2 = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerAdd2"]);
                        chlnmodel.VehicleOwnerPanNo = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerPanNo"]);
                        chlnmodel.PanValid = Convert.ToString(dataSet.Tables[0].Rows[0]["PanValid"]);
                        chlnmodel.AadharLinked = Convert.ToString(dataSet.Tables[0].Rows[0]["AadharLinked"]);
                        chlnmodel.ItFiled = Convert.ToString(dataSet.Tables[0].Rows[0]["ItFiled"]);
                        chlnmodel.VehicleOwnerMblNo = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleOwnerMblNo"]);
                        chlnmodel.VehicleInsDetails = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleInsDetails"]);
                        chlnmodel.PermitValid = Convert.ToString(dataSet.Tables[0].Rows[0]["PermitValid"]);
                        chlnmodel.DriverName = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverName"]);
                        chlnmodel.DriverAddress = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverAddress"]);
                        chlnmodel.DriverLicNo = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverLicNo"]);
                        chlnmodel.DriverLicIssuedAt = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverLicIssuedAt"]);
                        chlnmodel.DriverLicValid = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverLicValid"]);
                        chlnmodel.DriverMblNo = Convert.ToString(dataSet.Tables[0].Rows[0]["DriverMblNo"]);
                        chlnmodel.EngagedBy = Convert.ToString(dataSet.Tables[0].Rows[0]["EngagedBy"]);
                        chlnmodel.LoadedBy = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadedBy"]);
                        chlnmodel.UnLoadingBy = Convert.ToString(dataSet.Tables[0].Rows[0]["UnLoadingBy"]);
                        chlnmodel.DeclarationYN = Convert.ToString(dataSet.Tables[0].Rows[0]["DeclarationYN"]);
                        chlnmodel.DeclarationRecdBy = Convert.ToString(dataSet.Tables[0].Rows[0]["DeclarationRecdBy"]);
                        chlnmodel.OdcLength = Convert.ToString(dataSet.Tables[0].Rows[0]["OdcLength"]);
                        chlnmodel.OdcWidth = Convert.ToString(dataSet.Tables[0].Rows[0]["OdcLength"]);
                        chlnmodel.OdcHeight = Convert.ToString(dataSet.Tables[0].Rows[0]["OdcHeight"]);
                        chlnmodel.OdcCFT = Convert.ToString(dataSet.Tables[0].Rows[0]["OdcCFT"]);
                        chlnmodel.TotActWt = Convert.ToString(dataSet.Tables[0].Rows[0]["TotActWt"]);
                        chlnmodel.TotChrgWt = Convert.ToString(dataSet.Tables[0].Rows[0]["TotChrgWt"]);
                        chlnmodel.RatePerTon = Convert.ToString(dataSet.Tables[0].Rows[0]["RatePerTon"]);
                        chlnmodel.LorryHire = Convert.ToString(dataSet.Tables[0].Rows[0]["LorryHire"]);
                        chlnmodel.ExtraHire1 = Convert.ToString(dataSet.Tables[0].Rows[0]["ExtraHire1"]);
                        chlnmodel.ExtraHire2 = Convert.ToString(dataSet.Tables[0].Rows[0]["ExtraHire2"]);
                        chlnmodel.ExtraHire3 = Convert.ToString(dataSet.Tables[0].Rows[0]["ExtraHire3"]);
                        chlnmodel.Deduction1 = Convert.ToString(dataSet.Tables[0].Rows[0]["Deduction1"]);
                        chlnmodel.Deduction2 = Convert.ToString(dataSet.Tables[0].Rows[0]["Deduction2"]);
                        chlnmodel.SubTotal = Convert.ToString(dataSet.Tables[0].Rows[0]["SubTotal"]);
                        chlnmodel.TdsPct = Convert.ToString(dataSet.Tables[0].Rows[0]["TdsPct"]);
                        chlnmodel.TdsAmt = Convert.ToString(dataSet.Tables[0].Rows[0]["TdsAmt"]);
                        chlnmodel.TotalHire = Convert.ToString(dataSet.Tables[0].Rows[0]["TotalHire"]);
                        chlnmodel.CashAdvance = Convert.ToString(dataSet.Tables[0].Rows[0]["CashAdvance"]);
                        chlnmodel.CardAdvance = Convert.ToString(dataSet.Tables[0].Rows[0]["CardAdvance"]);
                        chlnmodel.TotalAdvance = Convert.ToString(dataSet.Tables[0].Rows[0]["TotalAdvance"]);
                        chlnmodel.Balance = Convert.ToString(dataSet.Tables[0].Rows[0]["Balance"]);
                        chlnmodel.BalancePayAt = Convert.ToString(dataSet.Tables[0].Rows[0]["BalancePayAt"]);
                        chlnmodel.GeneralRemarks = Convert.ToString(dataSet.Tables[0].Rows[0]["GeneralRemarks"]);
                        chlnmodel.TotPkgs = Convert.ToString(dataSet.Tables[0].Rows[0]["TotPkgs"]);

                    }
                }
            }
            catch (Exception ex)
            {

            }
            return chlnmodel;
        }
        public async Task<ChallanMasterModel> GetChallanEnqInnerGridList(RequestModel request)
        {
            ChallanMasterModel challan = new()
            {

                CnList = new List<ConsignmentModel>(),
                LhpmList = new List<ConsignmentLhpmModel>(),

            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@ChallanId", request.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getChallanEnqInnerGridList", param);

                    if (dataSet != null)
                    {

                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            challan.CnList.Add(new ConsignmentModel
                            {
                                ConsignmentID = Convert.ToString(dataSet.Tables[0].Rows[i]["ConsignmentID"]),
                                BookingPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["BookingPlace"]),
                                GcNoteNo = Convert.ToString(dataSet.Tables[0].Rows[i]["GcNoteNo"]),
                                //   BookingStatus = Convert.ToString(dataSet.Tables[0].Rows[i]["BookingStatus"]),
                                BookingDate = Convert.ToString(dataSet.Tables[0].Rows[i]["BookingDate"]),
                                //  EwayBillEntryType = Convert.ToString(dataSet.Tables[0].Rows[i]["EwayBillEntryType"]),
                                //  EwayBillNo = Convert.ToString(dataSet.Tables[0].Rows[i]["EwayBillNo"]),
                                //  EwayBillDate = Convert.ToString(dataSet.Tables[0].Rows[i]["EwayBillDate"]),
                                //  EwayBillExpDate = Convert.ToString(dataSet.Tables[0].Rows[i]["EwayBillExpDate"]),
                                FromPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["FromPlace"]),
                                ToPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["ToPlace"]),
                                //  Kms = Convert.ToString(dataSet.Tables[0].Rows[i]["Kms"]),
                                //   OwnTruck = Convert.ToString(dataSet.Tables[0].Rows[i]["OwnTruck"]),
                                //    TruckNo = Convert.ToString(dataSet.Tables[0].Rows[i]["TruckNo"]),
                                //  BillingParty = Convert.ToString(dataSet.Tables[0].Rows[i]["BillingParty"]),
                                //    BillingBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["BillingBranch"]),
                                //   BusinessBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["BusinessBranch"]),
                                //   BusinessBy = Convert.ToString(dataSet.Tables[0].Rows[i]["BusinessBy"]),
                                //  InvoiceNo = Convert.ToString(dataSet.Tables[0].Rows[i]["InvoiceNo"]),
                                //   InvoiceDate = Convert.ToString(dataSet.Tables[0].Rows[i]["InvoiceDate"]),
                                //   InvoiceValue = Convert.ToString(dataSet.Tables[0].Rows[i]["InvoiceValue"]),
                                //    DeclaredValue = Convert.ToString(dataSet.Tables[0].Rows[i]["DeclaredValue"]),
                                //    CnorId = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorId"]),
                                CnorName = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorName"]),
                                // CnorAdd1 = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorAdd1"]),
                                // CnorAdd2 = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorAdd2"]),
                                // CnorAdd3 = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorAdd3"]),
                                CnorPin = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorPin"]),
                                CnorGst = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorGst"]),
                                //  CnorMobile = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorMobile"]),
                                //  CnorEmail = Convert.ToString(dataSet.Tables[0].Rows[i]["CnorEmail"]),
                                CneeId = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeId"]),
                                CneeName = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeName"]),
                                // CneeAdd1 = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeAdd1"]),
                                // CneeAdd2 = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeAdd2"]),
                                //  CneeAdd3 = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeAdd3"]),
                                //  CneePin = Convert.ToString(dataSet.Tables[0].Rows[i]["CneePin"]),
                                //  CneeGst = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeGst"]),
                                //  CneeMobile = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeMobile"]),
                                //  CneeEmail = Convert.ToString(dataSet.Tables[0].Rows[i]["CneeEmail"]),
                                //  ShipmentNo = Convert.ToString(dataSet.Tables[0].Rows[i]["ShipmentNo"]),
                                //  ShipmentDt = Convert.ToString(dataSet.Tables[0].Rows[i]["ShipmentDt"]),
                                //   ProductId = Convert.ToString(dataSet.Tables[0].Rows[i]["ProductId"]),
                                // ProductDesc = Convert.ToString(dataSet.Tables[0].Rows[i]["ProductDesc"]),
                                // ClassId = Convert.ToString(dataSet.Tables[0].Rows[i]["ClassId"]),
                                //  NoPackages = Convert.ToString(dataSet.Tables[0].Rows[i]["NoPackages"]),
                                // WeightType = Convert.ToString(dataSet.Tables[0].Rows[i]["WeightType"]),
                                ActualWt = Convert.ToString(dataSet.Tables[0].Rows[i]["ActualWt"]),
                                Chargewt = Convert.ToString(dataSet.Tables[0].Rows[i]["Chargewt"]),
                                //   VehicleTypeId = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleTypeId"]),
                                //   RateType = Convert.ToString(dataSet.Tables[0].Rows[i]["RateType"]),
                                //  RateRs = Convert.ToString(dataSet.Tables[0].Rows[i]["RateRs"]),
                                //  GstBy = Convert.ToString(dataSet.Tables[0].Rows[i]["GstBy"]),
                                //    FreightRs = Convert.ToString(dataSet.Tables[0].Rows[i]["FreightRs"]),
                                //     StatisticalRs = Convert.ToString(dataSet.Tables[0].Rows[i]["StatisticalRs"]),
                                //    FovRs = Convert.ToString(dataSet.Tables[0].Rows[i]["FovRs"]),
                                //   DoorCollRs = Convert.ToString(dataSet.Tables[0].Rows[i]["DoorCollRs"]),
                                //   HandlingRs = Convert.ToString(dataSet.Tables[0].Rows[i]["HandlingRs"]),
                                //   LoadingDetnRs = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadingDetnRs"]),
                                //  EnrouteRs = Convert.ToString(dataSet.Tables[0].Rows[i]["EnrouteRs"]),
                                //   MiscRs = Convert.ToString(dataSet.Tables[0].Rows[i]["MiscRs"]),
                                //  DoorDelRs = Convert.ToString(dataSet.Tables[0].Rows[i]["DoorDelRs"]),
                                //   ExtrasRS = Convert.ToString(dataSet.Tables[0].Rows[i]["ExtrasRS"]),
                                //   UnLoadingRs = Convert.ToString(dataSet.Tables[0].Rows[i]["UnLoadingRs"]),
                                //  UnLoadingDetnRs = Convert.ToString(dataSet.Tables[0].Rows[i]["UnLoadingDetnRs"]),
                                //   OthersRs = Convert.ToString(dataSet.Tables[0].Rows[i]["OthersRs"]),
                                //  SubTotalRs = Convert.ToString(dataSet.Tables[0].Rows[i]["SubTotalRs"]),
                                //  GstType = Convert.ToString(dataSet.Tables[0].Rows[i]["GstType"]),
                                //   SgstPct = Convert.ToString(dataSet.Tables[0].Rows[i]["SgstPct"]),
                                //    SgstAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["SgstAmt"]),
                                //   CgstPct = Convert.ToString(dataSet.Tables[0].Rows[i]["CgstPct"]),
                                //  CgstAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["CgstAmt"]),
                                //  IgstPct = Convert.ToString(dataSet.Tables[0].Rows[i]["IgstPct"]),
                                //  IgstAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["IgstAmt"]),
                                // CnBilledYN = Convert.ToString(dataSet.Tables[0].Rows[i]["CnBilledYN"]),
                                //CnBillDate = Convert.ToString(dataSet.Tables[0].Rows[i]["CnBillDate"]),
                                GtotalRs = Convert.ToString(dataSet.Tables[0].Rows[i]["GtotalRs"]),
                                //  GeneralRemarks = Convert.ToString(dataSet.Tables[0].Rows[i]["GeneralRemarks"]),
                                //Attachedfile = Convert.ToString(dataSet.Tables[0].Rows[i]["Attachedfile"]),
                                //  YearId = Convert.ToString(dataSet.Tables[0].Rows[i]["YearId"]),


                            });
                        }
                        for (int i = 0; i < dataSet.Tables[1].Rows.Count; i++)
                        {
                            challan.LhpmList.Add(new ConsignmentLhpmModel
                            {
                                PmtStation = Convert.ToString(dataSet.Tables[1].Rows[i]["PmtStation"]),
                                PmtNo = Convert.ToString(dataSet.Tables[1].Rows[i]["PmtNo"]),
                                PmtDate = Convert.ToString(dataSet.Tables[1].Rows[i]["PmtDate"]),
                                ChallanStn = Convert.ToString(dataSet.Tables[1].Rows[i]["ChallanStn"]),
                                ChallanNo = Convert.ToString(dataSet.Tables[1].Rows[i]["ChallanNo"]),
                                ChallanDate = Convert.ToString(dataSet.Tables[1].Rows[i]["ChallanDate"]),
                                AbType = Convert.ToString(dataSet.Tables[1].Rows[i]["ABType"]),
                                HireAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["HireAmt"]),
                                HamaliAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["HamaliAmt"]),
                                DetenAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["DetenAmt"]),
                                OtherAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["OtherAmt"]),
                                RecoveryAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["RecoveryAmt"]),
                                TdsAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["TdsAmt"]),
                                LhpmAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["LhpmAmt"]),
                                OthDedAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["OthDedAmt"]),
                                Oth2DedAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["Oth2DedAmt"]),
                                DeductRemarks = Convert.ToString(dataSet.Tables[1].Rows[i]["DeductRemarks"]),
                                BenId = Convert.ToString(dataSet.Tables[1].Rows[i]["BenId"]),
                            });
                        }

                    }
                }
            }
            catch (Exception ex)
            {

            }
            return challan;
        }
        public async Task<ChallanMasterModel> GetBrokerPanDetails(RequestModel request)
        {
            ChallanMasterModel challanDetail = new ChallanMasterModel();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@Broker", request.strRequest),
                            new SqlParameter("@YearId", request.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getBrokerPanDetails", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        challanDetail.BrokerMblNo = Convert.ToString(statusData.Tables[0].Rows[0]["BrokerMblNo"]);
                        challanDetail.VehicleOwnerName = Convert.ToString(statusData.Tables[0].Rows[0]["VehicleOwnerName"]);
                        challanDetail.VehicleOwnerPanNo = Convert.ToString(statusData.Tables[0].Rows[0]["VehicleOwnerPanNo"]);
                        challanDetail.DeclarationYN = Convert.ToString(statusData.Tables[0].Rows[0]["DeclarationYN"]);
                    }
                }
            }
            catch (Exception ex)
            {
            }
            return challanDetail;
        }

    }

}
