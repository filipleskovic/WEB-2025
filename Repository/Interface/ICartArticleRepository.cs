using WebShop.Models;
using WebShop.Models.DTO;
using WebShop.Models.Enum;

namespace WebShop.Repository.Interface
{
    public interface ICartArticleRepository
    {
        Task<CartArticle?> GetCartArticleAsync(long id);
        Task<IList<CartArticle>> GetCartArticlesAsync(int CartId);
        Task CreateCartArticleAsync(CartArticle model);
        Task UpdateCartArticleAsync(CartArticle cartArticle, CartArticle model);
        Task DeleteCartArticleAsync(CartArticle cartArticle);
        Task<CartArticle?> GetCartArticleByArticleIdAsync(int cartId, int articleId);
        Task UpdateQuantityAsync(CartArticle cartArticle, int quantity);
        Task SetNewQuantityAsync(CartArticle cartArticle, int quantity);
    }
}
