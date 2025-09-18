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
    [Route("carts")]
    public class CartController:ControllerBase
    {
        private readonly ICartRepository cartRepository;
        private readonly ICartArticleRepository cartArticleRepository;
        private readonly IArticleRepository articleRepository;
        public CartController(ICartRepository cartRepository,ICartArticleRepository cartArticleRepository,IArticleRepository articleRepository)
        {
            this.cartRepository = cartRepository;
            this.cartArticleRepository = cartArticleRepository;
            this.articleRepository = articleRepository;
        }
        [HttpPost]
        public async Task<IActionResult> CreateCartArticleAsync([FromBody] CartCreateModel model)
        {
            try
            {
                Cart cart =  new Cart { IsActive=true,UserId=model.UserId};
                await cartRepository.CreateCartAsync(cart);
                return new JsonResult(cart) { StatusCode = StatusCodes.Status201Created };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
        [HttpGet("{userId}")]
        public async Task<IActionResult> GetCartAsnyc(string userId)
        {
            try
            {
                var result = await cartRepository.GetCartAsync(userId);
                if (result == null)
                {
                    result = await cartRepository.CreateCartAsync(new Cart { IsActive=true,UserId=userId});
                }
                else
                {
                    result.CartArticles = await cartArticleRepository.GetCartArticlesAsync(result.Id);

                }
                return new JsonResult(result) { StatusCode = StatusCodes.Status200OK };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
        [HttpPut("{userId}")]
        public async Task<IActionResult> FinishCartAsync(string userId)
        {
            try
            {
                var result = await cartRepository.GetCartAsync(userId);
                if (result == null)
                {
                    return new JsonResult("Cart not found ") { StatusCode = StatusCodes.Status404NotFound };
                }
                else
                {
                    await cartRepository.SoftDeleteArticleAsync(result);
                    IList<CartArticle> cartArticles = await cartArticleRepository.GetCartArticlesAsync(result.Id);
                    foreach(var cartArticle in cartArticles)
                    {
                        await articleRepository.ChangeArticleQuantityAsync(cartArticle.Article, cartArticle.Quantity);
                    }

                }
                return new JsonResult("Succcesfully finished cart") { StatusCode = StatusCodes.Status200OK };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
    }
    
}
