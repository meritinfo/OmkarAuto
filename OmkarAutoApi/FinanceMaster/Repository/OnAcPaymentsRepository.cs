using FinanceMaster.Models;
using FinanceMasters.Models;
using Microsoft.Extensions.Options;
using Shared.Models;
using SqlHelper.Models;
using System;
using System.Collections.Generic;
using System.Data.Common;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinanceMaster.Repository
{
    public class OnAcPaymentsRepository : IOnAcPaymentsRepository
    {
        private readonly IOptions<DBModel> dbconnection;

        public OnAcPaymentsRepository(IOptions<DBModel> _dbconnection)
        {
            dbconnection = _dbconnection;
        }
        public async Task<ResponseModel> OnAcPaymentsSave(OnAcPaymentsModel onAcPaymentsModel)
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
                        new SqlParameter("@OnAcPmtId"           , onAcPaymentsModel.OnAcPmtId),
                        new SqlParameter("@PmtBranch"           , onAcPaymentsModel.PmtBranch),
                        new SqlParameter("@PmtNo"               , onAcPaymentsModel.PmtNo),
                        new SqlParameter("@PmtDate"             , onAcPaymentsModel.PmtDate),
                        new SqlParameter("@PmtType"             , onAcPaymentsModel.PmtType),
                        new SqlParameter("@CreditAc"            , onAcPaymentsModel.CreditAc),
                        new SqlParameter("@PmtLedger"           , onAcPaymentsModel.PmtLedger),
                        new SqlParameter("@SubLedgerId"         , onAcPaymentsModel.SubLedgerId),
                        new SqlParameter("@SubLedgerDesc"       , onAcPaymentsModel.SubLedgerDesc),
                        new SqlParameter("@PmtAmount"           , onAcPaymentsModel.PmtAmount),
                        new SqlParameter("@PmtRemarks"          , onAcPaymentsModel.PmtRemarks),
                        new SqlParameter("@NeftYN"              , onAcPaymentsModel.NeftYN),
                        new SqlParameter("@ChequeNo"            , onAcPaymentsModel.ChequeNo),
                        new SqlParameter("@ChequeDate"          , onAcPaymentsModel.ChequeDate),
                        new SqlParameter("@PaymentFor"          , onAcPaymentsModel.PaymentFor),
                        new SqlParameter("@YearId"              , onAcPaymentsModel.YearId),
                        new SqlParameter("@LoggedInUser"        , onAcPaymentsModel.LoggedInUser),

                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_OnAcPaymentsSave", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        if (Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]))
                        {
                            transaction.Commit();
                        }
                        else
                        {
                            transaction.Rollback();
                        }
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
        public async Task<ResponseModel> OnAcPaymentsDelete(RequestModel requestModel)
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
                            new SqlParameter("@OnAcPmtId", requestModel.strRequest),
                            new SqlParameter("@LoggedInUser", requestModel.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_OnAcPaymentDelete", param);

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

        public async Task<List<DropDownListModel>> GetSubLedgerList(RequestModel req)
        {
            List<DropDownListModel> SubAccountTypeList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param = {
                        new SqlParameter("@SubLedgerId",req.strRequest),
                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getSubLedgerList", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < statusData.Tables[0].Rows.Count; i++)
                        {
                            SubAccountTypeList.Add(new DropDownListModel
                            {
                                DataId   = Convert.ToString(statusData.Tables[0].Rows[i]["DataId"]),
                                DataName = Convert.ToString(statusData.Tables[0].Rows[i]["DataName"]),
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return SubAccountTypeList;
        }

        public async Task<OnAcPaymentsModelList> GetOnAcPaymentsList(ReportRequestModel request)
        {
            OnAcPaymentsModelList onAcPaymentsModelList = new();
            List<OnAcPaymentsModel> onAcPaymentsModel = new();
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
                    };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getOnAcPaymentsList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            onAcPaymentsModel.Add(new OnAcPaymentsModel
                            {
                                OnAcPmtId     = Convert.ToString(dataSet.Tables[0].Rows[i]["OnAcPmtId"]),
                                PmtBranch     = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtBranch"]),
                                PmtNo         = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtNo"]),
                                PmtDate       = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtDate"]),
                                PmtType       = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtType"]),
                                CreditAc      = Convert.ToString(dataSet.Tables[0].Rows[i]["CreditAc"]),
                                PmtLedger     = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtLedger"]),
                                SubLedgerId   = Convert.ToString(dataSet.Tables[0].Rows[i]["SubLedgerId"]),
                                SubLedgerDesc = Convert.ToString(dataSet.Tables[0].Rows[i]["SubLedgerDesc"]),
                                PmtAmount     = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtAmount"]),
                                PmtRemarks    = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtRemarks"]),
                                NeftYN        = Convert.ToString(dataSet.Tables[0].Rows[i]["NeftYN"]),
                                ChequeNo      = Convert.ToString(dataSet.Tables[0].Rows[i]["ChequeNo"]),
                                ChequeDate    = Convert.ToString(dataSet.Tables[0].Rows[i]["ChequeDate"]),
                                ///Findocid = Convert.ToString(dataSet.Tables[0].Rows[i]["Findocid"]),
                                YearId        = Convert.ToString(dataSet.Tables[0].Rows[i]["YearId"]),
                                BranchName    = Convert.ToString(dataSet.Tables[0].Rows[i]["BranchName"]),
                                PaymentType   = Convert.ToString(dataSet.Tables[0].Rows[i]["PaymentType"]),
                                PaymentFor = Convert.ToString(dataSet.Tables[0].Rows[i]["PaymentFor"]),
                            });
                        }

                        onAcPaymentsModelList.OnAcPaymentsList = onAcPaymentsModel;

                        onAcPaymentsModelList.PageMetaData = new PaginationMetaData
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
            return onAcPaymentsModelList;
        }

        public async Task<ResponseModel> OnAcPmtSettleMstSave(OnAcPmtSettleMstModel onAcPmtSettleMstModel)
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
                            new SqlParameter("@MasterId"     , onAcPmtSettleMstModel.MasterId ),
                            new SqlParameter("@SettleBranch" , onAcPmtSettleMstModel.SettleBranch ),
                            new SqlParameter("@SettleNo"     , onAcPmtSettleMstModel.SettleNo),
                            new SqlParameter("@SettleDate"   , onAcPmtSettleMstModel.SettleDate),
                            new SqlParameter("@PmtLedger"    , onAcPmtSettleMstModel.PmtLedger),
                            new SqlParameter("@SubLedgerId"  , onAcPmtSettleMstModel.SubLedgerId),
                            new SqlParameter("@SubLedgerDesc", onAcPmtSettleMstModel.SubLedgerDesc),
                            new SqlParameter("@TotalAmount"  , onAcPmtSettleMstModel.TotalAmount),
                            new SqlParameter("@Remarks"      , onAcPmtSettleMstModel.Remarks),
                            new SqlParameter("@YearId"       , onAcPmtSettleMstModel.YearId),
                            new SqlParameter("@LoggedInUser" , onAcPmtSettleMstModel.LoggedInUser),
                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_OnAcPmtSettleMstSave", param);
                    string MasterId = "0";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        MasterId = Convert.ToString(responseModel.Message);

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < onAcPmtSettleMstModel.OnAcPmtDetailsForSettleList.Count; i++)
                            {
                                onAcPmtSettleMstModel.OnAcPmtDetailsForSettleList[i].MasterId = MasterId;

                                responseModel = await OnAcPmtDetailsForSettleSave(transaction, onAcPmtSettleMstModel.OnAcPmtDetailsForSettleList[i]);
                                if (!responseModel.Status)
                                {
                                    transaction.Rollback();
                                    i = onAcPmtSettleMstModel.OnAcPmtDetailsForSettleList.Count;
                                }
                            }
                        }
                        if (responseModel.Status)
                        {
                            for (int i = 0; i < onAcPmtSettleMstModel.OnAcPmtSettleDtlList.Count; i++)
                            {
                                onAcPmtSettleMstModel.OnAcPmtSettleDtlList[i].MasterId = MasterId;

                                responseModel = await OnAcPmtSettleDtlSave(transaction,           onAcPmtSettleMstModel.OnAcPmtSettleDtlList[i]);
                                if (!responseModel.Status)
                                {
                                    transaction.Rollback();
                                    i = onAcPmtSettleMstModel.OnAcPmtSettleDtlList.Count;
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
        public async Task<ResponseModel> OnAcPmtDetailsForSettleSave(SqlTransaction transaction, OnAcPmtDetailsForSettleModel onAcPmtDetailsForSettleModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@MasterId"      ,    onAcPmtDetailsForSettleModel.MasterId),
                            new SqlParameter("@OnAcPmtId"     ,       onAcPmtDetailsForSettleModel.OnAcPmtId),
                            new SqlParameter("@AmountToSettle",  onAcPmtDetailsForSettleModel.AmountToSettle),
                        };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_OnAcPmtDetailsForSettleSave", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status  = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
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

        public async Task<ResponseModel> OnAcPmtSettleDtlSave(SqlTransaction transaction, OnAcPmtSettleDtlModel onAcPmtSettleDtlModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@MasterId"            ,  onAcPmtSettleDtlModel.MasterId),
                            new SqlParameter("@SettleAgainstDoc"    ,  onAcPmtSettleDtlModel.SettleAgainstDoc),
                            new SqlParameter("@DocYear"             ,  onAcPmtSettleDtlModel.DocYear),
                            new SqlParameter("@DocBranch"           ,  onAcPmtSettleDtlModel.DocBranch),
                            new SqlParameter("@DocNo"               ,  onAcPmtSettleDtlModel.DocNo),
                            new SqlParameter("@DtlRemarks"          ,  onAcPmtSettleDtlModel.DtlRemarks),
                            new SqlParameter("@DebitAc"             ,  onAcPmtSettleDtlModel.DebitAc),
                            new SqlParameter("@AmountPaid"          ,  onAcPmtSettleDtlModel.AmountPaid),
                        };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_OnAcPmtSettleDtlSave", param);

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




        public async Task<OnAcPaymentsModelList> GetOnAcPmtSettleSearchList(RequestModel request)
        {
            OnAcPaymentsModelList onAcPaymentsModelList = new();
            List<OnAcPaymentsModel> onAcPaymentsModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                            new SqlParameter("@PmtLedger",        request.strRequest),
                            new SqlParameter("@SubLedgerId",       request.strRequest1),

                    };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getOnAcPmtSettleSearchList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {

                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            onAcPaymentsModel.Add(new OnAcPaymentsModel
                            {
                                OnAcPmtId  = Convert.ToString(dataSet.Tables[0].Rows[i]["OnAcPmtId"]),
                                PmtDate    = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtDate"]),
                                PmtAmount  = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtAmount"]),
                                PmtType    = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtType"]),

                            });
                        }

                        onAcPaymentsModelList.OnAcPaymentsList = onAcPaymentsModel;

                    }
                }
            }
            catch (Exception ex)
            {

            }
            return onAcPaymentsModelList;
        }

        public async Task<OnAcPmtSettleMstList> GetOnAcPmtSettleMstList(ReportRequestModel request)
        {
            OnAcPmtSettleMstList onAcPmtSettleMstList = new();
            List<OnAcPmtSettleMstModel> onAcPmtSettleMstModel = new();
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
                    };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getOnAcPmtSettleMstList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            onAcPmtSettleMstModel.Add(new OnAcPmtSettleMstModel
                            {
                                MasterId      = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterId"]),
                                SettleBranch  = Convert.ToString(dataSet.Tables[0].Rows[i]["SettleBranch"]),
                                SettleNo      = Convert.ToString(dataSet.Tables[0].Rows[i]["SettleNo"]),
                                SettleDate    = Convert.ToString(dataSet.Tables[0].Rows[i]["SettleDate"]),
                                PmtLedger     = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtLedger"]),
                                SubLedgerId   = Convert.ToString(dataSet.Tables[0].Rows[i]["SubLedgerId"]),
                                SubLedgerDesc = Convert.ToString(dataSet.Tables[0].Rows[i]["SubLedgerDesc"]),
                                TotalAmount   = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalAmount"]),
                                BranchName    = Convert.ToString(dataSet.Tables[0].Rows[i]["BranchName"]),
                                Remarks       = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                            });
                        }

                        onAcPmtSettleMstList.OnAcPmtSettleMstLst = onAcPmtSettleMstModel;

                        onAcPmtSettleMstList.PageMetaData = new PaginationMetaData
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
            return onAcPmtSettleMstList;
        }


        public async Task<OnAcPmtSettleMstModel> GetOnAcPmtSettleInnerGrid(RequestModel request)
        {
            OnAcPmtSettleMstModel onAcPmtSettleMstModel = new()
            {
                OnAcPmtDetailsForSettleList  = new List<OnAcPmtDetailsForSettleModel>(),
            };

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                            new SqlParameter("@MasterId", request.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getOnAcPmtSettleInnerGrid", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            onAcPmtSettleMstModel.OnAcPmtDetailsForSettleList.Add(new OnAcPmtDetailsForSettleModel
                            {
                                MasterId        = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterId"]),
                                DtlId           = Convert.ToString(dataSet.Tables[0].Rows[i]["DtlId"]),
                                OnAcPmtId       = Convert.ToString(dataSet.Tables[0].Rows[i]["OnAcPmtId"]),
                                AmountToSettle  = Convert.ToString(dataSet.Tables[0].Rows[i]["AmountToSettle"]),
                                PmtAmount  = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtAmount"]),
                                PmtType  = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtType"]),
                                PmtDate  = Convert.ToString(dataSet.Tables[0].Rows[i]["PmtDate"]),
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {


               
            }
            return onAcPmtSettleMstModel;
        }

        public async Task<OnAcPmtSettleMstModel> GetOnAcPmtSettleDtlInnerGrid(RequestModel request)
        {
            OnAcPmtSettleMstModel onAcPmtSettleMstModel = new()
            {
                OnAcPmtSettleDtlList  = new List<OnAcPmtSettleDtlModel>(),
            };

            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                            new SqlParameter("@MasterId", request.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getOnAcPmtSettleDtlInnerGrid", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            onAcPmtSettleMstModel.OnAcPmtSettleDtlList.Add(new OnAcPmtSettleDtlModel
                            {
                                MasterId            = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterId"]),
                                DetailId            = Convert.ToString(dataSet.Tables[0].Rows[i]["DetailId"]),
                                SettleAgainstDoc    = Convert.ToString(dataSet.Tables[0].Rows[i]["SettleAgainstDoc"]),
                                DocYear             = Convert.ToString(dataSet.Tables[0].Rows[i]["DocYear"]),
                                DocBranch           = Convert.ToString(dataSet.Tables[0].Rows[i]["DocBranch"]),
                                DocNo               = Convert.ToString(dataSet.Tables[0].Rows[i]["DocNo"]),
                                DebitAc             = Convert.ToString(dataSet.Tables[0].Rows[i]["DebitAc"]),
                                DtlRemarks          = Convert.ToString(dataSet.Tables[0].Rows[i]["DtlRemarks"]),
                                AmountPaid          = Convert.ToString(dataSet.Tables[0].Rows[i]["AmountPaid"]),

                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {



            }
            return onAcPmtSettleMstModel;
        }

        public async Task<ResponseModel> OnAcPmtSettleMstDelete(RequestModel requestModel)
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
                            new SqlParameter("@OnAcPmtId", requestModel.strRequest),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_OnAcPmtSettleMstDelete", param);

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
