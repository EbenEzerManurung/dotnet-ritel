using Microsoft.AspNetCore.Components.Web;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using Blazored.LocalStorage;
using RitelApp.Services;

namespace RitelApp;

public class Program
{
    public static async Task Main(string[] args)
    {
        var builder = WebAssemblyHostBuilder.CreateDefault(args);
        builder.RootComponents.Add<App>("#app");
        builder.RootComponents.Add<HeadOutlet>("head::after");

        // Nonaktifkan logging di production
        #if !DEBUG
        builder.Logging.SetMinimumLevel(LogLevel.Error);
        #endif

        builder.Services.AddScoped(sp => new HttpClient 
        { 
            BaseAddress = new Uri(builder.HostEnvironment.BaseAddress),
            Timeout = TimeSpan.FromSeconds(30)
        });
        
        builder.Services.AddBlazoredLocalStorage();
        builder.Services.AddScoped<ApiService>();
        builder.Services.AddScoped<AuthService>();

        await builder.Build().RunAsync();
    }
}