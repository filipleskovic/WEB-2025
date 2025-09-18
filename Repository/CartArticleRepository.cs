using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;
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
            _context.SaveChanges();
        }

        public async Task<CartArticle?> GetCartArticleAsync(long id)
        {
            return await _context.CartArticles.Where(x => x.Id==id).Include(x => x.Article).FirstOrDefaultAsync();
        }

        public async Task<IList<CartArticle>> GetCartArticlesAsync(int cartId)
        {
            return await _context.CartArticles.Where(x => x.CartId==cartId).Include(x=> x.Article).ToListAsync();
        }
        public async Task<CartArticle?> GetCartArticleByArticleIdAsync(int cartId, int articleId)
        {
            return await _context.CartArticles.Where(x => x.CartId == cartId && x.ArticleId==articleId).Include(x => x.Article).FirstOrDefaultAsync();

        }
        public Task UpdateCartArticleAsync(CartArticle cartArticle, CartArticle model)
        {
            throw new NotImplementedException();
        }
        public async Task UpdateQuantityAsync(CartArticle cartArticle, int quantity)
        {
            cartArticle.Quantity += quantity;
            if (cartArticle.Quantity < 0)
                cartArticle.Quantity = 0;
            else if (cartArticle.Quantity > cartArticle.Article.Quantity)
            {
                cartArticle.Quantity = cartArticle.Article.Quantity;
            }
            await _context.SaveChangesAsync();
        }

        public async Task SetNewQuantityAsync(CartArticle cartArticle, int quantity)
        {
            cartArticle.Quantity= quantity;
            if (cartArticle.Quantity < 0)
                cartArticle.Quantity = 0;
            else if (cartArticle.Quantity > cartArticle.Article.Quantity)
            {
                cartArticle.Quantity = cartArticle.Article.Quantity;
            }
            await _context.SaveChangesAsync();
        }
    }
}
