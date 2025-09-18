using System.ComponentModel.DataAnnotations;

namespace WebShop.Models
{
    public class Cart
    {
        [Key]
        public int Id { get; set; }
        public string UserId { get; set; }
        public IList<CartArticle> CartArticles { get; set; }
        public bool IsActive { get; set; }
    }
}
