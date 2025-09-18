using Microsoft.AspNetCore.Mvc;
using WebShop.Models;
using WebShop.Models.DTO;
using WebShop.Models.Enum;
using WebShop.Services.Interface;

namespace WebShop.Controllers
{
    [ApiController]
    [Route("articles")]
    public class ArticleController : ControllerBase
    {
        private readonly IArticleRepository _articleRepository;
        public ArticleController(IArticleRepository _articleRepository)
        {
            this._articleRepository = _articleRepository;
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetArticleAsync([FromRoute] long id)
        {
            try
            {
                var result = await _articleRepository.GetArticleAsync(id);
                if (result == null)
                {
                    return new JsonResult("Article not found") { StatusCode = StatusCodes.Status404NotFound };
                }
                return new JsonResult(result) { StatusCode = StatusCodes.Status200OK };
            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
        [HttpGet]
        public async Task<IActionResult> GetArticlesAsync([FromQuery] CategoryType _filter = CategoryType.EVERYTHING)
        {
            try
            {

                var result = await _articleRepository.GetArticlesAsync(_filter);
                return new JsonResult(result) { StatusCode = StatusCodes.Status200OK };
            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: { ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
        [HttpPost]
        public async Task<IActionResult> CreateArticleAsync([FromBody] ArticleCreateModel article)
        {
            try
            {
                Article newArticle = new Article { Name = article.Name, Category = article.Category, IsDeleted = false, Image = article.Image, Price = article.Price, Quantity = article.Quantity };
                await _articleRepository.CreateArticleAsync(newArticle);
                return new JsonResult(newArticle) { StatusCode = StatusCodes.Status201Created };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
        [HttpDelete("{id}")]

        public async Task<IActionResult> DeleteArticleAsync(int id)
        {
            try
            {
                Article? article = await _articleRepository.GetArticleAsync(id);
                if(article== null)
                {
                    return new JsonResult($"Article with id: {id} not found ") { StatusCode = StatusCodes.Status404NotFound };

                }
                await _articleRepository.SoftDeleteArticleAsync(article);
                return new JsonResult("Successfuly deleted") { StatusCode = StatusCodes.Status200OK };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateArticleAsync(int id,[FromBody] ArticleCreateModel articleCreateModel)
        {
            try
            {
                Article? article = await _articleRepository.GetArticleAsync(id);
                if (article == null)
                {
                    return new JsonResult($"Article with id: {id} not found ") { StatusCode = StatusCodes.Status404NotFound };

                }
                await _articleRepository.UpdateArticleAsync(article ,articleCreateModel);
                return new JsonResult(article) { StatusCode = StatusCodes.Status201Created };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
    }

}



