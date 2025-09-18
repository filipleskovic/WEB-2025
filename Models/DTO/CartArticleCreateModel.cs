namespace WebShop.Models.DTO
{
    public class CartArticleCreateModel
    {

        public int CartId { get; set; }

        public int ArticleId { get; set; }

        
        public int Quantity { get; set; }
    }
}
