using DocumentFormat.OpenXml.Bibliography;
using DocumentFormat.OpenXml.Drawing;
using DocumentFormat.OpenXml.Spreadsheet;
using FleetTrans.Models;
using Microsoft.Extensions.Options;
using Shared.Models;
using SqlHelper.Models;
using System.Data;
using System.Data.SqlClient;
using System.Numerics;
using System.Transactions;

namespace FleetTrans.Repository
{
    public class VehicleStatusUpdateRepository : IVehicleStatusUpdateRepository
    {
        private readonly IOptions<DBModel> dbconnection;

        public VehicleStatusUpdateRepository(IOptions<DBModel> _dbconnection)
        {
            dbconnection = _dbconnection;
        }
        public async Task<VehicleStatusUpdateList> GetVehicleStatusUpdateList(PageFromDtToDtRequest request)
        {
            VehicleStatusUpdateList vehicleStatusUpdateList = new();
            List<VehicleStatusUpdatemodel> vehicleStatusList = new();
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
                            new SqlParameter("@FromDate", request.FromDate),
                            new SqlParameter("@ToDate", request.ToDate),
                            new SqlParameter("@VehicleGroupId", request.Search),
                            
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getVehicleStatusUpdateList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            vehicleStatusList.Add(new VehicleStatusUpdatemodel
                            {
                                StatusId = Convert.ToString(dataSet.Tables[0].Rows[i]["StatusId"]),
                                FleetGroupId = Convert.ToString(dataSet.Tables[0].Rows[i]["FleetGroupId"]),
                                StatusDate = Convert.ToString(dataSet.Tables[0].Rows[i]["StatusDate"]),
                                FleetGroup = Convert.ToString(dataSet.Tables[0].Rows[i]["FleetGroup"]),
                            });
                        }

                        vehicleStatusUpdateList.vehiclestatusList = vehicleStatusList;

                        vehicleStatusUpdateList.PageMetaData = new PaginationMetaData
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
            return vehicleStatusUpdateList;
        }
        public async Task<VehicleStatusUpdatemodel> GetVehicleStatusSearchList(RequestModel request)
        {
            VehicleStatusUpdatemodel vehicleStatus = new()
            {
                VehicleStatusDtl = new List<VehicleStatusDetailModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                        new SqlParameter("@FleetGroupId", request.strRequest),
                    };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getVehicleStatusSearchList", param);
                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            vehicleStatus.VehicleStatusDtl.Add(new VehicleStatusDetailModel
                            {

                                VehicleMasterId = Convert.ToString(dataSet.Tables[0].Rows[i]["DataId"]),
                            });
                        }                       
                    }
                }
            }
            catch (Exception ex)
            {
               
            }
            return vehicleStatus;
        }
        public async Task<VehicleStatusUpdatemodel> GetVehicleStatusInnerGridList(RequestModel request)
        {
            VehicleStatusUpdatemodel vehicleStatus = new()
            {
                VehicleStatusDtl = new List<VehicleStatusDetailModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                    {
                        new SqlParameter("@StatusId", request.strRequest),
                    };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getVehicleStatusUpdateInnerGrid", param);
                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            vehicleStatus.VehicleStatusDtl.Add(new VehicleStatusDetailModel
                            {
                                VehicleMasterId = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleMasterId"]),
                                VehicleStatus = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleStatus"]),
                                StatusRemarks = Convert.ToString(dataSet.Tables[0].Rows[i]["StatusRemarks"]),
                            });
                        }
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return vehicleStatus;
        }
        public async Task<ResponseModel> VehicleStatusUpdateSave(VehicleStatusUpdatemodel vehicle)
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
                            new SqlParameter("@StatusId"        , vehicle.StatusId),
                            new SqlParameter("@FleetGroupId"    , vehicle.FleetGroupId),
                            new SqlParameter("@StatusDate"      , vehicle.StatusDate ),
                            new SqlParameter("@LoggedInUser"    , vehicle.LoggedInUser),
                        };

                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_VehicleStatusUpdateSave", param);

                    string StatusId = "";
                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        responseModel.Status = Convert.ToBoolean(statusData.Tables[0].Rows[0]["Status"]);
                        responseModel.Message = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        StatusId = Convert.ToString(statusData.Tables[0].Rows[0]["Message"]);

                        if (responseModel.Status)
                        {
                            for (int i = 0; i < vehicle.VehicleStatusDtl.Count; i++)
                            {
                                SqlParameter[] paramMisc =
                                    {
                                        new SqlParameter("@StatusId"        , StatusId),
                                        new SqlParameter("@StatusDate"      , vehicle.StatusDate),
                                        new SqlParameter("@VehicleMasterId" , vehicle.VehicleStatusDtl[i].VehicleMasterId),
                                        new SqlParameter("@VehicleStatus"   , vehicle.VehicleStatusDtl[i].VehicleStatus),
                                        new SqlParameter("@StatusRemarks"   , vehicle.VehicleStatusDtl[i].StatusRemarks),
                                    };
                                var statusMisc = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_VehicleStatusUpdateDtlSave", paramMisc);

                                if (statusMisc != null && statusMisc.Tables[0].Rows.Count > 0)
                                {
                                    responseModel.Status = Convert.ToBoolean(statusMisc.Tables[0].Rows[0]["Status"]);
                                    responseModel.Message = Convert.ToString(statusMisc.Tables[0].Rows[0]["Message"]);
                                    if (!responseModel.Status)
                                    {
                                        i = vehicle.VehicleStatusDtl.Count;
                                        transaction.Rollback();
                                    }
                                }
                                else
                                {
                                    i = vehicle.VehicleStatusDtl.Count;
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


        public async Task<List<DropDownListModel>> GetVehicalStatusList()
        {
            List<DropDownListModel> VehicalTypeList = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param = { };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getVehicleStatusListSelect", param);

                    if (statusData != null && statusData.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < statusData.Tables[0].Rows.Count; i++)
                        {
                            VehicalTypeList.Add(new DropDownListModel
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
            return VehicalTypeList;
        }
        public async Task<ResponseModel> VehicleStatusUpdateDelete(RequestModel request)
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
                            new SqlParameter("@StatusId", request.strRequest),
                    };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_VehicleStatusUpdateDelete", param);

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
    }
}
