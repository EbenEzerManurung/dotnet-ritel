using Blazored.LocalStorage;

namespace RitelApp.Services;

public class AuthService
{
    private readonly HttpClient _httpClient;
    private readonly ILocalStorageService _localStorage;

    public AuthService(HttpClient httpClient, ILocalStorageService localStorage)
    {
        _httpClient = httpClient;
        _localStorage = localStorage;
    }

    public async Task<bool> Login(string username, string password)
    {
        if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(password))
            return false;
        
        try
        {
            string role = username.Contains("Admin") ? "admin" : "kasir";
            
            await _localStorage.SetItemAsync("user_role", role);
            await _localStorage.SetItemAsync("user_name", username);
            await _localStorage.SetItemAsync("is_authenticated", "true");
            
            _httpClient.DefaultRequestHeaders.Remove("X-User-Role");
            _httpClient.DefaultRequestHeaders.Add("X-User-Role", role);
            
            return true;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Login error: {ex.Message}");
            return false;
        }
    }

    public async Task Logout()
    {
        try
        {
            await _localStorage.RemoveItemAsync("user_role");
            await _localStorage.RemoveItemAsync("user_name");
            await _localStorage.RemoveItemAsync("is_authenticated");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Logout error: {ex.Message}");
        }
        finally
        {
            _httpClient.DefaultRequestHeaders.Remove("X-User-Role");
        }
    }

    public async Task<bool> IsAuthenticated()
    {
        try
        {
            var isAuth = await _localStorage.GetItemAsync<string>("is_authenticated");
            return isAuth == "true";
        }
        catch
        {
            return false;
        }
    }
    
    public async Task<string?> GetRole()
    {
        try
        {
            return await _localStorage.GetItemAsync<string>("user_role");
        }
        catch
        {
            return null;
        }
    }
}
