using System.Text.Json.Serialization;

namespace RitelApp.Models;

public class CustomerModel
{
    [JsonPropertyName("custcd")]
    public string CustCd { get; set; } = "";
    
    [JsonPropertyName("nama_customer")]
    public string NamaCustomer { get; set; } = "";
    
    [JsonPropertyName("address")]
    public string Alamat { get; set; } = "";
    
    [JsonPropertyName("phone")]
    public string Telepon { get; set; } = "";
}
