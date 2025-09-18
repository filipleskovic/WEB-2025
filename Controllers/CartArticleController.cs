using Microsoft.AspNetCore.Mvc;
using WebShop.Models;
using WebShop.Models.DTO;
using WebShop.Repository;
using WebShop.Repository.Interface;
using WebShop.Services;
using WebShop.Services.Interface;

namespace WebShop.Controllers
{
    [ApiController]
    [Route("cart-articles")]
    public class CartArticleController:ControllerBase
    {
        private readonly ICartRepository cartRepository;
        private readonly ICartArticleRepository articleCartRepository;
        public CartArticleController(ICartRepository cartRepository, ICartArticleRepository articleRepository)
        {
            this.cartRepository = cartRepository;
            this.articleCartRepository = articleRepository;
        }
        [HttpPost]
        public async Task<IActionResult> CreateCartArticleAsync([FromBody] CartArticleCreateModel model)
        {
            try
            {
                CartArticle cartArticle = new CartArticle { ArticleId=model.ArticleId, CartId=model.CartId, Quantity=model.Quantity };
                await articleCartRepository.CreateCartArticleAsync(cartArticle);
                return new JsonResult(cartArticle) { StatusCode = StatusCodes.Status201Created };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
    }
}
