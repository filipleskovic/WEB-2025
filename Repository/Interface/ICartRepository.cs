using WebShop.Models;
using WebShop.Models.DTO;

namespace WebShop.Repository.Interface
{
    public interface ICartRepository
    {
        Task<Cart?> GetCartAsync(string UserId);
        Task<Cart> CreateCartAsync(Cart cart);
        Task UpdateArticleAsync(Cart cart, Cart model);
        Task SoftDeleteArticleAsync(Cart cart);
    }
}

