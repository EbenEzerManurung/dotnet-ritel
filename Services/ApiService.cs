using System.Text.Json;
using Blazored.LocalStorage;
using RitelApp.Models;

namespace RitelApp.Services;

public class ApiService
{
    private readonly HttpClient _httpClient;
    private readonly ILocalStorageService _localStorage;
    private readonly JsonSerializerOptions _jsonOptions;

    public ApiService(HttpClient httpClient, ILocalStorageService localStorage)
    {
        _httpClient = httpClient;
        _localStorage = localStorage;
        _jsonOptions = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
        _httpClient.BaseAddress = new Uri("http://localhost:8080/api/");
    }

    private async Task EnsureAuthHeader()
    {
        var role = await _localStorage.GetItemAsync<string>("user_role");
        if (!string.IsNullOrEmpty(role))
        {
            _httpClient.DefaultRequestHeaders.Remove("X-User-Role");
            _httpClient.DefaultRequestHeaders.Add("X-User-Role", role);
        }
    }

    // ========== CUSTOMER METHODS ==========
    public async Task<List<CustomerModel>> GetCustomers(int page = 1, int limit = 100)
    {
        await EnsureAuthHeader();
        try
        {
            var response = await _httpClient.GetAsync($"customers?page={page}&limit={limit}");
            if (response.IsSuccessStatusCode)
            {
                var content = await response.Content.ReadAsStringAsync();
                var result = JsonSerializer.Deserialize<ApiResponse<CustomerModel>>(content, _jsonOptions);
                return result?.Data ?? new List<CustomerModel>();
            }
            return new List<CustomerModel>();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error GetCustomers: {ex.Message}");
            return new List<CustomerModel>();
        }
    }

    public async Task<bool> CreateCustomer(CustomerModel customer)
    {
        await EnsureAuthHeader();
        try
        {
            var json = JsonSerializer.Serialize(customer, _jsonOptions);
            var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync("customers", content);
            return response.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error CreateCustomer: {ex.Message}");
            return false;
        }
    }

    public async Task<bool> UpdateCustomer(string custCd, CustomerModel customer)
    {
        await EnsureAuthHeader();
        try
        {
            var json = JsonSerializer.Serialize(customer, _jsonOptions);
            var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
            var response = await _httpClient.PutAsync($"customers/{custCd}", content);
            return response.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error UpdateCustomer: {ex.Message}");
            return false;
        }
    }

    public async Task<bool> DeleteCustomer(string custCd)
    {
        await EnsureAuthHeader();
        try
        {
            var response = await _httpClient.DeleteAsync($"customers/{custCd}");
            return response.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error DeleteCustomer: {ex.Message}");
            return false;
        }
    }

    // ========== PRODUCT METHODS ==========
    public async Task<List<Product>> GetProducts(int page = 1, int limit = 100)
    {
        await EnsureAuthHeader();
        try
        {
            var response = await _httpClient.GetAsync($"produk?page={page}&limit={limit}");
            if (response.IsSuccessStatusCode)
            {
                var content = await response.Content.ReadAsStringAsync();
                var result = JsonSerializer.Deserialize<ApiResponse<Product>>(content, _jsonOptions);
                return result?.Data ?? new List<Product>();
            }
            return new List<Product>();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error GetProducts: {ex.Message}");
            return new List<Product>();
        }
    }

    public async Task<bool> CreateProduct(Product product)
    {
        await EnsureAuthHeader();
        try
        {
            var json = JsonSerializer.Serialize(product, _jsonOptions);
            var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync("produk", content);
            return response.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error CreateProduct: {ex.Message}");
            return false;
        }
    }

    public async Task<bool> UpdateProduct(int id, Product product)
    {
        await EnsureAuthHeader();
        try
        {
            var json = JsonSerializer.Serialize(product, _jsonOptions);
            var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
            var response = await _httpClient.PutAsync($"produk/{id}", content);
            return response.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error UpdateProduct: {ex.Message}");
            return false;
        }
    }

    public async Task<bool> DeleteProduct(int id)
    {
        await EnsureAuthHeader();
        try
        {
            var response = await _httpClient.DeleteAsync($"produk/{id}");
            return response.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error DeleteProduct: {ex.Message}");
            return false;
        }
    }

    // ========== PRICE METHODS ==========
    public async Task<List<Price>> GetPrices()
    {
        await EnsureAuthHeader();
        try
        {
            var response = await _httpClient.GetAsync("harga");
            if (response.IsSuccessStatusCode)
            {
                var content = await response.Content.ReadAsStringAsync();
                return JsonSerializer.Deserialize<List<Price>>(content, _jsonOptions) ?? new List<Price>();
            }
            return new List<Price>();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error GetPrices: {ex.Message}");
            return new List<Price>();
        }
    }

    // ========== TRANSACTION METHODS ==========
    public async Task<TransactionsApiResponse?> GetTransactions(int page = 1, int limit = 10)
    {
        await EnsureAuthHeader();
        try
        {
            var response = await _httpClient.GetAsync($"transaksi?page={page}&limit={limit}");
            if (response.IsSuccessStatusCode)
            {
                var content = await response.Content.ReadAsStringAsync();
                return JsonSerializer.Deserialize<TransactionsApiResponse>(content, _jsonOptions);
            }
            return null;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error GetTransactions: {ex.Message}");
            return null;
        }
    }

    public async Task<List<TransactionResponse>> GetAllTransactions()
    {
        var allTransactions = new List<TransactionResponse>();
        int page = 1;
        int limit = 100;
        
        try
        {
            while (true)
            {
                var response = await GetTransactions(page, limit);
                if (response?.Data == null || response.Data.Count == 0)
                    break;
                    
                allTransactions.AddRange(response.Data);
                
                if (allTransactions.Count >= response.Total)
                    break;
                    
                page++;
            }
            
            return allTransactions;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error GetAllTransactions: {ex.Message}");
            return allTransactions;
        }
    }

    public async Task<bool> CreateTransaction(TransactionRequest transaction)
    {
        await EnsureAuthHeader();
        try
        {
            var json = JsonSerializer.Serialize(transaction, _jsonOptions);
            var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync("transaksi", content);
            return response.IsSuccessStatusCode;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error CreateTransaction: {ex.Message}");
            return false;
        }
    }

    // ========== DASHBOARD METHODS ==========
    public async Task<(int customers, int products, int transactions, decimal revenue)> GetDashboardStats()
    {
        await EnsureAuthHeader();
        try
        {
            var customers = await GetCustomers(1, 1);
            var products = await GetProducts(1, 1);
            var transactions = await GetTransactions(1, 1);
            
            int totalCustomers = customers?.Count ?? 0;
            int totalProducts = products?.Count ?? 0;
            int totalTransactions = transactions?.Total ?? 0;
            
            var allTransactions = await GetAllTransactions();
            decimal totalRevenue = allTransactions?.Sum(t => t.TotalHarga) ?? 0;
            
            return (totalCustomers, totalProducts, totalTransactions, totalRevenue);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error GetDashboardStats: {ex.Message}");
            return (0, 0, 0, 0);
        }
    }

    private class ApiResponse<T>
    {
        public List<T>? Data { get; set; }
        public int Total { get; set; }
    }
}
