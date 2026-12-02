using Microsoft.Extensions.Options;
using Shared.Models;
using Shared.Repository;
using SqlHelper.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FinTrans.Repository
{
    public class ICICIApiRepository: IICICIApiRepository
    {
        private readonly IOptions<DBModel> dbconnection;
        private readonly ISharedRepository sharedRepository;

        public ICICIApiRepository(IOptions<DBModel> _dbconnection, ISharedRepository _sharedRepository)
        {
            dbconnection = _dbconnection;
            sharedRepository = _sharedRepository;
        }
        public async Task<List<DropDownListModel>> GetDataList()
        {
            List<DropDownListModel> vehicleList = new();

            try
            {
                if (dbconnection != null)
                {
                    var statusData = await SqlHelper.SqlHelper.ExecuteDatasetAsync(
                        dbconnection.Value.DBConnection,
                        "GetDataList_Select",
                        null);

                    if (statusData != null &&
                        statusData.Tables.Count > 0 &&
                        statusData.Tables[0].Rows.Count > 0)
                    {
                        for (int i = 0; i < statusData.Tables[0].Rows.Count; i++)
                        {
                            vehicleList.Add(new DropDownListModel
                            {
                                DataId = Convert.ToString(
                                    statusData.Tables[0].Rows[i]["DataId"]),

                                DataName = Convert.ToString(
                                    statusData.Tables[0].Rows[i]["DataName"])
                            });
                        }

                        // Folder
                        var foldername = Path.Combine("reports", "Download");

                        var pathToSave = Path.Combine(
                            dbconnection.Value.UploadFolderPath,
                            foldername
                        );

                        // Create folder
                        if (!Directory.Exists(pathToSave))
                        {
                            Directory.CreateDirectory(pathToSave);
                        }

                        // File name
                        var filename = "ICICIAPI_" +
                                       DateTime.Now.ToString("ddMMyyyyHHmmssfff") +
                                       ".txt";

                        var fullPath = Path.Combine(pathToSave, filename);

                        // TXT content
                        string txtContent = string.Join("|",
                            vehicleList.Select(x => x.DataName)) + "|";

                        // Write TXT
                        await File.WriteAllTextAsync(fullPath, txtContent);
                    }
                }
            }
            catch (Exception ex)
            {
                // Log exception
            }

            return vehicleList;
        }
    }
}
