using Consignment.Models;
using Microsoft.Extensions.Options;
using Shared.Models;
using SqlHelper.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Repository
{
    public class TarMasterRepository: ITarMasterRepository
    {
        private readonly IOptions<DBModel> dbconnection;

        public TarMasterRepository(IOptions<DBModel> _dbconnection)
        {
            dbconnection = _dbconnection;
        }
        public async Task<ResponseModel> TarMasterSave(TarMasterModel tarMasterModel)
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
                    SqlParameter[] param = {       
                        new SqlParameter("@TarMasterID", tarMasterModel.TarMasterID),
                        new SqlParameter("@TarBranch", tarMasterModel.TarBranch),
                        new SqlParameter("@SlNo", tarMasterModel.SlNo),
                        new SqlParameter("@Alpha", tarMasterModel.Alpha),
                        new SqlParameter("@TarNo", tarMasterModel.TarNo),
                        new SqlParameter("@TarDateTime", tarMasterModel.TarDateTime),
                        new SqlParameter("@CancelYN", tarMasterModel.CancelYN),
                        new SqlParameter("@ChallanYear", tarMasterModel.ChallanYear),
                        new SqlParameter("@ChallanBranch", tarMasterModel.ChallanBranch),
                        new SqlParameter("@ChallanNo", tarMasterModel.ChallanNo),
                        new SqlParameter("@ChallanId", tarMasterModel.ChallanId),
                        new SqlParameter("@TruckNo", tarMasterModel.TruckNo),
                        new SqlParameter("@TotalLoadPkgs", tarMasterModel.TotalLoadPkgs),
                        new SqlParameter("@TotalRecdPkgs", tarMasterModel.TotalRecdPkgs),
                        new SqlParameter("@TotalShortPkgs", tarMasterModel.TotalShortPkgs),
                        new SqlParameter("@TotalExcessPkgs", tarMasterModel.TotalExcessPkgs),
                        new SqlParameter("@Remarks", tarMasterModel.Remarks),
                        new SqlParameter("@YearID", tarMasterModel.YearID),
                        new SqlParameter("@LoggedInUser", tarMasterModel.LoggedInUser ),
                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_TarMasterSave", param);
                    string tarMasterID = "0";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        tarMasterID = Convert.ToString(responseModel.Message);

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < tarMasterModel.TarMasterListData.Count; i++)
                            {
                                tarMasterModel.TarMasterListData[i].TarMasterID = tarMasterID;

                                responseModel = await TarMasterDetailSave(transaction, tarMasterModel.TarMasterListData[i]);
                                if (!responseModel.Status)
                                {
                                    transaction.Rollback();
                                    i = tarMasterModel.TarMasterListData.Count;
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
            }
            catch (Exception ex)
            {
                transaction.Rollback();
            }
            return responseModel;
        }
        public async Task<ResponseModel> TarMasterDetailSave(SqlTransaction transaction, TarDetailModel tarDetailModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param = {
                        new SqlParameter("@TarMasterID", tarDetailModel.TarMasterID),
                        new SqlParameter("@ChallanId", tarDetailModel.ChallanId),
                        new SqlParameter("@GdmHsMasterID", tarDetailModel.GdmHsMasterID),
                        new SqlParameter("@ConsignmentID", tarDetailModel.ConsignmentID),
                        new SqlParameter("@LoadPkgs", tarDetailModel.LoadPkgs),
                        new SqlParameter("@LoadWt", tarDetailModel.LoadWt),
                        new SqlParameter("@RecdPkgs", tarDetailModel.RecdPkgs),
                        new SqlParameter("@RecdWt", tarDetailModel.RecdWt),
                        new SqlParameter("@ShortPkgs", tarDetailModel.ShortPkgs),
                        new SqlParameter("@ShortWt", tarDetailModel.ShortWt),
                        new SqlParameter("@ExcessPkgs", tarDetailModel.ExcessPkgs),
                        new SqlParameter("@ExcessWt", tarDetailModel.ExcessWt),
                        new SqlParameter("@ArrivalStatus", tarDetailModel.ArrivalStatus),
                        new SqlParameter("@DtlRemarks", tarDetailModel.DtlRemarks)

                        };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_TarDetailSave", param);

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

        public async Task<TarMasterList> GetTarMasterList(ReportRequestModel request)
        {
            TarMasterList tarMasterListModel = new();
            List<TarMasterModel> tarList = new();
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
                     new SqlParameter("@Branch",     request.FilterStr)
                 };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getTarMasterList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            tarList.Add(new TarMasterModel
                            {
                                TarMasterID = Convert.ToString(dataSet.Tables[0].Rows[i]["TarMasterID"]),
                                TarBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["TarBranch"]),
                                SlNo = Convert.ToString(dataSet.Tables[0].Rows[i]["SlNo"]),
                                Alpha = Convert.ToString(dataSet.Tables[0].Rows[i]["Alpha"]),
                                TarNo = Convert.ToString(dataSet.Tables[0].Rows[i]["TarNo"]),
                                TarDateTime = Convert.ToString(dataSet.Tables[0].Rows[i]["TarDateTime"]),
                                CancelYN = Convert.ToString(dataSet.Tables[0].Rows[i]["CancelYN"]),
                                ChallanYear = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanYear"]),
                                ChallanBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanBranch"]),
                                ChallanNo = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanNo"]),
                                ChallanId = Convert.ToString(dataSet.Tables[0].Rows[i]["ChallanId"]),
                                TruckNo = Convert.ToString(dataSet.Tables[0].Rows[i]["TruckNo"]),
                                TotalLoadPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalLoadPkgs"]),
                                TotalRecdPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalRecdPkgs"]),
                                TotalShortPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalShortPkgs"]),
                                TotalExcessPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalExcessPkgs"]),
                                Remarks = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                YearID = Convert.ToString(dataSet.Tables[0].Rows[i]["YearID"]),
                                branch = Convert.ToString(dataSet.Tables[0].Rows[i]["branch"]),
                            });
                        }

                        tarMasterListModel.TarList = tarList;

                        tarMasterListModel.PageMetaData = new PaginationMetaData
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
            return tarMasterListModel;
        }
        public async Task<TarMasterModel> GetTarMasterInnerGridList(RequestModel request)
        {
            TarMasterModel tarMasterInnerGridList = new()
            {
                TarMasterListData = new List<TarDetailModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@TarMasterID", request.strRequest),
                        };

                    var resultData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getTarMasterInnerGridList", param);

                    if (resultData != null && resultData.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < resultData.Tables[0].Rows.Count; i++)
                        {
                            tarMasterInnerGridList.TarMasterListData.Add(new TarDetailModel
                            {
                                TarMasterID = Convert.ToString(resultData.Tables[0].Rows[i]["TarMasterID"]),
                                ChallanId = Convert.ToString(resultData.Tables[0].Rows[i]["ChallanId"]),
                                GdmHsMasterID = Convert.ToString(resultData.Tables[0].Rows[i]["GdmHsMasterID"]),
                                ConsignmentID = Convert.ToString(resultData.Tables[0].Rows[i]["ConsignmentID"]),
                                LoadPkgs = Convert.ToString(resultData.Tables[0].Rows[i]["LoadPkgs"]),
                                LoadWt = Convert.ToString(resultData.Tables[0].Rows[i]["LoadWt"]),
                                RecdPkgs = Convert.ToString(resultData.Tables[0].Rows[i]["RecdPkgs"]),
                                RecdWt = Convert.ToString(resultData.Tables[0].Rows[i]["RecdWt"]),
                                ShortPkgs = Convert.ToString(resultData.Tables[0].Rows[i]["ShortPkgs"]),
                                ShortWt = Convert.ToString(resultData.Tables[0].Rows[i]["ShortWt"]),
                                ExcessPkgs = Convert.ToString(resultData.Tables[0].Rows[i]["ExcessPkgs"]),
                                ExcessWt = Convert.ToString(resultData.Tables[0].Rows[i]["ExcessWt"]),
                                ArrivalStatus = Convert.ToString(resultData.Tables[0].Rows[i]["ArrivalStatus"]),
                                DtlRemarks = Convert.ToString(resultData.Tables[0].Rows[i]["DtlRemarks"]),
                                GcNoteNo = Convert.ToString(resultData.Tables[0].Rows[i]["GcNoteNo"])
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return tarMasterInnerGridList;
        }
        public async Task<TarMasterModel> GetTarConsignmentChallan(RequestModel requestModel)
        {
            TarMasterModel tarModel = new()
            {
                TarMasterListData = new List<TarDetailModel>(),
            };

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                        new SqlParameter("@ChallanYear",requestModel.strRequest),
                        new SqlParameter("@ChallanNo",requestModel.strRequest1),
                    };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getTarConsignmentChallan", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        tarModel.TruckNo = Convert.ToString(dataSet.Tables[0].Rows[0]["TruckNo"]);
                        tarModel.ChallanId = Convert.ToString(dataSet.Tables[0].Rows[0]["ChallanId"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            tarModel.TarMasterListData.Add(new TarDetailModel
                            {
                                GdmHsMasterID = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmMasterID"]),
                                GcNoteNo = Convert.ToString(dataSet.Tables[0].Rows[i]["GcNoteNo"]),
                                ConsignmentID = Convert.ToString(dataSet.Tables[i].Rows[i]["ConsignmentId"]),
                                LoadPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadPkgs"]),
                                LoadWt = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadWt"]),
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return tarModel;
        }
        public async Task<ResponseModel> TarMasterDelete(RequestModel req)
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
                            new SqlParameter("@TarMasterID", req.strRequest),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_TarMasterDelete", param);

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
    } 
}
