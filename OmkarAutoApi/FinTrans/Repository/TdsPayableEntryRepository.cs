
using FinTrans.Models;
using Microsoft.Extensions.Options;
using SqlHelper.Models;
using System.Data.SqlClient;
using Shared.Models;
using System.Transactions;

namespace FinTrans.Repository
{
    public class TdsPayableEntryRepository : ITdsPayableEntryRepository
    {
        private readonly IOptions<DBModel> dbconnection;

        public TdsPayableEntryRepository(IOptions<DBModel> _dbconnection)
        {
            dbconnection = _dbconnection;
        }

        public async Task<TdsPayableEntryListModel> GetTdsDedEntryList(ReportRequestModel request)
        {
            TdsPayableEntryListModel tdsPayableEntryList = new();
            List<TdsPayableEntryModel> tdsPayableList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                            new SqlParameter("@PageNumber", request.PageNumber),
                            new SqlParameter("@PageSize",   request.PageSize),
                            new SqlParameter("@SortColumn", request.SortColumn),
                            new SqlParameter("@SortOrder",  request.SortOrder),
                            new SqlParameter("@Search",     request.Search),
                            new SqlParameter("@FromDate",   request.FromDate),
                            new SqlParameter("@ToDate",     request.ToDate),
                            new SqlParameter("@Branch",     request.FilterStr),
                    };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getTDSPayableEntryList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            tdsPayableList.Add(new TdsPayableEntryModel
                            {
                                MasterId = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterId"]),
                                BranchCode = Convert.ToString(dataSet.Tables[0].Rows[i]["BranchCode"]),
                                DedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["DedDate"]),
                                TdsSection = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsSection"]),
                                TdsLedgerAc = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsLedgerAc"]),
                                TotalGrossAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalGrossAmt"]),
                                TotalTdsAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalTdsAmt"]),
                                YearId = Convert.ToString(dataSet.Tables[0].Rows[i]["YearId"]),
                                FtmidJV = Convert.ToString(dataSet.Tables[0].Rows[i]["FtmidJV"]),
                                Branch = Convert.ToString(dataSet.Tables[0].Rows[i]["Branch"]),
                                TdsLedger = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsLedger"]),
                                CreatedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedBy"]),
                                CreatedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedDate"]),
                                ModifiedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedBy"]),
                                ModifiedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedDate"]),
                            });
                        }

                        tdsPayableEntryList.TdsPayableEntryList = tdsPayableList;

                        tdsPayableEntryList.PageMetaData = new PaginationMetaData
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
            return tdsPayableEntryList;
        }
        public async Task<TdsPayableEntryModel> GetTdsDedEntryInnerGridList(RequestModel req)
        {
            TdsPayableEntryModel tdsPayableEntry = new()
            {
                TdsPayableEntryDtlList = new List<TdsPayableEntryDtlModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@MasterId", req.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getTDSPayableEntryInnergrid", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            tdsPayableEntry.TdsPayableEntryDtlList.Add(new TdsPayableEntryDtlModel
                            {
                                MasterId = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterId"]),
                                TdsOnAccountOf = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsOnAccountOf"]),
                                Remarks = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                GrossAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["GrossAmt"]),
                                DedPct = Convert.ToString(dataSet.Tables[0].Rows[i]["DedPct"]),
                                TdsAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["TdsAmt"]),
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return tdsPayableEntry;
        }
        public async Task<ResponseModel> TdsDedEntrySave(TdsPayableEntryModel tdsPayableEntry)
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
                        new SqlParameter("@Masterid",       tdsPayableEntry.MasterId),
                        new SqlParameter("@BranchCode",     tdsPayableEntry.BranchCode),
                        new SqlParameter("@DedDate",        tdsPayableEntry.DedDate),
                        new SqlParameter("@TdsSection",     tdsPayableEntry.TdsSection),
                        new SqlParameter("@TdsLedgerAc",    tdsPayableEntry.TdsLedgerAc),
                        new SqlParameter("@TotalGrossAmt",  tdsPayableEntry.TotalGrossAmt),
                        new SqlParameter("@TotalTdsAmt",    tdsPayableEntry.TotalTdsAmt),
                        new SqlParameter("@YearId",         tdsPayableEntry.YearId),
                        new SqlParameter("@LoggedInUser",   tdsPayableEntry.LoggedInUser),
                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_TDSPayableEntryMstSave", param);
                    string Masterid = "0";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        Masterid = Convert.ToString(responseModel.Message);
                    }
                    else
                    {
                        responseModel.Status = false;
                    }
                    if (responseModel.Status)
                    {
                        var TdsDtls = tdsPayableEntry.TdsPayableEntryDtlList;

                        for (int i = 0; i < TdsDtls.Count; i++)
                        {

                            SqlParameter[] parameters =
                            {
                                    new SqlParameter("@Masterid",       Masterid.ToString()),
                                    new SqlParameter("@TdsOnAccountOf", TdsDtls[i].TdsOnAccountOf),
                                    new SqlParameter("@Remarks",        TdsDtls[i].Remarks),
                                    new SqlParameter("@GrossAmt",       TdsDtls[i].GrossAmt),
                                    new SqlParameter("@DedPct",         TdsDtls[i].DedPct),
                                    new SqlParameter("@TdsAmt",         TdsDtls[i].TdsAmt),

                            };
                            var data = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_TDSPayableEntryDtlsSave", parameters);

                            if (data != null && data.Tables[0].Rows.Count > 0)
                            {
                                responseModel.Status = Convert.ToBoolean(data.Tables[0].Rows[0]["Status"]);
                                responseModel.Message = Convert.ToString(data.Tables[0].Rows[0]["Message"]);
                            }   
                            if (!responseModel.Status) 
                            { 
                                transaction.Rollback();
                                i = TdsDtls.Count;
                            }
                        }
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
        public async Task<ResponseModel> TdsDedEntryDelete(RequestModel request)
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
                            new SqlParameter("@MasterId", request.strRequest),
                            new SqlParameter("@LoggedInUser", request.strRequest1),
                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_TDSPayableEntryDelete", param);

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
        public async Task<List<DropDownListModel>> GetTdsSectionList()
        {
            List<DropDownListModel> accountList = new();

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param = { };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getTdsSectionList", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < statusData.Tables[0].Rows.Count; i++)
                        {
                            accountList.Add(new DropDownListModel
                            {
                                DataId = Convert.ToString(statusData.Tables[0].Rows[i]["DataId"]),
                                DataName = Convert.ToString(statusData.Tables[0].Rows[i]["DataName"]),
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {
            }
            return accountList;
        }

    }
}
