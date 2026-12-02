using DocumentFormat.OpenXml.Office2016.Excel;
using DocumentFormat.OpenXml.Spreadsheet;
using DocumentFormat.OpenXml.Wordprocessing;
using FleetTrans.Models;
using Microsoft.Extensions.Options;
using Microsoft.Office.Interop.Excel;
using Newtonsoft.Json;
using Shared.Models;
using Shared.Repository;
using SqlHelper.Models;
using System.Data;
using System.Data.SqlClient;
using System.Globalization;
using System.Numerics;
using System.Text;
using System.Transactions;

namespace FleetTrans.Repository
{
    public class DieselStatementRepository : IDieselStatementRepository
    {
        private readonly IOptions<DBModel> dbconnection;
        private readonly ISharedRepository sharedRepository;

        public DieselStatementRepository(IOptions<DBModel> _dbconnection, ISharedRepository _sharedRepository)
        {
            dbconnection = _dbconnection;
            sharedRepository = _sharedRepository;
        }

        public async Task<DieselStatementModel> GetDieselStatementSearchList(ReportRequestModel request)
        {
            DieselStatementModel dieselStatementModel = new()
            {
                DieselStatementListData = new List<DieselStatementSearchModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                        new SqlParameter("@Location",   request.Search),
                        new SqlParameter("@FromDate",   request.FromDate),
                        new SqlParameter("@ToDate",     request.ToDate),
                        new SqlParameter("@Vendor",     request.FilterStr),
                        new SqlParameter("@PmtType",    "D")
                    };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getDieselSearchGridList", param);
                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            dieselStatementModel.DieselStatementListData.Add(new DieselStatementSearchModel
                            {
                                PmtId = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtId"]),
                                Branch = Convert.ToString(dataSet.Tables[0].Rows[i]["Branch"]),
                                PmtDate = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtDate"]),
                                VehicleNo = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleNo"]),
                                HsdAdvType = Convert.ToString(dataSet.Tables[0].Rows[i]["HsdAdvTyps"]),
                                TransDesc = Convert.ToString(dataSet.Tables[0].Rows[i]["TransDesc"]),
                                QtyLtrs = Convert.ToString(dataSet.Tables[0].Rows[i]["QtyLtrs"]),
                                RatePerLtr = Convert.ToString(dataSet.Tables[0].Rows[i]["RatePerLtr"]),
                                AmountPaid = Convert.ToString(dataSet.Tables[0].Rows[i]["AmountPaid"]),
                                Remarks = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                Selected = false
                            });
                        }                       
                    }
                }
            }
            catch (Exception ex)
            {
               
            }
            return dieselStatementModel;
        }
        public async Task<DieselStatementModel> GetDieselStatementInnerGridList(RequestModel request)
        {
            DieselStatementModel dieselStatementModel = new()
            {
                DieselStatementListData = new List<DieselStatementSearchModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@MasterId", request.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getDieselStatementInnergrid", param);
                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            dieselStatementModel.DieselStatementListData.Add(new DieselStatementSearchModel
                            {
                                PmtId = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtId"]),
                                Branch = Convert.ToString(dataSet.Tables[0].Rows[i]["Branch"]),
                                PmtDate = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtDate"]),
                                VehicleNo = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleNo"]),
                                HsdAdvType = Convert.ToString(dataSet.Tables[0].Rows[i]["HsdAdvTyps"]),
                                TransDesc = Convert.ToString(dataSet.Tables[0].Rows[i]["TransDesc"]),
                                QtyLtrs = Convert.ToString(dataSet.Tables[0].Rows[i]["QtyLtrs"]),
                                RatePerLtr = Convert.ToString(dataSet.Tables[0].Rows[i]["RatePerLtr"]),
                                AmountPaid = Convert.ToString(dataSet.Tables[0].Rows[i]["AmountPaid"]),
                                Remarks = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                Selected = true
                            });
                        }
                    }



                }
            }
            catch (Exception ex)
            {
                
            }
            return dieselStatementModel;
        }
        public async Task<ResponseModel> SaveDieselStatementDetails(DieselStatementModel dieselStatementModel)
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
                            new SqlParameter("@MasterID"        , dieselStatementModel.MasterID),
                            new SqlParameter("@DfVendor"        , dieselStatementModel.DfVendor),
                            new SqlParameter("@BillStmtNo"      , dieselStatementModel.BillStmtNo),
                            new SqlParameter("@BillStmtDate"    , dieselStatementModel.BillStmtDate),
                            new SqlParameter("@FromDate"        , dieselStatementModel.FromDate),
                            new SqlParameter("@ToDate"          , dieselStatementModel.ToDate),
                            new SqlParameter("@Location"        , dieselStatementModel.Location),
                            new SqlParameter("@StatementFlag"   , "D"),
                            new SqlParameter("@Rate"            , dieselStatementModel.Rate),
                            new SqlParameter("@Remarks"         , dieselStatementModel.Remarks),
                            new SqlParameter("@TotalDslLtrs"    , dieselStatementModel.TotalDslLtrs),
                            new SqlParameter("@GrossDslAmt"     , dieselStatementModel.GrossDslAmt),
                            new SqlParameter("@DiscRateLtr"     , dieselStatementModel.DiscRateLtr),
                            new SqlParameter("@DiscAmt"         , dieselStatementModel.DiscAmt),
                            new SqlParameter("@TotalDslAmt"     , dieselStatementModel.TotalDslAmt),
                            new SqlParameter("@TdsRate"         , dieselStatementModel.TdsRate),
                            new SqlParameter("@TdsAmt"          , dieselStatementModel.TdsAmt),
                            new SqlParameter("@TotalCashAdv"    , dieselStatementModel.TotalCashAdv),
                            new SqlParameter("@TotalNetAmount"  , dieselStatementModel.TotalNetAmount),
                            new SqlParameter("@BranchCode"      , dieselStatementModel.BranchCode),
                            new SqlParameter("@YearID"          , dieselStatementModel.YearId),
                            new SqlParameter("@LoggedInUser"    , dieselStatementModel.LoggedInUser)
                        };                    
                    
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_DieselStatementMstSave", param);                                                               

                    string MasterID = "";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0 )
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        MasterID = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < dieselStatementModel.DieselStatementListData.Count; i++)
                            {
                                if (dieselStatementModel.DieselStatementListData[i].Selected)
                                {
                                    SqlParameter[] paramMisc =
                                    {
                                        new SqlParameter("@MasterID"        , MasterID),
                                        new SqlParameter("@TripPmtId"       , dieselStatementModel.DieselStatementListData[i].PmtId),
                                        new SqlParameter("@VehicleNo"       , dieselStatementModel.DieselStatementListData[i].VehicleNo),
                                        new SqlParameter("@TransDateTime"   , dieselStatementModel.DieselStatementListData[i].PmtDate),
                                        new SqlParameter("@HsdAdvTyps"      , dieselStatementModel.DieselStatementListData[i].HsdAdvType),
                                        new SqlParameter("@DslQty"          , dieselStatementModel.DieselStatementListData[i].QtyLtrs),
                                        new SqlParameter("@DslRate"         , dieselStatementModel.DieselStatementListData[i].RatePerLtr),
                                        new SqlParameter("@Amount"          , dieselStatementModel.DieselStatementListData[i].AmountPaid),
                                    };
                                    var statusMisc = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_DieselStatementDtlsSave", paramMisc);
                                    if (statusMisc != null && statusMisc.Tables[0].Rows.Count > 0)
                                    {
                                        responseModel.Status = Convert.ToBoolean(statusMisc.Tables[0].Rows[0]["Status"]);
                                        responseModel.Message = Convert.ToString(statusMisc.Tables[0].Rows[0]["Message"]);
                                        if (!responseModel.Status)
                                        {
                                            i = dieselStatementModel.DieselStatementListData.Count;
                                            transaction.Rollback();
                                        }
                                    }
                                    else
                                    {
                                        i = dieselStatementModel.DieselStatementListData.Count;
                                        transaction.Rollback();
                                    }
                                   
                                }
                            }                           
                        }
                        else
                        {
                            transaction.Rollback();
                        }
                        if (responseModel.Status)
                        {
                            transaction.Commit();
                        }
                    }
                    else
                    {
                        transaction.Rollback();
                        responseModel.Status = false;
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<DieselStatementList> GetDieselStatementList(ReportRequestModel request)
        {
            DieselStatementList dieselStatementList = new();
            List<DieselStatementModel> dieselList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PageNumber", request.PageNumber),
                            new SqlParameter("@PageSize", request.PageSize),
                            new SqlParameter("@SortColumn", request.SortColumn),
                            new SqlParameter("@SortOrder", request.SortOrder),
                            new SqlParameter("@Search", request.Search),
                            new SqlParameter("@fromDate", request.FromDate),
                            new SqlParameter("@toDate", request.ToDate),
                            new SqlParameter("@StatementFlag", "D"),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getDieselStatementMstList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            dieselList.Add(new DieselStatementModel
                            {
                                MasterID        = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterID"]),
                                DfVendor        = Convert.ToString(dataSet.Tables[0].Rows[i]["DfVendor"]),
                                Vendor          = Convert.ToString(dataSet.Tables[0].Rows[i]["Vendor"]),
                                BillStmtNo      = Convert.ToString(dataSet.Tables[0].Rows[i]["BillStmtNo"]),
                                BillStmtDate    = Convert.ToString(dataSet.Tables[0].Rows[i]["BillStmtDate"]),
                                FromDate        = Convert.ToString(dataSet.Tables[0].Rows[i]["FromDate"]),
                                ToDate          = Convert.ToString(dataSet.Tables[0].Rows[i]["ToDate"]),
                                Findocid        = Convert.ToString(dataSet.Tables[0].Rows[i]["Findocid"]),
                                Location        = Convert.ToString(dataSet.Tables[0].Rows[i]["Location"]),
                                Rate            = Convert.ToString(dataSet.Tables[0].Rows[i]["Rate"]),
                                Remarks         = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                TotalDslLtrs    = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalDslLtrs"]),
                                GrossDslAmt     = Convert.ToString(dataSet.Tables[0].Rows[i]["GrossDslAmt"]),
                                DiscRateLtr     = Convert.ToString(dataSet.Tables[0].Rows[i]["DiscRateLtr"]),
                                DiscAmt         = Convert.ToString(dataSet.Tables[0].Rows[i]["DiscAmt"]),
                                TotalDslAmt     = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalDslAmt"]),
                                TdsRate         = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsRate"]),
                                TdsAmt          = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsAmt"]),
                                TotalCashAdv    = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalCashAdv"]),
                                TotalNetAmount  = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalNetAmount"]),
                                BranchCode      = Convert.ToString(dataSet.Tables[0].Rows[i]["BranchCode"]),
                                YearId          = Convert.ToString(dataSet.Tables[0].Rows[i]["YearId"]),
                                CreatedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedBy"]),
                                CreatedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedDate"]),
                                ModifiedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedBy"]),
                                ModifiedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedDate"]),
                            });
                        }

                        dieselStatementList.DieselList = dieselList;

                        dieselStatementList.PageMetaData = new PaginationMetaData
                        {
                            TotalCount = totalRecords,
                            CurrentPage = request.PageNumber
                        };
                    }
                }
            }
            catch (Exception ex)
            {
               
            }
            return dieselStatementList;
        }
        public async Task<ResponseModel> DieselStatementDetailsDelete(RequestModel request)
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
                            new SqlParameter("@MasterID", request.strRequest),
                            new SqlParameter("@LoggedInUser",  request.strRequest1),
                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_DieselStatementDelete", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                    }
                    else
                    {
                        responseModel.Status = false;
                        transaction.Rollback();
                    }
                    if (responseModel.Status)
                    {
                        transaction.Commit();
                    }
                    else
                    {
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
        public async Task<DieselStatementList> GetHappayDieselList(ReportRequestModel request)
        {
            DieselStatementList dieselStatementList = new();
            List<DieselStatementModel> dieselList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PageNumber", request.PageNumber),
                            new SqlParameter("@PageSize", request.PageSize),
                            new SqlParameter("@SortColumn", request.SortColumn),
                            new SqlParameter("@SortOrder", request.SortOrder),
                            new SqlParameter("@Search", request.Search),
                            new SqlParameter("@fromDate", request.FromDate),
                            new SqlParameter("@toDate", request.ToDate),
                            new SqlParameter("@StatementFlag", "H"),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getHappayStatementMstList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            dieselList.Add(new DieselStatementModel
                            {
                                MasterID        = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterID"]),
                                DfVendor        = Convert.ToString(dataSet.Tables[0].Rows[i]["DfVendor"]),
                                Vendor          = Convert.ToString(dataSet.Tables[0].Rows[i]["Vendor"]),
                                BillStmtNo      = Convert.ToString(dataSet.Tables[0].Rows[i]["BillStmtNo"]),
                                BillStmtDate    = Convert.ToString(dataSet.Tables[0].Rows[i]["BillStmtDate"]),
                                FromDate        = Convert.ToString(dataSet.Tables[0].Rows[i]["FromDate"]),
                                ToDate          = Convert.ToString(dataSet.Tables[0].Rows[i]["ToDate"]),
                                Findocid        = Convert.ToString(dataSet.Tables[0].Rows[i]["Findocid"]),
                                Location        = Convert.ToString(dataSet.Tables[0].Rows[i]["Location"]),
                                Rate            = Convert.ToString(dataSet.Tables[0].Rows[i]["Rate"]),
                                Remarks         = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                TotalDslLtrs    = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalDslLtrs"]),
                                TotalDslAmt     = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalDslAmt"]),
                                TotalCashAdv    = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalCashAdv"]),
                                TotalNetAmount  = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalNetAmount"]),
                                BranchCode      = Convert.ToString(dataSet.Tables[0].Rows[i]["BranchCode"]),
                                YearId          = Convert.ToString(dataSet.Tables[0].Rows[i]["YearId"]),
                            });
                        }

                        dieselStatementList.DieselList = dieselList;

                        dieselStatementList.PageMetaData = new PaginationMetaData
                        {
                            TotalCount = totalRecords,
                            CurrentPage = request.PageNumber
                        };
                    }
                }
            }
            catch (Exception ex)
            {
               
            }
            return dieselStatementList;
        }
        public async Task<DieselStatementModel> GetHappayDieselSearchList(ReportRequestModel request)
        {
            DieselStatementModel dieselStatementModel = new()
            {
                DieselStatementListData = new List<DieselStatementSearchModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                            new SqlParameter("@Location", request.Search),
                            new SqlParameter("@FromDate", request.FromDate),
                            new SqlParameter("@ToDate", request.ToDate),
                            new SqlParameter("@Vendor", request.FilterStr),
                            new SqlParameter("@PmtType", "H")
                    };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getDieselSearchGridList", param);
                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            dieselStatementModel.DieselStatementListData.Add(new DieselStatementSearchModel
                            {
                                PmtId = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtId"]),
                                Branch = Convert.ToString(dataSet.Tables[0].Rows[i]["Branch"]),
                                PmtDate = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtDate"]),
                                VehicleNo = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleNo"]),
                                HsdAdvType = Convert.ToString(dataSet.Tables[0].Rows[i]["HsdAdvTyps"]),
                                TransDesc = Convert.ToString(dataSet.Tables[0].Rows[i]["TransDesc"]),
                                QtyLtrs = Convert.ToString(dataSet.Tables[0].Rows[i]["QtyLtrs"]),
                                RatePerLtr = Convert.ToString(dataSet.Tables[0].Rows[i]["RatePerLtr"]),
                                AmountPaid = Convert.ToString(dataSet.Tables[0].Rows[i]["AmountPaid"]),
                                Remarks = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                Selected = false
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {
               
            }
            return dieselStatementModel;
        }
        public async Task<ResponseModel> SaveHappayStatementDetails(DieselStatementModel dieselStatementModel)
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
                            new SqlParameter("@MasterID"        , dieselStatementModel.MasterID),
                            new SqlParameter("@DfVendor"        , dieselStatementModel.DfVendor),
                            new SqlParameter("@BillStmtNo"      , dieselStatementModel.BillStmtNo),
                            new SqlParameter("@BillStmtDate"    , dieselStatementModel.BillStmtDate),
                            new SqlParameter("@FromDate"        , dieselStatementModel.FromDate),
                            new SqlParameter("@ToDate"          , dieselStatementModel.ToDate),
                            new SqlParameter("@Location"        , dieselStatementModel.Location),
                            new SqlParameter("@StatementFlag"   , "H"),
                            new SqlParameter("@Rate"            , dieselStatementModel.Rate),
                            new SqlParameter("@Remarks"         , dieselStatementModel.Remarks),
                            new SqlParameter("@TotalDslLtrs"    , dieselStatementModel.TotalDslLtrs),
                            new SqlParameter("@TotalDslAmt"     , dieselStatementModel.TotalDslAmt),
                            new SqlParameter("@TotalCashAdv"    , dieselStatementModel.TotalCashAdv),
                            new SqlParameter("@TotalNetAmount"  , dieselStatementModel.TotalNetAmount),
                            new SqlParameter("@BranchCode"      , dieselStatementModel.BranchCode),
                            new SqlParameter("@YearID"          , dieselStatementModel.YearId),
                            new SqlParameter("@LoggedInUser"    , dieselStatementModel.LoggedInUser)
                        };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_HappayStatementMstSave", param);

                    string MasterID = "";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0 )
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        MasterID = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < dieselStatementModel.DieselStatementListData.Count; i++)
                            {
                                if (dieselStatementModel.DieselStatementListData[i].Selected)
                                {
                                    SqlParameter[] paramMisc =
                                    {
                                        new SqlParameter("@MasterID"    , MasterID),
                                        new SqlParameter("@TripPmtId"   , dieselStatementModel.DieselStatementListData[i].PmtId),
                                        new SqlParameter("@VehicleNo"   , dieselStatementModel.DieselStatementListData[i].VehicleNo),
                                        new SqlParameter("@HsdAdvTyps"  , dieselStatementModel.DieselStatementListData[i].HsdAdvType),
                                        new SqlParameter("@DslQty"      , dieselStatementModel.DieselStatementListData[i].QtyLtrs),
                                        new SqlParameter("@DslRate"     , dieselStatementModel.DieselStatementListData[i].RatePerLtr),
                                        new SqlParameter("@Amount"      , dieselStatementModel.DieselStatementListData[i].AmountPaid),
                                    };
                                    var statusMisc = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_HappayStatementDtlsSave", paramMisc);
                                    if (statusMisc != null && statusMisc.Tables[0].Rows.Count > 0)
                                    {
                                        responseModel.Status = Convert.ToBoolean(statusMisc.Tables[0].Rows[0]["Status"]);
                                        responseModel.Message = Convert.ToString(statusMisc.Tables[0].Rows[0]["Message"]);
                                        if (!responseModel.Status)
                                        {
                                            i = dieselStatementModel.DieselStatementListData.Count;
                                            transaction.Rollback();
                                        }
                                    }
                                    else
                                    {
                                        i = dieselStatementModel.DieselStatementListData.Count;
                                        transaction.Rollback();
                                    }

                                }
                            }
                        }
                        else
                        {
                            transaction.Rollback();
                        }
                        if (responseModel.Status)
                        {
                            transaction.Commit();
                        }
                    }
                    else
                    {
                        transaction.Rollback();
                        responseModel.Status = false;
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }       
        
        public async Task<ResponseModel> DieselImportSave(DieselStatementModel dieselStmtModel)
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
                            new SqlParameter("@MasterID"        , dieselStmtModel.MasterID),
                            new SqlParameter("@DfVendor"        , dieselStmtModel.DfVendor),
                            new SqlParameter("@FromDate"        , dieselStmtModel.FromDate),
                            new SqlParameter("@ToDate"          , dieselStmtModel.ToDate),
                            new SqlParameter("@BillStmtDate"    , dieselStmtModel.BillStmtDate),
                            new SqlParameter("@Remarks"         , dieselStmtModel.Remarks),
                            new SqlParameter("@TotalDslLtrs"    , dieselStmtModel.TotalDslLtrs),
                            new SqlParameter("@TotalDslAmt"     , dieselStmtModel.TotalDslAmt),
                            new SqlParameter("@BranchCode"      , dieselStmtModel.BranchCode),
                            new SqlParameter("@YearID"          , dieselStmtModel.YearId),
                            new SqlParameter("@DriverId"        , dieselStmtModel.DriverId),
                            new SqlParameter("@FromLoc"         , dieselStmtModel.FromLoc),
                            new SqlParameter("@ToLoc"           , dieselStmtModel.ToLoc),
                            new SqlParameter("@LoggedInUser"    , dieselStmtModel.LoggedInUser)
                        };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_DieselImpMstSave", param);
                  
                    string MasterID = "";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        MasterID = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < dieselStmtModel.DieselStmtDtlsList.Count; i++)
                            {
                                SqlParameter[] paramMisc =
                                {
                                    new SqlParameter("@MasterID"      , MasterID),
                                    new SqlParameter("@VehicleMasterId"      , dieselStmtModel.DieselStmtDtlsList[i].VehicleMasterId),
                                    new SqlParameter("@TransRefNo"      , dieselStmtModel.DieselStmtDtlsList[i].TransRefNo),
                                    new SqlParameter("@TransDateTime"      , dieselStmtModel.DieselStmtDtlsList[i].TransDateTime),
                                    new SqlParameter("@HsdAdvTyps"       , dieselStmtModel.DieselStmtDtlsList[i].HsdAdvTyps),
                                    new SqlParameter("@DslQty"          , dieselStmtModel.DieselStmtDtlsList[i].DslQty),
                                    new SqlParameter("@DslRate"         , dieselStmtModel.DieselStmtDtlsList[i].DslRate),
                                    new SqlParameter("@Amount"          , dieselStmtModel.DieselStmtDtlsList[i].Amount),
                                };
                                var statusMisc = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_DieselImpDtlsSave", paramMisc);
                                if (statusMisc != null && statusMisc.Tables[0].Rows.Count > 0 )
                                {
                                    responseModel.Status = Convert.ToBoolean(statusMisc.Tables[0].Rows[0]["Status"]);
                                    responseModel.Message = Convert.ToString(statusMisc.Tables[0].Rows[0]["Message"]);
                                    if (!responseModel.Status)
                                    {
                                        i = dieselStmtModel.DieselStmtDtlsList.Count;
                                        transaction.Rollback();
                                    }
                                }
                                else
                                {
                                    i = dieselStmtModel.DieselStmtDtlsList.Count;
                                    transaction.Rollback();
                                }                                
                            }
                        }
                        else
                        {
                            transaction.Rollback();
                        }
                        if (responseModel.Status)
                        {
                            transaction.Commit();
                        }
                    }
                    else
                    {
                        transaction.Rollback();
                        responseModel.Status = false;
                    }
                }
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<DieselStatementList> GetDieselImportList(ReportRequestModel request)
        {
            DieselStatementList dieselStatementList = new();
            List<DieselStatementModel> dieselList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@PageNumber", request.PageNumber),
                            new SqlParameter("@PageSize", request.PageSize),
                            new SqlParameter("@SortColumn", request.SortColumn),
                            new SqlParameter("@SortOrder", request.SortOrder),
                            new SqlParameter("@Search", request.Search),
                            new SqlParameter("@fromDate", request.FromDate),
                            new SqlParameter("@toDate", request.ToDate),
                            new SqlParameter("@Branch", request.FilterStr),
                             new SqlParameter("@Year", request.FilterStr1)
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getDieselImpMstList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            dieselList.Add(new DieselStatementModel
                            {
                                MasterID        = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterID"]),
                                DfVendor        = Convert.ToString(dataSet.Tables[0].Rows[i]["DfVendor"]),
                                Vendor          = Convert.ToString(dataSet.Tables[0].Rows[i]["Vendor"]),
                                BillStmtDate    = Convert.ToString(dataSet.Tables[0].Rows[i]["BillStmtDate"]),
                                FromDate        = Convert.ToString(dataSet.Tables[0].Rows[i]["FromDate"]),
                                ToDate          = Convert.ToString(dataSet.Tables[0].Rows[i]["ToDate"]),
                                Findocid        = Convert.ToString(dataSet.Tables[0].Rows[i]["Findocid"]),
                                Remarks         = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                TotalDslLtrs    = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalDslLtrs"]),
                                TotalDslAmt     = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalDslAmt"]),
                                BranchCode      = Convert.ToString(dataSet.Tables[0].Rows[i]["BranchCode"]),
                                YearId          = Convert.ToString(dataSet.Tables[0].Rows[i]["YearId"]),
                                DriverId        = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverId"]),
                                FromLoc         = Convert.ToString(dataSet.Tables[0].Rows[i]["FromLoc"]),
                                ToLoc           = Convert.ToString(dataSet.Tables[0].Rows[i]["ToLoc"]),
                            });
                        }

                        dieselStatementList.DieselList = dieselList;

                        dieselStatementList.PageMetaData = new PaginationMetaData
                        {
                            TotalCount = totalRecords,
                            CurrentPage = request.PageNumber
                        };
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return dieselStatementList;
        }
        public async Task<DieselStatementModel> GetDieselImportInnerGridList(RequestModel request)
        {
            DieselStatementModel dieselStatementList = new();
            List<DieselStmtDtlsModel> dieselList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@MasterID", request.strRequest),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getDieselStatementInnergrid", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            dieselList.Add(new DieselStmtDtlsModel
                            {
                                MasterID        = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterID"]),
                                VehicleMasterId = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleMasterId"]),
                                TransRefNo      = Convert.ToString(dataSet.Tables[0].Rows[i]["TransRefNo"]),
                                TransDateTime   = Convert.ToString(dataSet.Tables[0].Rows[i]["TransDateTime"]),
                                HsdAdvTyps      = Convert.ToString(dataSet.Tables[0].Rows[i]["HsdAdvTyps"]),
                                DslQty          = Convert.ToString(dataSet.Tables[0].Rows[i]["QtyLtrs"]),
                                DslRate         = Convert.ToString(dataSet.Tables[0].Rows[i]["RatePerLtr"]),
                                Amount          = Convert.ToString(dataSet.Tables[0].Rows[i]["AmountPaid"]),
                                TripPmtId       = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtId"]),
                            });
                        }

                        dieselStatementList.DieselStmtDtlsList = dieselList;

                    }
                }
            }
            catch (Exception ex)
            {

            }
            return dieselStatementList;
        }
        public async Task<DieselStatementModel> GetBpclDetailsList(ReportRequestModel request)
        {
            DieselStatementModel dieselStatementModel = new();
            BpclDieselModel bpclDieselModel = new();
            List<DieselStmtDtlsModel> dieselList = new();
            RequestModel requestModel = new RequestModel();
            try
            {
                string URL = "https://api.cep.bpcl.in/retail/v2/bpcl/smartfleet/";
                requestModel = await sharedRepository.GetBpclAccessParentToken();

                HttpClient client = new()
                {
                    BaseAddress = new Uri(URL)
                };

                client.DefaultRequestHeaders.Add("Authorization", "Bearer " + requestModel.strRequest);
                client.DefaultRequestHeaders.Add("Cookie", "ROUTE=.api-7f4488bdbd-qgbdp");

                var fromdt = Convert.ToDateTime(request.FromDate).ToString("dd/MM/yyyy", CultureInfo.InvariantCulture);
                var todt = Convert.ToDateTime(request.ToDate).ToString("dd/MM/yyyy", CultureInfo.InvariantCulture);

                var data = new
                {
                    reportType= "SALES_TRANSACTION",
                    page ="0",
                    sort = "transactionDate-desc",
                    vehicleNumber = request.FilterStr,
                    pageSize ="100",
                    fromDate = fromdt, 
                    toDate = todt,
                    channel = "Web",
                    accountId = requestModel.strRequest1
                };

                string jsonBody = JsonConvert.SerializeObject(data); 

                var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");

                HttpResponseMessage response = client.PostAsync("report/view", content).Result;

                if (response.IsSuccessStatusCode)
                {
                    var result = await response.Content.ReadAsStringAsync();
                    if (result.Contains("pagination"))
                    {
                        bpclDieselModel = JsonConvert.DeserializeObject<BpclDieselModel>(result);
                        if (bpclDieselModel != null && bpclDieselModel.pagination.totalResults>0) { 
                        
                            for(int i = 0; i < bpclDieselModel.pagination.totalResults; i++)
                            {
                                if (bpclDieselModel.reportData[i].transactionType != "SALE")
                                {
                                    bpclDieselModel.reportData[i].volume = (-Convert.ToDecimal(bpclDieselModel.reportData[i].volume)).ToString();
                                    bpclDieselModel.reportData[i].amount = (-Convert.ToDecimal(bpclDieselModel.reportData[i].amount)).ToString();
                                }
                                dieselList.Add(new DieselStmtDtlsModel
                                {
                                    TransRefNo =  bpclDieselModel.reportData[i].transactionDetail.transactionId,
                                    TransDateTime = bpclDieselModel.reportData[i].createdDT,
                                    HsdAdvTyps = bpclDieselModel.reportData[i].transactionSummary.cardId,
                                    DslQty = bpclDieselModel.reportData[i].volume,
                                    DslRate = bpclDieselModel.reportData[i].transactionDetail.rate,
                                    Amount = bpclDieselModel.reportData[i].amount,
                                });
                            }
                        }
                    }
                    dieselStatementModel.DieselStmtDtlsList = dieselList;
                    
                    client.Dispose();
                }
            }
            catch (Exception ex)
            {
            }
            return dieselStatementModel;
        }
    }
}
