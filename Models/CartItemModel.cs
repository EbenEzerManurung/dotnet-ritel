namespace RitelApp.Models;

public class CartItemModel
{
    public int IdProduk { get; set; }
    public string NamaProduk { get; set; } = "";
    public int Qty { get; set; }
    public decimal HargaSatuan { get; set; }
    public string JenisHarga { get; set; } = "";
    public decimal Subtotal { get; set; }
}
