using Microsoft.EntityFrameworkCore;
using WebShop.Models;
using WebShop.Models.DTO;
using WebShop.Models.Enum;
using WebShop.Services.Interface;

namespace WebShop.Services
{
    public class ArticleRepository : IArticleRepository
    {
        private readonly WebShopContext _context;
        public ArticleRepository(WebShopContext context)
        {
            _context = context;
        }
        public async Task CreateArticleAsync(Article model)
        {
            await _context.Articles.AddAsync(model);
            await _context.SaveChangesAsync();
        }

        public async Task<Article?> GetArticleAsync(long id)
        {
            return await _context.Articles.Where(x => x.Id == id && !x.IsDeleted).AsTracking().FirstOrDefaultAsync();
        }
       
        public async Task<IList<Article>> GetArticlesAsync(CategoryType categoryType)
        {
            if (categoryType == 0)
            {
                return await _context.Articles.Where(x => !x.IsDeleted).ToListAsync();

            }
            else
                return await _context.Articles.Where(x => !x.IsDeleted && x.Category==categoryType).ToListAsync();

        }

        public async Task SoftDeleteArticleAsync(Article article)
        {
            article.IsDeleted = true;
            await _context.SaveChangesAsync();
                
        }

        public async Task UpdateArticleAsync(Article article, ArticleCreateModel newArticle)
        {
            article.Name=newArticle.Name;
            article.Price=newArticle.Price;
            article.Quantity=newArticle.Quantity;
            article.Category=newArticle.Category;
            article.Image=newArticle.Image;

           await _context.SaveChangesAsync();
        }
        public async Task ChangeArticleQuantityAsync(Article article, int quanity)
        {
            article.Quantity -= quanity;
            await _context.SaveChangesAsync();
        }
    }
}
