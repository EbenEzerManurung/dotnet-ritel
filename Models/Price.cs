using System.Text.Json.Serialization;

namespace RitelApp.Models;

public class Price
{
    [JsonPropertyName("id_produk")]
    public int IdProduk { get; set; }
    
    [JsonPropertyName("harga_produk")]
    public decimal HargaProduk { get; set; }
    
    [JsonPropertyName("jenis_harga")]
    public string JenisHarga { get; set; } = "";
}
