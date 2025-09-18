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
        public CartController(ICartRepository cartRepository,ICartArticleRepository cartArticleRepository)
        {
            this.cartRepository = cartRepository;
            this.cartArticleRepository = cartArticleRepository;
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
    }
}
