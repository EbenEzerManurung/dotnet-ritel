using System.Text.Json.Serialization;

namespace RitelApp.Models;

public class TransactionRequest
{
    [JsonPropertyName("id_produk")]
    public int IdProduk { get; set; }
    
    [JsonPropertyName("qty")]
    public int Qty { get; set; }
    
    [JsonPropertyName("custcd")]
    public string CustCd { get; set; } = "";
    
    [JsonPropertyName("metode_pembayaran")]
    public string MetodePembayaran { get; set; } = "";
    
    [JsonPropertyName("jenis_harga")]
    public string JenisHarga { get; set; } = "";
}

public class TransactionResponse
{
    [JsonPropertyName("id_transaksi")]
    public int IdTransaksi { get; set; }
    
    [JsonPropertyName("id_produk")]
    public int IdProduk { get; set; }
    
    [JsonPropertyName("custcd")]
    public string CustCd { get; set; } = "";
    
    [JsonPropertyName("qty")]
    public int Qty { get; set; }
    
    [JsonPropertyName("total_harga")]
    public decimal TotalHarga { get; set; }
    
    [JsonPropertyName("metode_pembayaran")]
    public string MetodePembayaran { get; set; } = "";
    
    [JsonPropertyName("created_at")]
    public string CreatedAt { get; set; } = "";
    
    [JsonPropertyName("nama_customer")]
    public string NamaCustomer { get; set; } = "";
    
    [JsonPropertyName("nama_produk")]
    public string NamaProduk { get; set; } = "";
}

public class TransactionsApiResponse
{
    [JsonPropertyName("data")]
    public List<TransactionResponse>? Data { get; set; }
    
    [JsonPropertyName("total")]
    public int Total { get; set; }
    
    [JsonPropertyName("page")]
    public int Page { get; set; }
    
    [JsonPropertyName("limit")]
    public int Limit { get; set; }
}
