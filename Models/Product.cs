using System.Text.Json.Serialization;

namespace RitelApp.Models;

public class Product
{
    [JsonPropertyName("id_produk")]
    public int IdProduk { get; set; }
    
    [JsonPropertyName("nama_produk")]
    public string NamaProduk { get; set; } = "";
    
    [JsonPropertyName("stok_produk")]
    public int StokProduk { get; set; }
}
