using Microsoft.EntityFrameworkCore;
using WebShop.Models;
using WebShop.Models.DTO;
using WebShop.Repository.Interface;

namespace WebShop.Repository
{
    public class CartRepository:ICartRepository
    {
        private readonly WebShopContext _context;
        public CartRepository(WebShopContext context)
        {
            _context = context;
        }

        public async Task<Cart> CreateCartAsync(Cart cart)
        {
            
            await _context.AddAsync(cart);  
            await _context.SaveChangesAsync();
            return cart;
        }

        public async Task<Cart?> GetCartAsync(string UserId)
        {
            return await _context.Carts.Where(x => x.IsActive && x.UserId == UserId).FirstOrDefaultAsync();
        }

        public async Task SoftDeleteArticleAsync(Cart cart)
        {
            cart.IsActive = false;
            await _context.SaveChangesAsync();
        }

        public Task UpdateArticleAsync(Cart cart, Cart model)
        {
            throw new NotImplementedException();
        }
    }
}
