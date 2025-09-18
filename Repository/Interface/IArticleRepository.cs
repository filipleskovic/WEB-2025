using WebShop.Models;
using WebShop.Models.DTO;
using WebShop.Models.Enum;

namespace WebShop.Services.Interface
{
    public interface IArticleRepository
    {
        Task<Article?> GetArticleAsync(long id);
        Task<IList<Article>>GetArticlesAsync(CategoryType categoryType);
        Task CreateArticleAsync(Article  model);
        Task UpdateArticleAsync(Article article, ArticleCreateModel model);
        Task  SoftDeleteArticleAsync(Article article);
        Task ChangeArticleQuantityAsync(Article article, int quantity);


    }
}

