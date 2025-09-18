using WebShop.Models.Enum;

namespace WebShop.Models.DTO
{
    public class ArticleCreateModel
    {
        public string Name { get; set; }

        public double Price { get; set; }

        public string Image { get; set; }

        public int Quantity { get; set; }
        public CategoryType Category { get; set; }

    }
}
