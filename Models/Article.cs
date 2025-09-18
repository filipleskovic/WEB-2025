using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using WebShop.Models.Enum;

namespace WebShop.Models
{
    public class Article
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }

        public double Price { get; set; }

        public string Image {  get; set; }

        public int Quantity { get; set; }
        
        public bool IsDeleted { get; set; } 
        public CategoryType Category { get; set; }
    }
}
