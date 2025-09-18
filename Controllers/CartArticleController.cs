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
        private readonly ICartArticleRepository cartArticleRepository;
        public CartArticleController(ICartRepository cartRepository, ICartArticleRepository articleRepository)
        {
            this.cartRepository = cartRepository;
            this.cartArticleRepository = articleRepository;
        }
        [HttpPost]
        public async Task<IActionResult> CreateCartArticleAsync([FromBody] CartArticleCreateModel model)
        {
            try
            {
                CartArticle? cartArticle = await cartArticleRepository.GetCartArticleByArticleIdAsync(model.CartId, model.ArticleId);
                if (cartArticle == null)
                {
                    cartArticle = new CartArticle { ArticleId = model.ArticleId, CartId = model.CartId, Quantity = model.Quantity };
                    await cartArticleRepository.CreateCartArticleAsync(cartArticle);
                }
                else
                {
                    await cartArticleRepository.UpdateQuantityAsync(cartArticle, model.Quantity);
                }
                    return new JsonResult(cartArticle) { StatusCode = StatusCodes.Status201Created };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> SetNewCartArticleQuantityAsync(int id ,int quantity)
        {
            try
            {
                CartArticle? cartArticle = await cartArticleRepository.GetCartArticleAsync(id);
                if (cartArticle == null)
                {
                    return new JsonResult("Article Cart not found") { StatusCode = StatusCodes.Status404NotFound };
                }
                else
                {
                    await cartArticleRepository.SetNewQuantityAsync(cartArticle, quantity);
                }
                return new JsonResult(cartArticle) { StatusCode = StatusCodes.Status200OK };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCartArticleAsync(int id)
        {
            try
            {
                CartArticle? cartArticle = await cartArticleRepository.GetCartArticleAsync(id);
                if (cartArticle == null)
                {
                    return new JsonResult("Article Cart not found") { StatusCode = StatusCodes.Status404NotFound };
                }
                else
                {
                    await cartArticleRepository.DeleteCartArticleAsync(cartArticle);
                }
                return new JsonResult(cartArticle) { StatusCode = StatusCodes.Status200OK };

            }
            catch (Exception ex)
            {
                return new JsonResult($"Internal server error: {ex.InnerException.Message}") { StatusCode = StatusCodes.Status500InternalServerError };
            }
        }

    }
}
