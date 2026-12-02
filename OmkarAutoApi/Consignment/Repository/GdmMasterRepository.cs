using Consignment.Models;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using Shared.Models;
using SqlHelper.Models;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace Consignment.Repository
{
    public class GdmMasterRepository: IGdmMasterRepository
    {
        private readonly IOptions<DBModel> dbconnection;

        public GdmMasterRepository(IOptions<DBModel> _dbconnection)
        {
            dbconnection = _dbconnection;
        }
        public async Task<ResponseModel> GdmMasterSave(GdmMasterModel gdmMasterModel)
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
                                 new SqlParameter( "@GdmMasterID", gdmMasterModel.GdmMasterID ),
                                 new SqlParameter( "@GdmBranch", gdmMasterModel.GdmBranch ),
                                 new SqlParameter( "@GdmSlNo", gdmMasterModel.GdmSlNo ),
                                 new SqlParameter( "@Alpha", gdmMasterModel.Alpha ),
                                 new SqlParameter( "@GdmNo", gdmMasterModel.GdmNo ),                           
                                 new SqlParameter( "@GdmDate", gdmMasterModel.GdmDate ),
                                 new SqlParameter( "@GdmFromPlace", gdmMasterModel.GdmFromPlace ),
                                 new SqlParameter( "@GdmToPlace", gdmMasterModel.GdmToPlace),
                                 new SqlParameter( "@GdmStatus", gdmMasterModel.GdmStatus),
                                  new SqlParameter( "@TruckNo", gdmMasterModel.TruckNo),
                                 new SqlParameter( "@TotalGdmPkgs", gdmMasterModel.TotalGdmPkgs ),
                                 new SqlParameter( "@TotalGdmWt", gdmMasterModel.TotalGdmWt),   
                                 new SqlParameter( "@DeliveryRemarks", gdmMasterModel.DeliveryRemarks ),
                                 new SqlParameter( "@Remarks", gdmMasterModel.Remarks ),
                                 new SqlParameter( "@OwnerName", gdmMasterModel.OwnerName ),
                                new SqlParameter("@OwnerPan", gdmMasterModel.OwnerPan),
                                new SqlParameter("@EngineNo", gdmMasterModel.EngineNo),
                                new SqlParameter("@ChasisNo", gdmMasterModel.ChasisNo),
                                new SqlParameter("@DriverName", gdmMasterModel.DriverName),
                                new SqlParameter("@DriverPhone", gdmMasterModel.DriverPhone),
                                new SqlParameter("@LicenseNo", gdmMasterModel.LicenseNo),
                                new SqlParameter("@LicValidUpto", gdmMasterModel.LicValidUpto),
                                 new SqlParameter( "@YearID", gdmMasterModel.YearID ),
                                 new SqlParameter( "@LoggedInUser", gdmMasterModel.LoggedInUser ),

                     };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_GdmMasterSave", param);
                    string GdmMasterID = "0";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);
                        GdmMasterID = Convert.ToString(responseModel.Message);

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < gdmMasterModel.GdmMasterListData.Count; i++)
                            {
                                gdmMasterModel.GdmMasterListData[i].GdmMasterID = GdmMasterID;
                               // gdmMasterModel.GdmMasterListData[i].GdmDate = sparesPurchaseMasterModel.TransDate;

                                responseModel = await GdmMasterDetailSave(transaction, gdmMasterModel.GdmMasterListData[i]);
                                if (!responseModel.Status)
                                {
                                    transaction.Rollback();
                                    i = gdmMasterModel.GdmMasterListData.Count;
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
        public async Task<ResponseModel> GdmMasterDetailSave(SqlTransaction transaction, GdmMasterDtlModel gdmMasterDtlModel)
        {
            ResponseModel responseModel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@GdmMasterID",gdmMasterDtlModel.GdmMasterID ),
                             new SqlParameter("@GcYear",gdmMasterDtlModel.GcYear ),
                             new SqlParameter("@GcBook",gdmMasterDtlModel.GcBook ),
                             new SqlParameter("@GcNoteNo",gdmMasterDtlModel.GcNoteNo ),
                             new SqlParameter("@ConsignmentID",gdmMasterDtlModel.ConsignmentID),
                                new SqlParameter("@CnPkgs",gdmMasterDtlModel.CnPkgs ),
                             new SqlParameter("@CnActWt",gdmMasterDtlModel.CnActWt ),
                             new SqlParameter("@GdmPkgs",gdmMasterDtlModel.GdmPkgs ),
                             new SqlParameter("@GdmWt",gdmMasterDtlModel.GdmWt ),
                             new SqlParameter("@Remarks",gdmMasterDtlModel.Remarks )
                          
                        };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_GdmMasterDetailSave", param);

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
        public async Task<GdmMasterModel> GetConsignmentIdGdm(RequestModel requestModel)
        {
            GdmMasterModel challanModel = new()
            {
                GdmMasterListData = new List<GdmMasterDtlModel>(),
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

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getConsignmentForGdm", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        challanModel.GdmMasterListData.Add(new GdmMasterDtlModel
                        {
                            // ChallanId = "",
                            // GcYear = Convert.ToString(dataSet.Tables[0].Rows[0]["GcYear"]),
                            //  GcBook = Convert.ToString(dataSet.Tables[0].Rows[0]["GcBook"]),
                            // GcNoteNo = Convert.ToString(dataSet.Tables[0].Rows[0]["GcNoteNo"]),
                            ConsignmentID = Convert.ToString(dataSet.Tables[0].Rows[0]["ConsignmentId"]),
                           // Fplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Fplace"]),
                          //  Tplace = Convert.ToString(dataSet.Tables[0].Rows[0]["Tplace"]),
                         //   BookingDate = Convert.ToString(dataSet.Tables[0].Rows[0]["BookingDate"]),
                            CnPkgs = Convert.ToString(dataSet.Tables[0].Rows[0]["CnPkgs"]),
                            CnActWt = Convert.ToString(dataSet.Tables[0].Rows[0]["CnActWt"]),
                        });
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return challanModel;
        }
        public async Task<GdmMasterListModel> GetGdmMasterList(ReportRequestModel request)
        {
            GdmMasterListModel gdmMasterListModel = new();
            List<GdmMasterModel> gdmList = new();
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
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getGdmMasterList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            gdmList.Add(new GdmMasterModel
                            {
                                GdmMasterID = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmMasterID"]),
                                GdmBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmBranch"]),
                                GdmSlNo = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmSlNo"]),
                                Alpha = Convert.ToString(dataSet.Tables[0].Rows[i]["Alpha"]),
                                GdmNo = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmNo"]),
                                GdmDate = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmDate"]),
                                GdmFromPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmFromPlace"]),
                                GdmToPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmToPlace"]),
                                GdmStatus = Convert.ToString(dataSet.Tables[0].Rows[i]["GdmStatus"]),
                                TruckNo = Convert.ToString(dataSet.Tables[0].Rows[i]["TruckNo"]),
                                TotalGdmPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalGdmPkgs"]),
                                TotalGdmWt = Convert.ToString(dataSet.Tables[0].Rows[i]["TotalGdmWt"]),
                                DeliveryRemarks = Convert.ToString(dataSet.Tables[0].Rows[i]["DeliveryRemarks"]),
                                Remarks = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                YearID = Convert.ToString(dataSet.Tables[0].Rows[i]["YearID"]),
                                Branch = Convert.ToString(dataSet.Tables[0].Rows[i]["Branch"]),
                                Fplace = Convert.ToString(dataSet.Tables[0].Rows[i]["Fplace"]),
                                Tplace = Convert.ToString(dataSet.Tables[0].Rows[i]["Tplace"]),
                                OwnerName = Convert.ToString(dataSet.Tables[0].Rows[i]["OwnerName"]),
                                OwnerPan = Convert.ToString(dataSet.Tables[0].Rows[i]["OwnerPan"]),
                                EngineNo = Convert.ToString(dataSet.Tables[0].Rows[i]["EngineNo"]),
                                ChasisNo = Convert.ToString(dataSet.Tables[0].Rows[i]["ChasisNo"]),
                                DriverName = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverName"]),
                                DriverPhone = Convert.ToString(dataSet.Tables[0].Rows[i]["DriverPhone"]),
                                LicenseNo = Convert.ToString(dataSet.Tables[0].Rows[i]["LicenseNo"]),
                                LicValidUpto = Convert.ToString(dataSet.Tables[0].Rows[i]["LicValidUpto"]),  
                                //LinkFtmId = Convert.ToString(dataSet.Tables[0].Rows[i]["LinkFtmId"]),
                                //LoggedInUser = Convert.ToString(dataSet.Tables[0].Rows[i]["MasterID"]),
                            });
                        }

                        gdmMasterListModel.GdmList = gdmList;

                        gdmMasterListModel.PageMetaData = new PaginationMetaData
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
            return gdmMasterListModel;
        }
        public async Task<ResponseModel> CheckGdmPrepForLr(RequestModel request)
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
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_CheckGdmPrepForLr", param);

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
        public async Task<ResponseModel> GdmMasterDelete(RequestModel req)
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
                            new SqlParameter("@GdmMasterID", req.strRequest),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_GdmMasterDelete", param);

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
        public async Task<ResponseModel> GetGdmSlNo(RequestModel requestModel)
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
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getGdmSlNo", param);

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
        public async Task<GdmMasterModel> GetGdmMasterInnerGridList(RequestModel request)
        {
            GdmMasterModel gdmMasterInnerGridList = new()
            {
                GdmMasterListData = new List<GdmMasterDtlModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@GdmMasterID", request.strRequest),
                        };

                    var resultData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getGdmMasterInnerGridList", param);

                    if (resultData != null && resultData.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < resultData.Tables[0].Rows.Count; i++)
                        {
                            gdmMasterInnerGridList.GdmMasterListData.Add(new GdmMasterDtlModel
                            {
                                //  SpTransDtlId = Convert.ToString(resultData.Tables[0].Rows[i]["SpTransDtlId"]),
                               // GdmDetailID = Convert.ToString(resultData.Tables[0].Rows[i]["GdmDetailID"]),
                                GdmMasterID = Convert.ToString(resultData.Tables[0].Rows[i]["GdmMasterID"]),
                                GcYear = Convert.ToString(resultData.Tables[0].Rows[i]["GcYear"]),
                                GcBook = Convert.ToString(resultData.Tables[0].Rows[i]["GcBook"]),
                                GcNoteNo = Convert.ToString(resultData.Tables[0].Rows[i]["GcNoteNo"]),
                                ConsignmentID = Convert.ToString(resultData.Tables[0].Rows[i]["ConsignmentID"]),
                                CnPkgs = Convert.ToString(resultData.Tables[0].Rows[i]["CnPkgs"]),
                                CnActWt = Convert.ToString(resultData.Tables[0].Rows[i]["CnActWt"]),
                                GdmPkgs = Convert.ToString(resultData.Tables[0].Rows[i]["GdmPkgs"]),
                                GdmWt = Convert.ToString(resultData.Tables[0].Rows[i]["GdmWt"]),
                                Remarks = Convert.ToString(resultData.Tables[0].Rows[i]["Remarks"]),
                          
                            });
                        }
                    }


                }
            }
            catch (Exception ex)
            {

            }
            return gdmMasterInnerGridList;
        }

        public async Task<ResponseModel> GetGdmManifestPrint(ReportRequestModel request)
        {
            ResponseModel responseModel = new();
            try
            {
                string baseUrl = dbconnection.Value.apiPath + "api/Manifest/";

                string UrlParam = "?MasterId=" + request.FilterStr ;
                HttpClient client = new HttpClient();
                client.BaseAddress = new Uri(baseUrl);
                client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));


                HttpResponseMessage response = client.GetAsync(UrlParam).Result;

                if (response.IsSuccessStatusCode)
                {
                    var result = await response.Content.ReadAsStringAsync();
                    dynamic data = JsonConvert.DeserializeObject(result);
                    if (data != "500")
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

            }
            return responseModel;
        }
    }
}
