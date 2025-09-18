using Microsoft.EntityFrameworkCore;
using WebShop.Models;
using WebShop.Repository.Interface;

namespace WebShop.Repository
{
    public class CartArticleRepository : ICartArticleRepository
    {
        private readonly WebShopContext _context;
        public CartArticleRepository(WebShopContext context)
        {
            _context = context;
        }

        public async Task CreateCartArticleAsync(CartArticle model)
        {
            await _context.AddAsync(model);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteCartArticleAsync(CartArticle cartArticle)
        {
            _context.CartArticles.Remove(cartArticle);
        }

        public Task<CartArticle?> GetCartArticleAsync(long id)
        {
            throw new NotImplementedException();
        }

        public async Task<IList<CartArticle>> GetCartArticlesAsync(int CartId)
        {
            return await _context.CartArticles.Where(x => x.CartId==CartId).Include(x=> x.Article).ToListAsync();
        }

        public Task UpdateCartArticleAsync(CartArticle cartArticle, CartArticle model)
        {
            throw new NotImplementedException();
        }
    }
}
