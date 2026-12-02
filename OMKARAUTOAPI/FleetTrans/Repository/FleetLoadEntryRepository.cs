using Consignment.Models;
using FleetTrans.Models;
using Microsoft.Extensions.Options;
using Shared.Models;
using Shared.Repository;
using SqlHelper.Models;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FleetTrans.Repository
{
    public class FleetLoadEntryRepository: IFleetLoadEntryRepository
    {
        private readonly IOptions<DBModel> dbconnection;

        private readonly ISharedRepository sharedRepository;
        public FleetLoadEntryRepository(IOptions<DBModel> _dbconnection, ISharedRepository _sharedRepository)
        {
            dbconnection = _dbconnection;
            sharedRepository = _sharedRepository;
        }
        public async Task<FleetLoadEntryList> GetFleetLoadEntryList(ReportRequestModel request)
        {
            FleetLoadEntryList fleetLoadEntryList = new();
            List<FleetLoadEntryModel> loadEntryList = new();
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
                            new SqlParameter("@LoadFor",    request.FilterStr),
                            new SqlParameter("@VehicleMasterId",  request.FilterStr1),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getFleetLoadEntryList", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        int totalRecords = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalRows"]);
                        decimal totalAmt = Convert.ToInt32(dataSet.Tables[0].Rows[0]["TotalAmount"]);
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            loadEntryList.Add(new FleetLoadEntryModel
                            {
                                LoadId = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadId"]),
                                LoadBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadBranch"]),
                                LdFor = Convert.ToString(dataSet.Tables[0].Rows[i]["LdFor"]),
                                LoadDate = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadDate"]),
                                LoadType = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadType"]),
                                VehicleMasterId = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleMasterId"]),
                                LoadFor = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadFor"]),
                                LoadMemoNo = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadMemoNo"]),
                                LoadingFrom = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadingFrom"]),
                                ConsignorName = Convert.ToString(dataSet.Tables[0].Rows[i]["ConsignorName"]),
                                ConsignorAdd = Convert.ToString(dataSet.Tables[0].Rows[i]["ConsignorAdd"]),
                                LoadingTo = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadingTo"]),
                                ConsigneeName = Convert.ToString(dataSet.Tables[0].Rows[i]["ConsigneeName"]),
                                ConsigneeAdd = Convert.ToString(dataSet.Tables[0].Rows[i]["ConsigneeAdd"]),
                                ProductId = Convert.ToString(dataSet.Tables[0].Rows[i]["ProductId"]),
                                QtyWt = Convert.ToString(dataSet.Tables[0].Rows[i]["QtyWt"]),
                                QtyPkgs = Convert.ToString(dataSet.Tables[0].Rows[i]["QtyPkgs"]),
                                RatePerTon = Convert.ToString(dataSet.Tables[0].Rows[i]["RatePerTon"]),
                                HireAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["HireAmt"]),
                                AdvAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["AdvAmt"]),
                                HandlingRs = Convert.ToString(dataSet.Tables[0].Rows[i]["HandlingRs"]),
                                LoadingDetnRs = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadingDetnRs"]),
                                UnLoadingDetnRs = Convert.ToString(dataSet.Tables[0].Rows[i]["UnLoadingDetnRs"]),
                                UnLoadingRs = Convert.ToString(dataSet.Tables[0].Rows[i]["UnLoadingRs"]),
                                ExtrasRS = Convert.ToString(dataSet.Tables[0].Rows[i]["ExtrasRS"]),
                                MiscRs = Convert.ToString(dataSet.Tables[0].Rows[i]["MiscRs"]),
                                OthersRs = Convert.ToString(dataSet.Tables[0].Rows[i]["OthersRs"]),
                                SubTotalRs = Convert.ToString(dataSet.Tables[0].Rows[i]["SubTotalRs"]),
                                GtotalRs = Convert.ToString(dataSet.Tables[0].Rows[i]["GtotalRs"]),
                                HandlingNarr = Convert.ToString(dataSet.Tables[0].Rows[i]["HandlingNarr"]),
                                LoadingDetnNarr = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadingDetnNarr"]),
                                UnLoadingNarr = Convert.ToString(dataSet.Tables[0].Rows[i]["UnLoadingNarr"]),
                                UnloadingDetenNarr = Convert.ToString(dataSet.Tables[0].Rows[i]["UnloadingDetenNarr"]),
                                ExtrasNarr = Convert.ToString(dataSet.Tables[0].Rows[i]["ExtrasNarr"]),
                                MiscNarr = Convert.ToString(dataSet.Tables[0].Rows[i]["MiscNarr"]),
                                OthersNarr = Convert.ToString(dataSet.Tables[0].Rows[i]["OthersNarr"]),
                                Remarks = Convert.ToString(dataSet.Tables[0].Rows[i]["Remarks"]),
                                AttachMemocopy = Convert.ToString(dataSet.Tables[0].Rows[i]["AttachMemocopy"]),
                                TripAdjYN = Convert.ToString(dataSet.Tables[0].Rows[i]["TripAdjYN"]),
                                TripId = Convert.ToString(dataSet.Tables[0].Rows[i]["TripId"]),
                                TripBrName = Convert.ToString(dataSet.Tables[0].Rows[i]["TripBrName"]),
                                VehicleNo = Convert.ToString(dataSet.Tables[0].Rows[i]["VehicleNo"]),
                                CreatedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedBy"]),
                                CreatedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["CreatedDate"]),
                                ModifiedBy = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedBy"]),
                                ModifiedDate = Convert.ToString(dataSet.Tables[0].Rows[i]["ModifiedDate"]),
                                FromPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["FromPlace"]),
                                ToPlace = Convert.ToString(dataSet.Tables[0].Rows[i]["ToPlace"]),
                                LoadingReportDate = Convert.ToString(dataSet.Tables[0].Rows[i]["LoadingReportDate"]),
                                DespatchDate = Convert.ToString(dataSet.Tables[0].Rows[i]["DespatchDate"]),
                                UnLoadingReportDate = Convert.ToString(dataSet.Tables[0].Rows[i]["UnLoadingReportDate"]),
                                DeliveryDate = Convert.ToString(dataSet.Tables[0].Rows[i]["DeliveryDate"]),
                            });
                        }

                        fleetLoadEntryList.LoadEntryList = loadEntryList;

                        fleetLoadEntryList.PageMetaData = new PaginationMetaData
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
            return fleetLoadEntryList;
        }

        public async Task<ResponseModel> FleetLoadEntryDelete(RequestModel requestModel)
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
                            new SqlParameter("@LoadId", requestModel.strRequest),
                            new SqlParameter("@LoggedInUser", requestModel.strRequest1),
                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_FleetLoadEntryDelete", param);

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
        public async Task<ResponseModel> FleetLoadEntrySave(FleetLoadEntryModel fleetLoadEntryModel)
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
                            new SqlParameter("@LoadId", fleetLoadEntryModel.LoadId),
                            new SqlParameter("@LoadBranch", fleetLoadEntryModel.LoadBranch),
                            new SqlParameter("@LoadDate", fleetLoadEntryModel.LoadDate ),
                            new SqlParameter("@LoadType", fleetLoadEntryModel.LoadType),
                            new SqlParameter("@VehicleMasterId", fleetLoadEntryModel.VehicleMasterId),
                            new SqlParameter("@LoadFor", fleetLoadEntryModel.LoadFor),
                            new SqlParameter("@LoadMemoNo", fleetLoadEntryModel.LoadMemoNo),
                            new SqlParameter("@LoadingFrom", fleetLoadEntryModel.LoadingFrom),
                            new SqlParameter("@ConsignorName", fleetLoadEntryModel.ConsignorName),
                            new SqlParameter("@ConsignorAdd", fleetLoadEntryModel.ConsignorAdd),
                            new SqlParameter("@LoadingTo", fleetLoadEntryModel.LoadingTo),
                            new SqlParameter("@ConsigneeName", fleetLoadEntryModel.ConsigneeName),
                            new SqlParameter("@ConsigneeAdd", fleetLoadEntryModel.ConsigneeAdd),
                            new SqlParameter("@ProductId", fleetLoadEntryModel.ProductId ),
                            new SqlParameter("@QtyWt", fleetLoadEntryModel.QtyWt ),
                            new SqlParameter("@QtyPkgs", fleetLoadEntryModel.QtyPkgs ),
                            new SqlParameter("@RatePerTon", fleetLoadEntryModel.RatePerTon ),
                            new SqlParameter("@HireAmt", fleetLoadEntryModel.HireAmt  ),
                            new SqlParameter("@AdvAmt", fleetLoadEntryModel.AdvAmt ),
                            new SqlParameter("@HandlingRs", fleetLoadEntryModel.HandlingRs ),
                            new SqlParameter("@LoadingDetnRs", fleetLoadEntryModel.LoadingDetnRs ),
                            new SqlParameter("@UnLoadingDetnRs", fleetLoadEntryModel.UnLoadingDetnRs ),
                            new SqlParameter("@UnLoadingRs", fleetLoadEntryModel.UnLoadingRs ),
                            new SqlParameter("@ExtrasRS", fleetLoadEntryModel.ExtrasRS ),
                            new SqlParameter("@MiscRs", fleetLoadEntryModel.MiscRs ),
                            new SqlParameter("@OthersRs", fleetLoadEntryModel.OthersRs ),
                            new SqlParameter("@SubTotalRs", fleetLoadEntryModel.SubTotalRs ),
                            new SqlParameter("@GtotalRs", fleetLoadEntryModel.GtotalRs ),
                            new SqlParameter("@HandlingNarr", fleetLoadEntryModel.HandlingNarr ),
                            new SqlParameter("@LoadingDetnNarr", fleetLoadEntryModel.LoadingDetnNarr ),
                            new SqlParameter("@UnLoadingNarr", fleetLoadEntryModel.UnLoadingNarr ),
                            new SqlParameter("@UnloadingDetenNarr", fleetLoadEntryModel.UnloadingDetenNarr ),
                            new SqlParameter("@ExtrasNarr", fleetLoadEntryModel.ExtrasNarr ),
                            new SqlParameter("@MiscNarr", fleetLoadEntryModel.MiscNarr ),
                            new SqlParameter("@OthersNarr", fleetLoadEntryModel.OthersNarr ),
                            new SqlParameter("@Remarks", fleetLoadEntryModel.Remarks  ),
                            new SqlParameter("@AttachMemocopy", fleetLoadEntryModel.AttachMemocopy ),
                            new SqlParameter("@YearID", fleetLoadEntryModel.YearID ),
                            new SqlParameter("@LoadingReportDate", fleetLoadEntryModel.LoadingReportDate  ),
                            new SqlParameter("@DespatchDate", fleetLoadEntryModel.DespatchDate   ),
                            new SqlParameter("@UnLoadingReportDate", fleetLoadEntryModel.UnLoadingReportDate    ),
                            new SqlParameter("@DeliveryDate", fleetLoadEntryModel.DeliveryDate     ),
                            new SqlParameter("@LoggedInUser", fleetLoadEntryModel.LoggedInUser ),

                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_FleetLoadEntrySave", param);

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
        public async Task<ConsignmentModel> GetLoadMemoEnqInnerGridList(RequestModel request)
        {
            ConsignmentModel consignment = new()
            {
              
                BillList = new List<ConsignmentBillModel>(),
                MrList = new List<ConsignmentMrModel>(),
            };
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@LoadId", request.strRequest)
                        };

                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getLoadMemoEnqInnerGridList", param);

                    if (dataSet != null)
                    {
                       
                        for (int i = 0; i < dataSet.Tables[0].Rows.Count; i++)
                        {
                            consignment.BillList.Add(new ConsignmentBillModel
                            {
                                BillingStation = Convert.ToString(dataSet.Tables[0].Rows[i]["BillingStation"]),
                                BillNo = Convert.ToString(dataSet.Tables[0].Rows[i]["BillNo"]),
                                BillDate = Convert.ToString(dataSet.Tables[0].Rows[i]["BillDate"]),
                                BillType = Convert.ToString(dataSet.Tables[0].Rows[i]["BillType"]),
                                DueDate = Convert.ToString(dataSet.Tables[0].Rows[i]["DueDate"]),
                                CollBranch = Convert.ToString(dataSet.Tables[0].Rows[i]["CollBranch"]),
                                PartyGstLocation = Convert.ToString(dataSet.Tables[0].Rows[i]["PartyGstLocation"]),
                                Freight = Convert.ToString(dataSet.Tables[0].Rows[i]["Freight"]),
                                Others = Convert.ToString(dataSet.Tables[0].Rows[i]["Others"]),
                                SubTotal = Convert.ToString(dataSet.Tables[0].Rows[i]["SubTotal"]),
                                SgstAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["SgstAmt"]),
                                CgstAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["CgstAmt"]),
                                IgstAmt = Convert.ToString(dataSet.Tables[0].Rows[i]["IgstAmt"]),
                                Gtotal = Convert.ToString(dataSet.Tables[0].Rows[i]["Gtotal"]),
                            });
                        }
                       

                        for (int i = 0; i < dataSet.Tables[1].Rows.Count; i++)
                        {
                            consignment.MrList.Add(new ConsignmentMrModel
                            {
                                MrNo = Convert.ToString(dataSet.Tables[1].Rows[i]["MrNo"]),
                                MrDate = Convert.ToString(dataSet.Tables[1].Rows[i]["MrDate"]),
                                billlrno = Convert.ToString(dataSet.Tables[1].Rows[i]["billlrno"]),
                                RecdAmt = Convert.ToString(dataSet.Tables[1].Rows[i]["RecdAmt"]),
                                FreightDed = Convert.ToString(dataSet.Tables[1].Rows[i]["FreightDed"]),
                                ClaimsDed = Convert.ToString(dataSet.Tables[1].Rows[i]["ClaimsDed"]),
                                TDSDed = Convert.ToString(dataSet.Tables[1].Rows[i]["TDSDed"]),
                                OtherDed = Convert.ToString(dataSet.Tables[1].Rows[i]["OtherDed"]),
                                ExcessRecd = Convert.ToString(dataSet.Tables[1].Rows[i]["ExcessRecd"]),
                                DedRecovery = Convert.ToString(dataSet.Tables[1].Rows[i]["DedRecovery"]),

                            });
                        }
                      
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return consignment;
        }
        public async Task<FleetLoadEntryModel> GetLoadMemoEnqDetails(RequestModel req)
        {
            FleetLoadEntryModel flmodel = new();
            try
            {
                if (dbconnection != null)
                {
                    SqlParameter[] param =
                        {
                            new SqlParameter("@LoadMemoNo", req.strRequest),
                            new SqlParameter("@Branch", req.strRequest1),
                            new SqlParameter("@YearId", req.strRequest2),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getLoadMemoEnqDetails", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        flmodel.LoadId = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadId"]);
                        flmodel.LoadBranch = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadBranch"]);
                        flmodel.LoadDate = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadDate"]);
                        flmodel.LoadType = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadType"]);
                        flmodel.LoadFor = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadFor"]);
                        flmodel.LoadMemoNo = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadMemoNo"]);
                        flmodel.LoadingFrom = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadingFrom"]);
                        flmodel.ConsignorName = Convert.ToString(dataSet.Tables[0].Rows[0]["ConsignorName"]);
                        flmodel.LoadingTo = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadingTo"]);
                        flmodel.ConsigneeName = Convert.ToString(dataSet.Tables[0].Rows[0]["ConsigneeName"]);
                        flmodel.ProductId = Convert.ToString(dataSet.Tables[0].Rows[0]["ProductId"]);
                        flmodel.QtyWt = Convert.ToString(dataSet.Tables[0].Rows[0]["QtyWt"]);
                        flmodel.QtyPkgs = Convert.ToString(dataSet.Tables[0].Rows[0]["QtyPkgs"]);
                        flmodel.RatePerTon = Convert.ToString(dataSet.Tables[0].Rows[0]["RatePerTon"]);
                        flmodel.HireAmt = Convert.ToString(dataSet.Tables[0].Rows[0]["HireAmt"]);
                        flmodel.AdvAmt = Convert.ToString(dataSet.Tables[0].Rows[0]["AdvAmt"]);
                        flmodel.Remarks = Convert.ToString(dataSet.Tables[0].Rows[0]["Remarks"]);
                        flmodel.VehicleNo = Convert.ToString(dataSet.Tables[0].Rows[0]["VehicleNo"]);
                        flmodel.HandlingRs = Convert.ToString(dataSet.Tables[0].Rows[0]["HandlingRs"]);
                        flmodel.LoadingDetnRs = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadingDetnRs"]);
                        flmodel.UnLoadingDetnRs = Convert.ToString(dataSet.Tables[0].Rows[0]["UnLoadingDetnRs"]);
                        flmodel.UnLoadingRs = Convert.ToString(dataSet.Tables[0].Rows[0]["UnLoadingRs"]);
                        flmodel.ExtrasRS = Convert.ToString(dataSet.Tables[0].Rows[0]["ExtrasRS"]);
                        flmodel.MiscRs = Convert.ToString(dataSet.Tables[0].Rows[0]["MiscRs"]);
                        flmodel.OthersRs = Convert.ToString(dataSet.Tables[0].Rows[0]["OthersRs"]);
                        flmodel.SubTotalRs = Convert.ToString(dataSet.Tables[0].Rows[0]["SubTotalRs"]);
                        flmodel.GtotalRs = Convert.ToString(dataSet.Tables[0].Rows[0]["GtotalRs"]);
                        flmodel.HandlingNarr = Convert.ToString(dataSet.Tables[0].Rows[0]["HandlingNarr"]);
                        flmodel.LoadingDetnNarr = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadingDetnNarr"]);
                        flmodel.UnLoadingNarr = Convert.ToString(dataSet.Tables[0].Rows[0]["UnLoadingNarr"]);
                        flmodel.UnloadingDetenNarr = Convert.ToString(dataSet.Tables[0].Rows[0]["UnloadingDetenNarr"]);
                        flmodel.ExtrasNarr = Convert.ToString(dataSet.Tables[0].Rows[0]["ExtrasNarr"]);
                        flmodel.MiscNarr = Convert.ToString(dataSet.Tables[0].Rows[0]["MiscNarr"]);
                        flmodel.OthersNarr = Convert.ToString(dataSet.Tables[0].Rows[0]["OthersNarr"]);
                        flmodel.LoadingReportDate = Convert.ToString(dataSet.Tables[0].Rows[0]["LoadingReportDate"]);
                        flmodel.DespatchDate = Convert.ToString(dataSet.Tables[0].Rows[0]["DespatchDate"]);
                        flmodel.UnLoadingReportDate = Convert.ToString(dataSet.Tables[0].Rows[0]["UnLoadingReportDate"]);
                        flmodel.DeliveryDate = Convert.ToString(dataSet.Tables[0].Rows[0]["DeliveryDate"]);
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return flmodel;
        }
        public async Task<ResponseModel> FleetLoadEntryUpdate(FleetLoadEntryModel fleetLoadEntryModel)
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
                            new SqlParameter("@LoadId", fleetLoadEntryModel.LoadId),
                            new SqlParameter("@LoadType", fleetLoadEntryModel.LoadType),
                            new SqlParameter("@QtyWt", fleetLoadEntryModel.QtyWt ),
                            new SqlParameter("@QtyPkgs", fleetLoadEntryModel.QtyPkgs ),
                            new SqlParameter("@RatePerTon", fleetLoadEntryModel.RatePerTon ),
                            new SqlParameter("@HireAmt", fleetLoadEntryModel.HireAmt  ),
                            new SqlParameter("@AdvAmt", fleetLoadEntryModel.AdvAmt ),
                            new SqlParameter("@HandlingRs", fleetLoadEntryModel.HandlingRs ),
                            new SqlParameter("@LoadingDetnRs", fleetLoadEntryModel.LoadingDetnRs ),
                            new SqlParameter("@UnLoadingDetnRs", fleetLoadEntryModel.UnLoadingDetnRs ),
                            new SqlParameter("@UnLoadingRs", fleetLoadEntryModel.UnLoadingRs ),
                            new SqlParameter("@ExtrasRS", fleetLoadEntryModel.ExtrasRS ),
                            new SqlParameter("@MiscRs", fleetLoadEntryModel.MiscRs ),
                            new SqlParameter("@OthersRs", fleetLoadEntryModel.OthersRs ),
                            new SqlParameter("@SubTotalRs", fleetLoadEntryModel.SubTotalRs ),
                            new SqlParameter("@GtotalRs", fleetLoadEntryModel.GtotalRs ),
                            new SqlParameter("@HandlingNarr", fleetLoadEntryModel.HandlingNarr ),
                            new SqlParameter("@LoadingDetnNarr", fleetLoadEntryModel.LoadingDetnNarr ),
                            new SqlParameter("@UnLoadingNarr", fleetLoadEntryModel.UnLoadingNarr ),
                            new SqlParameter("@UnloadingDetenNarr", fleetLoadEntryModel.UnloadingDetenNarr ),
                            new SqlParameter("@ExtrasNarr", fleetLoadEntryModel.ExtrasNarr ),
                            new SqlParameter("@MiscNarr", fleetLoadEntryModel.MiscNarr ),
                            new SqlParameter("@OthersNarr", fleetLoadEntryModel.OthersNarr ),
                            new SqlParameter("@Remarks", fleetLoadEntryModel.Remarks  ),
                            new SqlParameter("@YearID", fleetLoadEntryModel.YearID ),
                            new SqlParameter("@LoggedInUser", fleetLoadEntryModel.LoggedInUser ),

                        };
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(transaction, "usp_FleetLoadEntryUpdate", param);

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
        public async Task<ResponseModel> GetFleetLoadEntryExcel(ReportRequestModel request)
        {
            ResponseModel response = new();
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
                            new SqlParameter("@LoadFor",    request.FilterStr),
                            new SqlParameter("@VehicleMasterId",  request.FilterStr1),
                        };
                    var dataSet = await SqlHelper.SqlHelper.ExecuteDatasetAsync(dbconnection.Value.DBConnection, "usp_getFleetLoadEntryExcel", param);

                    if (dataSet != null && dataSet.Tables[0].Rows.Count > 0)
                    {
                        var filter = "From : " + Convert.ToDateTime(request.FromDate).ToString("dd/MM/yyyy") + " To " + Convert.ToDateTime(request.ToDate).ToString("dd/MM/yyyy");

                        response = await sharedRepository.GetExcelReport(dataSet.Tables[0], "Fleet Load Register", filter);
                    }
                    else
                    {
                        response.Status = false;
                        response.Message = "No Data Found";
                    }
                }
            }
            catch (Exception ex)
            {
                response.Status = false;
                response.Message = ex.Message;
            }
            return response;
        }

    }
}
